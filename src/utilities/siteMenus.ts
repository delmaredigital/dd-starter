/** The menus this site shows. Editors choose which menu is in each. */
export const siteMenus = [
  { key: 'header', title: 'Header' },
  { key: 'footer', title: 'Footer', layout: 'columns' },
] as const

export type SiteMenu = (typeof siteMenus)[number]['key']
