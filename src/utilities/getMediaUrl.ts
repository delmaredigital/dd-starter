/**
 * The address of a file, with the date of its last change so that browsers load a new version.
 *
 * Addresses on this site stay relative. Next.js then reads the picture itself, by `localPatterns`
 * in next.config.ts. With the site's full address it refuses pictures on localhost.
 */
export const getMediaUrl = (url: string | null | undefined, cacheTag?: string | null): string => {
  if (!url) return ''
  return cacheTag ? `${url}?${encodeURIComponent(cacheTag)}` : url
}
