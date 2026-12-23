import configPromise from '@payload-config'
import { getRedirectMap } from '@delmaredigital/payload-page-tree'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

import { encodeSlug } from './getPath'

/**
 * Where the page or post that used to have this address is now, or null. The
 * page tree keeps the old addresses. Only published ones count.
 */
export async function getMovedPath(url: string): Promise<string | null> {
  const [collection, prefix] = url.startsWith('/posts/')
    ? (['posts', '/posts'] as const)
    : (['pages', ''] as const)

  const getMap = unstable_cache(
    async () => {
      const payload = await getPayload({ config: configPromise })
      return getRedirectMap(payload, collection, { overrideAccess: false })
    },
    ['moved', collection],
    { tags: [`moved_${collection}`] },
  )

  const moved = (await getMap()).find(({ from }) => prefix + from === url)
  return moved ? prefix + encodeSlug(moved.to) : null
}
