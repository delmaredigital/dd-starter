import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, Payload } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Post } from '../../../payload-types'

/** Next.js keeps track of decoded addresses, but leaves these two encoded. */
const toPath = (slug: string) => `/posts/${slug.replace(/[#?]/g, encodeURIComponent)}`

/** Refreshes the address of the post, and its old ones: those redirect to it. */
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
  revalidateTag('posts-sitemap', { expire: 0 })
  revalidateTag('moved_posts', { expire: 0 })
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
