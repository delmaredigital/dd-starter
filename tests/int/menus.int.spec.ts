// @vitest-environment node
import { randomUUID } from 'node:crypto'
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { getPayload, type Payload } from 'payload'
import { revalidateTag } from 'next/cache'
import config from '@/payload.config'
import type { Footer, Header } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getLinkHref } from '@/utilities/getPath'

/** The header and footer link to pages, and go to every visitor. Needs POSTGRES_URL. */
vi.mock('@payloadcms/storage-vercel-blob', () => ({
  vercelBlobStorage: () => (config: unknown) => config,
}))
vi.mock('next/cache', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/cache')>()),
  revalidatePath: vi.fn(),
  revalidateTag: vi.fn(),
  unstable_cache: (read: unknown) => read,
}))

const name = `menus-${randomUUID().slice(0, 8)}`
const secret = `${name}-secret`
const quiet = { disableRevalidate: true }
const globals = ['header', 'footer'] as const

let payload: Payload
const before = {} as Record<(typeof globals)[number], unknown>
const ids: number[] = []

const createPage = async (slug: string, status: 'draft' | 'published') => {
  const options = {
    collection: 'pages' as const,
    data: {
      title: slug,
      slug,
      pageLayout: 'default' as const,
      _status: status,
      puckData: { root: { props: {} }, content: [{ type: 'Text', props: { id: slug, text: secret } }] },
    },
    context: quiet,
  }
  const page = await (status === 'draft' ? payload.create({ ...options, draft: true }) : payload.create(options))
  ids.push(page.id)
  return page
}

const read = async (slug: (typeof globals)[number]) => (await getCachedGlobal(slug, 1)()) as Header | Footer

beforeAll(async () => {
  payload = await getPayload({ config })
  const live = await createPage(`${name}-live`, 'published')
  const draft = await createPage(`${name}-draft`, 'draft')
  const offline = await createPage(`${name}-offline`, 'published')
  for (const slug of globals) {
    before[slug] = (await payload.findGlobal({ slug, depth: 0 })).navItems ?? []
    await payload.updateGlobal({
      slug,
      data: {
        navItems: [live, draft, offline].map(({ id, title }) => ({
          link: {
            type: 'reference' as const,
            label: title,
            reference: { relationTo: 'pages' as const, value: id },
          },
        })),
      },
      context: quiet,
    })
  }
  await payload.update({ collection: 'pages', id: offline.id, data: { _status: 'draft' }, context: quiet })
}, 60_000)

afterAll(async () => {
  for (const slug of globals) {
    await payload.updateGlobal({ slug, data: { navItems: before[slug] as never }, context: quiet })
  }
  for (const id of ids) await payload.delete({ collection: 'pages', id, context: quiet })
  await payload.destroy()
})

describe.each(globals)('%s', (slug) => {
  it('links to published pages only', async () => {
    const hrefs = (await read(slug)).navItems?.map(({ link }) => getLinkHref(link))
    expect(hrefs).toEqual([`/${name}-live`, null, null])
  })

  it('carries no page content', async () => {
    const data = JSON.stringify(await read(slug))
    expect(data).toContain(`${name}-live`)
    expect(data).not.toContain(secret)
    expect(data).not.toContain('puckData')
  })
})

describe('a link', () => {
  const page = { relationTo: 'pages' as const, value: 1 }

  it('to a page does not fall back to an address typed in before', () => {
    expect(getLinkHref({ type: 'reference', reference: page, url: '/old' })).toBeNull()
    expect(getLinkHref({ type: 'custom', reference: page, url: '/old' })).toBe('/old')
  })

  it('to the homepage goes to /', () => {
    expect(getLinkHref({ type: 'reference', reference: { ...page, value: { slug: 'start', isHomepage: true } } })).toBe('/')
  })
})

describe('a change to a page', () => {
  const refreshed = () => vi.mocked(revalidateTag).mock.calls.map(([tag]) => tag)
  beforeEach(() => vi.mocked(revalidateTag).mockClear())

  it('refreshes the menus when visitors can see it', async () => {
    await payload.update({ collection: 'pages', id: ids[0], data: { title: `${name}-renamed` } })
    expect(refreshed()).toEqual(expect.arrayContaining(['global_header', 'global_footer']))
  })

  it('leaves them alone when it is a draft', async () => {
    await payload.update({ collection: 'pages', id: ids[1], draft: true, data: { title: `${name}-renamed` } })
    expect(refreshed()).not.toContain('global_header')
  })
})
