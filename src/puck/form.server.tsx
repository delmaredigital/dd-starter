import type { ComponentConfig } from '@puckeditor/core'
import { SiteForm } from '@/components/SiteForm'

/** Shows the form an editor chose in the Form block. The editor's side of it is in `config.ts`. */
export const formBlock: ComponentConfig = {
  render: ({ form }) => (form?.id ? <SiteForm id={form.id} /> : <></>),
}
