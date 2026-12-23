import type { PayloadRequest } from 'payload'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { revalidatePath } = vi.hoisted(() => ({ revalidatePath: vi.fn() }))
vi.mock('next/cache', () => ({ revalidatePath, revalidateTag: vi.fn() }))

import { revalidatePost } from '@/collections/Posts/hooks/revalidatePost'
import { generateMeta } from '@/utilities/generateMeta'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'
import { decodeSlug, getPath } from '@/utilities/getPath'

const req = { payload: { logger: { info: vi.fn() } }, context: {} } as unknown as PayloadRequest

describe('addresses', () => {
  beforeEach(() => revalidatePath.mockClear())

  it('keep the folders of a page or post, and encode the rest', () => {
    expect(getPath('pages', { slug: 'services/a & b?' })).toBe('/services/a%20%26%20b%3F')
    expect(getPath('posts', { slug: 'news/first' })).toBe('/posts/news/first')
    expect(decodeSlug(['services', 'a%20%26%20b%3F'])).toBe('services/a & b?')
    expect(decodeSlug(['50%'])).toBe('50%')
  })

  it('are / for the homepage, whatever its slug', () => {
    expect(getPath('pages', { slug: 'home' })).toBe('/')
    expect(getPath('pages', { slug: 'landing', isHomepage: true })).toBe('/')
  })

  it('are used for the preview', () => {
    const url = generatePreviewPath({ collection: 'posts', slug: 'news/first', req })
    expect(new URLSearchParams(url?.split('?')[1]).get('path')).toBe('/posts/news/first')
  })

  it('are what a page tells search engines, and a missing page tells nothing', async () => {
    const meta = await generateMeta({ doc: { slug: 'about' }, path: '/about' })
    expect(meta.alternates?.canonical).toBe('/about')
    expect(meta.openGraph).toMatchObject({ url: '/about' })

    const missing = await generateMeta({ doc: null })
    expect(missing.alternates).toBeUndefined()
    expect(missing.openGraph).not.toHaveProperty('url')
  })

  it('are refreshed when a post moves, the old ones too', () => {
    revalidatePost({
      doc: { _status: 'published', slug: 'news/first', slugHistory: [{ slug: 'first' }] },
      previousDoc: { _status: 'published', slug: 'first' },
      req,
    } as unknown as Parameters<typeof revalidatePost>[0])
    expect(revalidatePath.mock.calls.map(([path]) => path).sort()).toEqual([
      '/posts',
      '/posts/first',
      '/posts/news/first',
      '/posts/page/[pageNumber]',
    ])
  })
})
