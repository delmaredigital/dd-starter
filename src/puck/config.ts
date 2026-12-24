'use client'

import { extendConfig, fullConfig } from '@delmaredigital/payload-puck/config/editor'
import { createFormBlock } from '@delmaredigital/payload-forms/puck'
import { siteFormStyle } from '@/components/SiteForm'

/**
 * Puck Editor Configuration
 *
 * Uses the full built-in config which includes:
 * - Section, Flex, Grid, Columns
 * - Heading, Text, RichText
 * - Button, Image, Video
 * - Spacer, Divider
 *
 * and a Form block, which shows a form built under Forms in the admin.
 *
 * Extend this with custom components as needed:
 *
 * export const customConfig = extendConfig({
 *   base: fullConfig,
 *   components: {
 *     MyComponent: MyComponentConfig,
 *   },
 *   categories: {
 *     custom: {
 *       title: 'Custom',
 *       components: ['MyComponent'],
 *     },
 *   },
 * })
 */
export const puckConfig = extendConfig({
  base: fullConfig,
  components: { Form: createFormBlock({ style: siteFormStyle }) },
  categories: { forms: { title: 'Forms', components: ['Form'] } },
})
