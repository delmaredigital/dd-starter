type Doc = { slug?: string | null; isHomepage?: boolean | null }

/** Encodes special characters, but keeps the slashes between folders. */
export const encodeSlug = (slug: string): string =>
  slug.split('/').map(encodeURIComponent).join('/')

/** The slug for the segments of an address. A segment that does not decode is taken as it is. */
export const decodeSlug = (segments: string[]): string =>
  segments
    .map((segment) => {
      try {
        return decodeURIComponent(segment)
      } catch {
        return segment
      }
    })
    .join('/')

/** The address of a page or post. In a folder, the slug holds the folder too: `services/design`. */
export const getPath = (collection: 'pages' | 'posts', { slug, isHomepage }: Doc): string => {
  if (collection === 'posts') return `/posts/${encodeSlug(slug ?? '')}`
  return isHomepage || slug === 'home' ? '/' : `/${encodeSlug(slug ?? '')}`
}

type LinkTarget = {
  type?: 'custom' | 'reference' | null
  reference?: { relationTo: 'pages' | 'posts'; value: Doc | string | number } | null
  url?: string | null
}

/**
 * The address of a link from the `link` field, or nothing if there is none to show.
 * A page or post that is only an ID could not be read: visitors may not see it.
 * A `url` left over from before the link pointed to a page is not its address.
 */
export const getLinkHref = ({ type, reference, url }: LinkTarget): string | null => {
  if (type !== 'reference') return url || null
  const doc = reference?.value
  return reference && typeof doc === 'object' && doc?.slug ? getPath(reference.relationTo, doc) : null
}
