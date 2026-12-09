import { cleanupRequestLimits } from '@/experiments/rateLimit'
import { isCronRequest } from '@/utilities/isCronRequest'

export const dynamic = 'force-dynamic'

/** Deletes expired experiment rate-limit rows. Scheduled daily in vercel.json. */
export async function GET(request: Request) {
  if (!isCronRequest(request)) return new Response('Unauthorized', { status: 401 })
  const deleted = await cleanupRequestLimits()
  return Response.json({ deleted }, { headers: { 'Cache-Control': 'no-store' } })
}
