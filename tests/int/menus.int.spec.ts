// @vitest-environment node
import { randomUUID } from 'node:crypto'
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { getPayload, type Payload } from 'payload'
import { revalidateTag } from 'next/cache'
import { getMenu } from '@delmaredigital/payload-menus'
import config from '@/payload.config'

/** The menus go to every visitor, and follow pages and posts. Needs POSTGRES_URL. */
vi.mock('@payloadcms/storage-vercel-blob', async (importOriginal) => {
  const { vercelBlobStorage } = await importOriginal<typeof import('@payloadcms/storage-vercel-blob')>()
  return {
    vercelBlobStorage: (options: Parameters<typeof vercelBlobStorage>[0]) =>
      vercelBlobStorage({ ...options, enabled: false }),
  }
})
vi.mock('next/cache', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/cache')>()),
  revalidatePath: vi.fn(),
  revalidateTag: vi.fn(),
}))

const name = `menus-${randomUUID().slice(0, 8)}`
const quiet = { disableRevalidate: true }
let payload: Payload
let menu: number
const ids: number[] = []

const createPage = async (slug: string, status: 'draft' | 'published') => {
  const options = {
    collection: 'pages' as const,
    data: { title: slug, slug, pageLayout: 'default' as const, _status: status, puckData: { root: { props: {} }, content: [] } },
    context: quiet,
    overrideAccess: true,
  }
  const page = await (status === 'draft' ? payload.create({ ...options, draft: true }) : payload.create(options))
  ids.push(page.id)
  return page
}

beforeAll(async () => {
  payload = await getPayload({ config })
  const pages = [await createPage(`${name}-live`, 'published'), await createPage(`${name}-draft`, 'draft')]
  const definition = { layout: 'bar', collapseAt: 768, items: pages.map(({ id }) => ({ id: `p${id}`, type: 'page', page: { collection: 'pages', id } })) }
  menu = (await payload.create({ collection: 'menus', data: { title: name, key: name, definition, _status: 'published' }, context: quiet, overrideAccess: true })).id
}, 60_000)

afterAll(async () => {
  await payload.delete({ collection: 'menus', id: menu, context: quiet, overrideAccess: true })
  for (const id of ids) await payload.delete({ collection: 'pages', id, context: quiet, overrideAccess: true })
  await payload.destroy()
})

describe('a menu', () => {
  const refreshed = () => vi.mocked(revalidateTag).mock.calls.some(([tag]) => tag === 'menus')
  beforeEach(() => vi.mocked(revalidateTag).mockClear())

  it('links to published pages only', async () => {
    expect((await getMenu(payload, name))?.items).toEqual([{ id: `p${ids[0]}`, label: `${name}-live`, href: `/${name}-live` }])
  })

  it('is read again when a page that visitors can see changes', async () => {
    await payload.update({ collection: 'pages', id: ids[0], data: { title: `${name}-renamed` }, overrideAccess: true })
    expect(refreshed()).toBe(true)
    expect((await getMenu(payload, name))?.items[0]?.label).toBe(`${name}-renamed`)
  })

  it('stays as it is when a draft changes', async () => {
    await payload.update({ collection: 'pages', id: ids[1], draft: true, data: { title: `${name}-other` }, overrideAccess: true })
    expect(refreshed()).toBe(false)
  })
})
