'use client'

import { extendConfig, fullConfig } from '@delmaredigital/payload-puck/config/editor'
import { formBlock } from './form'
import { menuBlock } from './menu'

/**
 * Puck Editor Configuration
 *
 * Uses the full built-in config which includes:
 * - Section, Flex, Grid, Columns
 * - Heading, Text, RichText
 * - Button, Image, Video
 * - Spacer, Divider
 *
 * and two blocks for what is built in the admin: a Form and a Menu.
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
  components: { Form: formBlock, Menu: menuBlock },
  categories: {
    forms: { title: 'Forms', components: ['Form'] },
    menus: { title: 'Menus', components: ['Menu'] },
  },
})
