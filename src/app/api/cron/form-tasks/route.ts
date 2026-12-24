import { getPayload } from 'payload'
import config from '@payload-config'
import { runFormTasks } from '@delmaredigital/payload-forms'
import { isCronRequest } from '@/utilities/isCronRequest'

export const dynamic = 'force-dynamic'

/** Tries failed follow-ups again and deletes responses that are due. Scheduled every 15 minutes in vercel.json. */
export async function GET(request: Request) {
  if (!isCronRequest(request)) return new Response('Unauthorized', { status: 401 })
  const result = await runFormTasks(await getPayload({ config }))
  return Response.json(result, { headers: { 'Cache-Control': 'no-store' } })
}
