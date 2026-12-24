import type { Access } from 'payload'
import { isSessionUser } from '@delmaredigital/payload-better-auth'
import type { User } from '@/payload-types'

/**
 * The CMS role model for this starter:
 *
 * - `admin`: may use the admin panel and author content (pages, posts, media,
 *   globals, redirects, templates, folders, jobs).
 * - `user`: an authenticated account with no CMS privileges. Public sign-up
 *   creates `user` accounts, so nothing in the CMS may trust "authenticated"
 *   as a write boundary.
 *
 * Only a person who signed in counts. An admin's API key or an app's token
 * doesn't. To let keys in as well, add their permission to this rule:
 *
 *   create: async (args) => isAdmin(args.req.user) || requirePermission('posts', 'write')(args)
 *
 * `requirePermission` alone would keep admins out, and `allowSessionOrPermission`
 * lets in everyone who signed up.
 */
export const isAdmin = (user: Pick<User, 'role'> | null | undefined): boolean =>
  user?.role === 'admin' && isSessionUser(user)

export const admin: Access = ({ req: { user } }) => isAdmin(user)
