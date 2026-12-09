/** True when the request carries `Authorization: Bearer $CRON_SECRET`. Fails closed when the secret is unset. */
export function isCronRequest(request: Request): boolean {
  const secret = process.env.CRON_SECRET
  return Boolean(secret) && request.headers.get('authorization') === `Bearer ${secret}`
}
