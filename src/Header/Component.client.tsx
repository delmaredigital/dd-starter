'use client'
import { Menu } from '@delmaredigital/payload-menus/next'
import type { MenuData } from '@delmaredigital/payload-menus/react'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import { SearchIcon } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect } from 'react'

import { Logo } from '@/components/Logo/Logo'
import { useMenu } from '@/hooks/useMenu'

interface HeaderClientProps {
  /** Built under Menus in the admin, with the key `header`. */
  menu?: MenuData | null
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ menu: given }) => {
  const menu = useMenu('header', given)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()

  useEffect(() => {
    setHeaderTheme(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  return (
    <header className={`container relative z-20 ${headerTheme === 'dark' ? 'dark' : ''}`}>
      <div className="py-8 flex items-center justify-between gap-6">
        <Link href="/">
          <Logo loading="eager" priority="high" className="invert dark:invert-0" />
        </Link>
        <div className="flex items-center gap-3">
          <Menu menu={menu} label="Main" />
          <Link href="/search">
            <span className="sr-only">Search</span>
            <SearchIcon className="w-5 text-primary" />
          </Link>
        </div>
      </div>
    </header>
  )
}
