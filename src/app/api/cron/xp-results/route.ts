import { runResults } from '@delmaredigital/payload-experiments/rsc'
import { serverRuntime } from '@/experiments/serverRuntime'
import { isCronRequest } from '@/utilities/isCronRequest'

export const dynamic = 'force-dynamic'

/** Computes experiment results. Scheduled hourly in vercel.json. */
export async function GET(request: Request) {
  if (!isCronRequest(request)) return new Response('Unauthorized', { status: 401 })
  const payload = await serverRuntime.getPayload()
  // Stay well under the function timeout; unfinished work resumes next run.
  const result = await runResults(payload, { budgetMs: 60_000 })
  return Response.json(result, { headers: { 'Cache-Control': 'no-store' } })
}
