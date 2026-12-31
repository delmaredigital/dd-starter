import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidateTag } from 'next/cache'

/**
 * Pages are rendered for each visit, because A/B tests depend on the visitor.
 * Only the sitemap and the list of old addresses are cached here. The menus are
 * too, and hear about pages themselves: see `menusPlugin` in `src/plugins`.
 */
const revalidate = () => {
  revalidateTag('pages-sitemap', { expire: 0 })
  revalidateTag('moved_pages', { expire: 0 })
}

export const revalidatePage: CollectionAfterChangeHook = ({
  doc,
  previousDoc,
  req: { context },
}) => {
  if (
    !context.disableRevalidate &&
    (doc._status === 'published' || previousDoc?._status === 'published')
  ) {
    revalidate()
  }
  return doc
}

export const revalidateDeletedPage: CollectionAfterDeleteHook = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) revalidate()
  return doc
}
