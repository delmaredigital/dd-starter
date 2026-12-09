import { getSessionCookie } from 'better-auth/cookies'
import {
  createPostgresManifestLoader,
  defineExperimentsProxyRuntime,
  type ExperimentsProxyRuntimeOptions,
} from '@delmaredigital/payload-experiments/runtime/proxy'
import { allowNewVisitor, pool } from './rateLimit'

/**
 * Runs in `src/proxy.ts`, so it must not import Payload, React or Puck.
 */
type Unit = Awaited<ReturnType<NonNullable<ExperimentsProxyRuntimeOptions['getUnit']>>>

export const proxyRuntime = defineExperimentsProxyRuntime({
  secret: process.env.XP_SECRET!,
  apiRoute: '/api', // matches Payload's routes.api
  rateLimitUnit: allowNewVisitor,
  loadManifest: createPostgresManifestLoader({ pool }),
  // The proxy can't verify a Better Auth session cheaply. With no session
  // cookie the visitor is known to be signed out; with one, user tests and
  // `loggedIn`/`staff` rules are resolved on the server via `getUser`.
  getUnit: (request): Unit => {
    if (getSessionCookie(request)) return { attributes: {}, sessionUnknown: true }
    return { attributes: { loggedIn: false, staff: false } }
  },
})
