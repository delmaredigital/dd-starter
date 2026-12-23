import { PayloadRequest } from 'payload'

import { getPath } from './getPath'

type Props = {
  collection: 'pages' | 'posts'
  slug: string
  isHomepage?: boolean | null
  req: PayloadRequest
}

export const generatePreviewPath = ({ collection, slug, isHomepage }: Props) => {
  // Allow empty strings, e.g. for the homepage
  if (slug === undefined || slug === null) {
    return null
  }

  const encodedParams = new URLSearchParams({
    slug: encodeURIComponent(slug),
    collection,
    path: getPath(collection, { slug, isHomepage }),
    previewSecret: process.env.PREVIEW_SECRET || '',
  })

  const url = `/next/preview?${encodedParams.toString()}`

  return url
}
