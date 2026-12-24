import type { Metadata } from 'next'
import { cache } from 'react'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { getLiveForm } from '@delmaredigital/payload-forms'
import { PayloadForm } from '@delmaredigital/payload-forms/react'

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<Record<string, string | string[]>>
}

/** One read for the page and its title. A form that isn't published gives `null`. */
const loadForm = cache(async ({ params, searchParams }: Props) =>
  getLiveForm(await getPayload({ config }), (await params).id, { searchParams }),
)

/** A page that is only a form, in the design chosen in the form builder. */
export default async function FormPage(props: Props) {
  const form = await loadForm(props)
  return form ? <PayloadForm form={form} fullPage /> : notFound()
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  // The name in the admin panel is only for editors, so take the title visitors see.
  const title = (await loadForm(props))?.definition.welcome?.title
  return { title: typeof title === 'string' && title ? `${title} | DD Starter` : 'DD Starter' }
}
