import { revalidateTag } from 'next/cache'

/**
 * Refreshes the header and footer. Their links depend on the pages and posts they
 * point to: on the address, and on whether visitors may read them.
 */
export const revalidateMenus = () => {
  revalidateTag('global_header', { expire: 0 })
  revalidateTag('global_footer', { expire: 0 })
}
