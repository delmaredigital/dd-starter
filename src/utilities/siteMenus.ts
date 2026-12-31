/** The menus this site shows. The plugin offers them to whoever creates a menu. */
export const siteMenus = [
  { key: 'header', title: 'Header' },
  { key: 'footer', title: 'Footer', layout: 'columns' },
] as const

export type SiteMenu = (typeof siteMenus)[number]['key']
