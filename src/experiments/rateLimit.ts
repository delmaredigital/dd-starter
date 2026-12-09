import { createHmac } from 'node:crypto'
import { isIP } from 'node:net'
import { Pool } from 'pg'

/**
 * Shared Postgres pool and request limits for payload-experiments.
 *
 * The proxy uses this pool to read the compiled test manifest, and both limits
 * below are stored in `xp_host.request_limits` (created by a host migration,
 * in its own schema so Payload's dev push mode leaves it alone). Limits fail closed: if the database is unreachable, new
 * anonymous visitors see the control version and browser events are dropped.
 *
 * See https://plugins.delmaredigital.com/docs/experiments/installation#rate-limit-browser-traffic
 */
export const pool = new Pool({
  connectionString: process.env.POSTGRES_URL,
  connectionTimeoutMillis: 5_000,
  query_timeout: 2_000,
})
pool.on('error', () => console.error('Experiment database connection lost'))

/**
 * The client address bucket: IPv4 as-is, IPv6 grouped by /64.
 *
 * On Vercel the platform sets `x-vercel-forwarded-for`. Behind another proxy,
 * read the hop your trusted proxy appended instead; never the leftmost
 * `x-forwarded-for` value, which the client controls.
 */
function addressBucket(headers: Headers): string | undefined {
  const address = headers.get('x-vercel-forwarded-for')?.trim()
  if (!address || address.includes('%')) return
  const version = isIP(address)
  if (version === 4) return address
  if (version !== 6) return

  // URL normalizes hextets and IPv4-mapped addresses before prefix selection.
  const canonical = new URL(`http://[${address}]/`).hostname.slice(1, -1)
  const [head, tail] = canonical.split('::')
  const left = head ? head.split(':') : []
  const right = tail ? tail.split(':') : []
  const words =
    tail === undefined ? left : [...left, ...Array<string>(8 - left.length - right.length).fill('0'), ...right]
  if (words.slice(0, 5).every((word) => word === '0') && words[5] === 'ffff') {
    const high = parseInt(words[6]!, 16)
    const low = parseInt(words[7]!, 16)
    return [high >> 8, high & 255, low >> 8, low & 255].join('.')
  }
  return words.slice(0, 4).join(':') + '::/64'
}

async function allow(scope: string, bucket: string, maxRequests: number, windowMinutes = 1) {
  const key = createHmac('sha256', process.env.XP_SECRET!).update(bucket).digest('hex')
  const { rowCount } = await pool.query(
    `
    INSERT INTO xp_host.request_limits AS limits (scope, bucket_key, minute, requests)
    VALUES ($1, $2, floor(extract(epoch FROM statement_timestamp()) / (60 * $4::int))::bigint * $4, 1)
    ON CONFLICT (scope, bucket_key) DO UPDATE SET
      minute = greatest(limits.minute, excluded.minute),
      requests = CASE WHEN limits.minute < excluded.minute THEN 1 ELSE limits.requests + 1 END
    WHERE limits.minute < excluded.minute OR limits.requests < $3
    RETURNING 1
  `,
    [scope, key, maxRequests, windowMinutes],
  )
  return rowCount === 1
}

/** Browser-reported exposures and goals: 1,200/min per address, 60/min per visitor or user. */
export const allowExperimentEvents = async ({
  req,
  unitId,
  unitType,
}: {
  req: { headers: Headers }
  unitId: string
  unitType: 'visitor' | 'user'
}) => {
  const address = addressBucket(req.headers)
  if (!address) return false
  return (
    (await allow('events-address', address, 1_200)) &&
    (await allow('events-unit', JSON.stringify([unitType, unitId]), 60))
  )
}

/** New visitor IDs: 150/min and 800/hour per address. Raise these for known traffic spikes. */
export const allowNewVisitor = async (req: { headers: Headers }) => {
  const address = addressBucket(req.headers)
  if (!address) return false
  return (await allow('visitor-ids-minute', address, 150)) && (await allow('visitor-ids-hour', address, 800, 60))
}

/**
 * Deletes limiter rows older than a day, in batches, until a batch deletes
 * fewer than 5,000 rows or the time budget runs out. Run daily.
 */
export async function cleanupRequestLimits(budgetMs = 20_000): Promise<number> {
  const deadline = Date.now() + budgetMs
  let total = 0
  while (Date.now() < deadline) {
    const { rowCount } = await pool.query(`
      DELETE FROM xp_host.request_limits
      WHERE ctid = ANY (ARRAY(
        SELECT ctid
        FROM xp_host.request_limits
        WHERE minute < floor(extract(epoch FROM statement_timestamp()) / 60)::bigint - 1440
        ORDER BY minute
        LIMIT 5000
        FOR UPDATE SKIP LOCKED
      ))
    `)
    total += rowCount ?? 0
    if ((rowCount ?? 0) < 5_000) break
  }
  return total
}
