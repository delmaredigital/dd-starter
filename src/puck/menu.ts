import { createMenuBlock } from '@delmaredigital/payload-menus/puck'

/**
 * Shows any published menu built under Menus in the admin panel, in the editor
 * and on the site. The site's own header and footer don't need it: they show
 * the menus with the keys `header` and `footer` on every page.
 */
export const menuBlock = createMenuBlock()
