/**
 * Server-safe Puck Configuration
 *
 * This config is used for server-side rendering with HybridPageRenderer.
 * All components are server-safe (no 'use client' directive, no React hooks).
 */

import { baseConfig, extendConfig } from '@delmaredigital/payload-puck/config'
import { experimentsPuck } from '@delmaredigital/payload-experiments/puck'
import { formBlock } from './form'
import { menuBlock } from './menu'

/**
 * Server-safe base configuration
 *
 * Uses the built-in base config which includes server-safe versions of:
 * - Section, Flex, Grid, Columns
 * - Heading, Text, RichText
 * - Button, Image, Video
 * - Spacer, Divider
 *
 * Extend this with custom server-safe components as needed:
 *
 * import { extendConfig } from '@delmaredigital/payload-puck/config'
 *
 * export const serverConfig = extendConfig({
 *   base: baseConfig,
 *   components: {
 *     MyComponent: MyComponentServerConfig,
 *   },
 * })
 */
export const puckServerConfig = extendConfig({
  base: baseConfig,
  components: { Form: formBlock, Menu: menuBlock },
  // payload-experiments: renders the Test block (A/B tests category).
  integrations: [experimentsPuck()],
})
