import type { Payload } from 'payload'
import { headers } from 'next/headers'
import { defineExperimentsServerRuntime } from '@delmaredigital/payload-experiments/runtime/server'
import { isAdmin } from '@/access/admin'
import type { User } from '@/payload-types'
import { proxyRuntime } from './proxyRuntime'

async function loadPayload(): Promise<Payload> {
  const { getPayload } = await import('payload')
  const { default: config } = await import('@payload-config')
  return getPayload({ config })
}

export const serverRuntime = defineExperimentsServerRuntime<User>(proxyRuntime, {
  getPayload: loadPayload,
  getUser: async () => {
    const payload = await loadPayload()
    const { user } = await payload.auth({ headers: await headers() })
    return user?.collection === 'users' ? (user as User) : null
  },
  // Admins are staff: they produce no exposures, so browsing the site while
  // editing doesn't skew results.
  attributesOf: (user) => ({ loggedIn: Boolean(user), staff: isAdmin(user) }),
})
