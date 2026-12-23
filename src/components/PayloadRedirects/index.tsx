import type React from 'react'
import type { Page, Post } from '@/payload-types'

import { getCachedDocument } from '@/utilities/getDocument'
import { getMovedPath } from '@/utilities/getMovedPath'
import { getCachedRedirects } from '@/utilities/getRedirects'
import { getServerSideURL } from '@/utilities/getURL'
import { notFound, redirect } from 'next/navigation'

const isSafeRedirectUrl = (url: string): boolean => {
  // Allow relative paths (but not protocol-relative)
  if (url.startsWith('/') && !url.startsWith('//')) return true

  // For absolute URLs, verify same origin
  try {
    const redirectUrl = new URL(url)
    const appUrl = new URL(getServerSideURL())
    return redirectUrl.origin === appUrl.origin
  } catch {
    return false
  }
}

interface Props {
  disableNotFound?: boolean
  url: string
}

/* This component helps us with SSR based dynamic redirects */
export const PayloadRedirects: React.FC<Props> = async ({ disableNotFound, url }) => {
  const redirects = await getCachedRedirects()()

  const redirectItem = redirects.find(
    ({ from, to }) => from === url && (!to?.url || isSafeRedirectUrl(to.url)),
  )

  if (redirectItem) {
    if (redirectItem.to?.url) {
      redirect(redirectItem.to.url)
    }

    let redirectUrl: string

    if (typeof redirectItem.to?.reference?.value === 'string') {
      const collection = redirectItem.to?.reference?.relationTo
      const id = redirectItem.to?.reference?.value

      const document = (await getCachedDocument(collection, id)()) as Page | Post
      redirectUrl = `${redirectItem.to?.reference?.relationTo !== 'pages' ? `/${redirectItem.to?.reference?.relationTo}` : ''}/${
        document?.slug
      }`
    } else {
      redirectUrl = `${redirectItem.to?.reference?.relationTo !== 'pages' ? `/${redirectItem.to?.reference?.relationTo}` : ''}/${
        typeof redirectItem.to?.reference?.value === 'object'
          ? redirectItem.to?.reference?.value?.slug
          : ''
      }`
    }

    if (redirectUrl) redirect(redirectUrl)
  }

  if (disableNotFound) return null

  // Not a permanent redirect: browsers remember those, and would go in circles once a page moves back
  const movedTo = await getMovedPath(url)
  if (movedTo) redirect(movedTo)

  notFound()
}
