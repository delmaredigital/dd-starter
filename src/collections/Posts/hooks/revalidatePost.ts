import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, Payload } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Post } from '../../../payload-types'

import { revalidateMenus } from '@/hooks/revalidateMenus'

/** Next.js keeps track of decoded addresses, but leaves these two encoded. */
const toPath = (slug: string) => `/posts/${slug.replace(/[#?]/g, encodeURIComponent)}`

/** Refreshes the address of the post, its old ones, which redirect to it, the lists of posts and the menus. */
const revalidate = (payload: Payload, ...posts: (Post | undefined)[]) => {
  const slugs = posts.flatMap((post) => [
    post?.slug,
    ...(post?.slugHistory ?? []).map(({ slug }) => slug),
  ])

  for (const slug of new Set(slugs)) {
    if (!slug) continue
    payload.logger.info(`Revalidating post at path: ${toPath(slug)}`)
    revalidatePath(toPath(slug))
  }
  revalidatePath('/posts')
  revalidatePath('/posts/page/[pageNumber]', 'page')
  revalidateTag('posts-sitemap', { expire: 0 })
  revalidateTag('moved_posts', { expire: 0 })
  revalidateMenus()
}

export const revalidatePost: CollectionAfterChangeHook<Post> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  // Also when the post was published before: it went offline
  if (
    !context.disableRevalidate &&
    (doc._status === 'published' || previousDoc?._status === 'published')
  ) {
    revalidate(payload, doc, previousDoc)
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Post> = ({
  doc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) revalidate(payload, doc)

  return doc
}
