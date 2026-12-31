import { getMenu } from '@delmaredigital/payload-menus'
import configPromise from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

import type { SiteMenu } from './siteMenus'

/**
 * A menu as visitors see it, or nothing until someone publishes one. It is read
 * again when a menu, page, post or folder changes: see `onChange` in `src/plugins`.
 */
export const getCachedMenu = (key: SiteMenu) =>
  unstable_cache(async () => getMenu(await getPayload({ config: configPromise }), key), ['menu', key], {
    tags: ['menus'],
  })()
