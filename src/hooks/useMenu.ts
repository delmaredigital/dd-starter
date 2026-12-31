'use client'

import type { MenuData } from '@delmaredigital/payload-menus/react'
import { useEffect, useState } from 'react'

/** The menu from the server. In the page editor there is none, so it is loaded here. */
export function useMenu(key: string, given: MenuData | null | undefined): MenuData | null | undefined {
  const [menu, setMenu] = useState(given)
  useEffect(() => {
    if (given !== undefined) return
    fetch(`/api/menus/live/${key}`)
      .then((res) => res.json())
      .then((data: { menu: MenuData | null }) => setMenu(data.menu))
      .catch((err) => console.error(`Failed to load the ${key} menu:`, err))
  }, [key, given])
  return given === undefined ? menu : given
}
