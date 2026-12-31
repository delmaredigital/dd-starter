'use client'

import { Menu } from '@delmaredigital/payload-menus/next'
import type { MenuData } from '@delmaredigital/payload-menus/react'
import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo/Logo'
import { useMenu } from '@/hooks/useMenu'
import { ThemeSelector } from '@/providers/Theme/ThemeSelector'

interface FooterClientProps {
  /** Built under Menus in the admin, with the key `footer`. */
  menu?: MenuData | null
}

export const FooterClient: React.FC<FooterClientProps> = ({ menu: given }) => {
  const menu = useMenu('footer', given)

  return (
    <footer className="mt-auto border-t border-border bg-black dark:bg-card text-white">
      <div className="container py-8 gap-8 flex flex-col">
        <Menu menu={menu} label="Footer" />
        <div className="flex items-center justify-between gap-4">
          <Link className="flex items-center" href="/">
            <Logo />
          </Link>
          <ThemeSelector />
        </div>
      </div>
    </footer>
  )
}
