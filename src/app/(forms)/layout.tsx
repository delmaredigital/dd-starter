import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import React from 'react'

import { getServerSideURL } from '@/utilities/getURL'

/** Forms fill the window, so they come without the site's header, footer and styles. */
export default function FormsLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body className={GeistSans.className} style={{ margin: 0 }}>{children}</body>
    </html>
  )
}

export const metadata: Metadata = { metadataBase: new URL(getServerSideURL()) }
