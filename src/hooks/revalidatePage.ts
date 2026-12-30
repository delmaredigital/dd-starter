import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidateTag } from 'next/cache'

import { revalidateMenus } from './revalidateMenus'

/**
 * Pages are rendered for each visit, because A/B tests depend on the visitor.
 * Only the sitemap, the list of old addresses and the menus are cached.
 */
const revalidate = () => {
  revalidateTag('pages-sitemap', { expire: 0 })
  revalidateTag('moved_pages', { expire: 0 })
  revalidateMenus()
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
