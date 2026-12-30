import type { Config } from '@/payload-types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { unstable_cache } from 'next/cache'

type Global = keyof Config['globals']

async function getGlobal(slug: Global, depth = 0) {
  const payload = await getPayload({ config: configPromise })

  // The header and footer are sent to every visitor, so they are read as one: a
  // linked page that isn't published stays an ID, and its link isn't shown.
  const global = await payload.findGlobal({
    slug,
    depth,
    overrideAccess: false,
    // All a link needs. The rest of the page would only make every page larger.
    populate: { pages: { slug: true, isHomepage: true }, posts: { slug: true } },
  })

  return global
}

/**
 * Returns a unstable_cache function mapped with the cache tag for the slug.
 *
 * The cache outlives a deployment. `visitor` keeps apart what was stored before
 * globals were read as a visitor, which can hold pages that aren't published.
 */
export const getCachedGlobal = (slug: Global, depth = 0) =>
  unstable_cache(async () => getGlobal(slug, depth), [slug, String(depth), 'visitor'], {
    tags: [`global_${slug}`],
  })
