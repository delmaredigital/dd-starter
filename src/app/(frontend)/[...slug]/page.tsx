import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import { getContentReadOptions } from '@/utilities/getContentReadOptions'
import React, { cache } from 'react'

import { generateMeta } from '@/utilities/generateMeta'
import { decodeSlug, getPath } from '@/utilities/getPath'
import PageClient from './page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { PuckPage } from '@/components/PuckPage'

// Rendered for each visit: A/B tests depend on the visitor, and a change in the editor shows at once
export const dynamic = 'force-dynamic'

type Args = {
  params: Promise<{
    slug: string[]
  }>
}

export default async function Page({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  // A page in a folder has one segment per folder
  const decodedSlug = decodeSlug((await paramsPromise).slug)
  const url = '/' + decodedSlug
  const page = await queryPageBySlug({
    slug: decodedSlug,
  })

  if (!page) {
    return <PayloadRedirects url={url} />
  }

  return (
    <article>
      <PageClient />
      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <PuckPage page={page} path={url} draft={draft} />
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  // A page in a folder has one segment per folder
  const decodedSlug = decodeSlug((await paramsPromise).slug)
  const page = await queryPageBySlug({
    slug: decodedSlug,
  })

  return generateMeta({ doc: page, path: page ? getPath('pages', page) : undefined })
}

const queryPageBySlug = cache(async ({ slug }: { slug: string }) => {
  const payload = await getPayload({ config: configPromise })
  const readOptions = await getContentReadOptions(payload)

  const result = await payload.find({
    collection: 'pages',
    ...readOptions,
    limit: 1,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})
