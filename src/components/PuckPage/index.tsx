import React, { Suspense } from 'react'
import { after } from 'next/server'
import type { Data } from '@puckeditor/core'
import { resolvePuckData } from '@delmaredigital/payload-puck/integrations'
import { HybridPageRenderer, type HybridPageData } from '@delmaredigital/payload-puck/render'
import { ExperimentsProvider } from '@delmaredigital/payload-experiments/client'
import {
  getAssignments,
  recordExposures,
  resolveExperimentData,
  toClientAssignments,
} from '@delmaredigital/payload-experiments/rsc'
import { getPayload } from 'payload'
import config from '@payload-config'
import { serverRuntime } from '@/experiments/serverRuntime'
import { puckServerConfig } from '@/puck/config.server'
import { puckRenderLayouts } from '@/lib/puck/render-layouts'

type Props = {
  page: unknown
  /** The served pathname, e.g. `/` or `/about`. */
  path: string
  /** Draft/preview renders show the content as authored and record nothing. */
  draft: boolean
}

async function Renderer({ page }: { page: HybridPageData }) {
  // Fills in what blocks only point to, such as a form, so visitors don't wait
  // for it. The editor's Preview does the same through `renderConfig`.
  const puckData = await resolvePuckData(page.puckData, {
    payload: await getPayload({ config }),
    page: { collection: 'pages', id: page.id as number },
  })

  return (
    <HybridPageRenderer
      page={{ ...page, puckData }}
      config={puckServerConfig}
      layouts={puckRenderLayouts}
      legacyRenderer={() => (
        <div className="container py-16">
          <p>This page uses a legacy format. Please edit it in the Puck editor to update.</p>
        </div>
      )}
    />
  )
}

/**
 * Renders the version of each A/B test this visitor is assigned, records
 * exposures for what was rendered after the response, and provides the
 * client context for viewport exposures and click goals.
 */
async function TestedPage({ page, path }: { page: HybridPageData; path: string }) {
  const assignments = await getAssignments(serverRuntime)
  const puckData = page.puckData as Data | null | undefined
  if (!puckData) return <Renderer page={page} />

  const { data, rendered } = resolveExperimentData(puckData, assignments)
  after(() => recordExposures(serverRuntime, rendered, assignments))

  return (
    <ExperimentsProvider value={toClientAssignments(assignments, { pathname: path })}>
      <Renderer page={{ ...page, puckData: data }} />
    </ExperimentsProvider>
  )
}

export function PuckPage({ page, path, draft }: Props) {
  const hybrid = page as HybridPageData
  if (draft) return <Renderer page={hybrid} />
  return (
    <Suspense fallback={null}>
      <TestedPage page={hybrid} path={path} />
    </Suspense>
  )
}
