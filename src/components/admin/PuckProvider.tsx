'use client'

import { PuckConfigProvider } from '@delmaredigital/payload-puck/client'
import { experimentsPuckEditor } from '@delmaredigital/payload-experiments/puck/editor'
import { puckConfig } from '@/puck/config'
import { puckLayouts } from '@/lib/puck/layouts'

// Created once at module scope: a new object per render rebuilds Puck's config.
const integrations = [experimentsPuckEditor()]

export default function PuckProvider({ children }: { children: React.ReactNode }) {
  return (
    <PuckConfigProvider config={puckConfig} layouts={puckLayouts} integrations={integrations}>
      {children}
    </PuckConfigProvider>
  )
}
