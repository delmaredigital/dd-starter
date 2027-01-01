/**
 * Stops `pnpm dev` and `pnpm build` when the site can't work, and says which
 * setting is wrong. Called in `next.config.ts`. The README lists all settings.
 */
export function checkEnvironment(env: Record<string, string | undefined> = process.env): void {
  const problems = ['POSTGRES_URL', 'PAYLOAD_SECRET', 'BETTER_AUTH_SECRET']
    .filter((name) => !env[name]?.trim())
    .map((name) => `${name} is missing.`)
  const length = env.XP_SECRET?.trim().length ?? 0
  if (!length) problems.push('XP_SECRET is missing. It signs the cookies of A/B tests.')
  else if (length < 32) problems.push(`XP_SECRET has ${length} characters and needs at least 32.`)
  if (!problems.length) return
  throw new Error(
    [
      'Some settings are missing or wrong:',
      ...problems.map((problem) => `- ${problem}`),
      'Set them in .env.local, or in the environment variables of your hosting service.',
      'For a secret, use a different random value each time: openssl rand -hex 32',
    ].join('\n'),
  )
}
