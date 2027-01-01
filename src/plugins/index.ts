import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { searchPlugin } from '@payloadcms/plugin-search'
import { Plugin } from 'payload'
import { after } from 'next/server'
import { revalidateDeletedPage, revalidatePage } from '@/hooks/revalidatePage'
import { revalidateRedirects } from '@/hooks/revalidateRedirects'
import { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'
import { searchFields } from '@/search/fieldOverrides'
import { beforeSyncWithSearch } from '@/search/beforeSync'
import { pageTreePlugin } from '@delmaredigital/payload-page-tree'
import { createPuckPlugin } from '@delmaredigital/payload-puck/plugin'
import { puckLayoutOptions } from '@/lib/puck/layout-options'
import {
  betterAuthCollections,
  createBetterAuthPlugin,
  payloadAdapter,
} from '@delmaredigital/payload-better-auth'
import { betterAuthOptions } from '@/lib/auth/config'
import { betterAuth } from 'better-auth'
import { createExperimentsPlugin } from '@delmaredigital/payload-experiments'
import { serverRuntime } from '@/experiments/serverRuntime'
import { allowExperimentEvents } from '@/experiments/rateLimit'
import { formsPlugin } from '@delmaredigital/payload-forms'
import { menusPlugin } from '@delmaredigital/payload-menus'
import { revalidateTag } from 'next/cache'

import { Page, Post } from '@/payload-types'
import { siteMenus } from '@/utilities/siteMenus'
import { getPath } from '@/utilities/getPath'
import { getServerSideURL } from '@/utilities/getURL'
import { admin, isAdmin } from '@/access/admin'
import { adminOrPublished } from '@/access/adminOrPublished'

const generateTitle: GenerateTitle<Post | Page> = ({ doc }) => {
  return doc?.title ? `${doc.title} | DD Starter` : 'DD Starter'
}

const generateURL: GenerateURL<Post | Page> = ({ collectionSlug, doc }) =>
  getServerSideURL() +
  (doc?.slug ? getPath(collectionSlug === 'posts' ? 'posts' : 'pages', doc) : '')

export const plugins: Plugin[] = [
  // Better Auth - collections must come before createBetterAuthPlugin
  betterAuthCollections({
    betterAuthOptions,
    skipCollections: ['user'], // We define Users ourselves
  }),
  // Initialize Better Auth with auto-injected endpoints and admin components
  createBetterAuthPlugin({
    createAuth: (payload) =>
      betterAuth({
        ...betterAuthOptions,
        database: payloadAdapter({
          payloadClient: payload,
          adapterConfig: {
            enableDebugLogs: false,
          },
        }),
        // For Payload's default SERIAL IDs:
        advanced: {
          database: {
            generateId: 'serial',
          },
        },
        secret: process.env.BETTER_AUTH_SECRET,
        trustedOrigins: [
          'http://localhost:3000',
          'https://localhost:3000',
          process.env.NEXT_PUBLIC_APP_URL,
        ].filter(Boolean) as string[],
      }),
    admin: {
      betterAuthOptions, // Required for management UI auto-detection
      // payload-better-auth 0.9+: the default login view no longer imports the
      // optional passkey peer. Point at the passkey-enabled wrapper to keep
      // passkey sign-in on the admin login.
      loginViewComponent:
        '@delmaredigital/payload-better-auth/components/login-passkey#LoginViewWrapperWithPasskey',
      login: {
        enablePasskey: true, // Enable passkey sign-in option
        afterLoginPath: '/admin/page-tree', // Redirect to page tree after login
      },
      apiKey: {
        requiredRole: 'admin',
      },
    },
  }),
  // Puck - visual page editor (must run BEFORE page-tree so Pages collection exists)
  createPuckPlugin({
    pagesCollection: 'pages',
    // Only admins author pages; the public reads published pages only.
    access: {
      read: adminOrPublished,
      create: admin,
      update: admin,
      delete: admin,
      readVersions: admin,
    },
    collectionOverrides: {
      authorship: false,
      hooks: { afterChange: [revalidatePage], afterDelete: [revalidateDeletedPage] },
    },
    layouts: puckLayoutOptions,
    // The config pages render with, so Preview fills in blocks as the site does.
    // A function: Payload's command line doesn't load the components.
    renderConfig: () => import('@/puck/config.server').then((m) => m.puckServerConfig),
    // Built by 'build:puck-css' (Tailwind CLI) into public/ — same URL in dev
    // and production.
    // The experiments Test block's editor styles are copied there by the same
    // script, from the package (re-copied on every dev/build).
    editorStylesheets: ['/puck-editor-styles.css', '/xp-puck-editor.css'],
  }),
  // A/B testing - Test blocks in Puck pages, results in the admin.
  // Only admins create, run and read tests.
  createExperimentsPlugin({
    runtime: serverRuntime,
    access: { manage: ({ req }) => isAdmin(req.user) },
    attributeKeys: { staff: { type: 'boolean' } },
    events: {
      rateLimit: allowExperimentEvents,
      origin: getServerSideURL(),
    },
    puck: { enabled: true, collections: ['pages'] },
  }),
  // Page Tree - hierarchical URL management (runs after Puck creates Pages)
  pageTreePlugin({
    collections: ['pages', 'posts'],
    folderSlug: 'payload-folders',
    segmentFieldName: 'pathSegment',
    pageSegmentFieldName: 'pageSegment',
    // Gate the /api/page-tree/* endpoints (the plugin also enforces collection
    // access on every operation; this stops non-admins at the door).
    access: ({ req }) => isAdmin(req.user),
    customizeFolderCollection: (collection) => ({
      ...collection,
      versions: false,
      authorship: false,
      access: {
        ...((collection.access as Record<string, unknown> | undefined) ?? {}),
        create: admin,
        update: admin,
        delete: admin,
      },
    }),
  }),
  // Forms - built under Forms in the admin, shown in Puck pages or at /forms/<id>
  formsPlugin({
    formURL: '/forms/:id',
    // Responses hold personal details: only admins build forms and read answers.
    access: { manage: admin },
    // Visitors get their reply at once; emails and webhooks go out after it.
    followUps: { background: (work) => after(work) },
  }),
  // Menus - the header and footer, built under Menus in the admin. After Page Tree
  // and Puck, so that it hears about their collections.
  menusPlugin({
    collections: {
      pages: true,
      posts: { href: ({ doc }) => getPath('posts', { slug: doc.slug as string }) },
    },
    menus: siteMenus,
    access: { manage: admin },
    preview: { stylesheets: ['/puck-editor-styles.css'] },
    onChange: ({ req }) => {
      if (!req.context.disableRevalidate) revalidateTag('menus', { expire: 0 })
    },
  }),
  // Redirects
  redirectsPlugin({
    collections: ['pages', 'posts'],
    overrides: {
      // Payload 4 keeps versions by default, and lets everyone who may read a redirect read them
      versions: false,
      authorship: false,
      access: { create: admin, update: admin, delete: admin },
      // @ts-expect-error - This is a valid override, mapped fields don't resolve to the same type
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'from') {
            return {
              ...field,
              admin: {
                description: 'You will need to rebuild the website when changing this field.',
              },
            }
          }
          return field
        })
      },
      hooks: {
        afterChange: [revalidateRedirects],
        afterDelete: [revalidateRedirects],
      },
    },
  }),
  // SEO
  seoPlugin({
    generateTitle,
    generateURL,
  }),
  // Search
  searchPlugin({
    collections: ['posts'],
    beforeSync: beforeSyncWithSearch,
    searchOverrides: {
      // The plugin syncs records itself; nobody creates them by hand.
      access: { update: admin, delete: admin },
      fields: ({ defaultFields }) => {
        return [...defaultFields, ...searchFields]
      },
    },
  }),
]
