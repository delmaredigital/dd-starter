import type { NextConfig } from 'next'
import { withPayload } from '@payloadcms/next/withPayload'

import redirects from './redirects'
import { checkEnvironment } from './src/checkEnvironment'

checkEnvironment()

const NEXT_PUBLIC_SERVER_URL =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.__NEXT_PRIVATE_ORIGIN || 'http://localhost:3000')

const nextConfig: NextConfig = {
  images: {
    // Uploads, whose address ends in the date of their last change, and files in public/
    localPatterns: [{ pathname: '/api/media/file/**' }, { pathname: '/**', search: '' }],
    remotePatterns: [
      ...[NEXT_PUBLIC_SERVER_URL].map((item) => {
        const url = new URL(item)
        return {
          hostname: url.hostname,
          protocol: url.protocol.replace(':', '') as 'http' | 'https',
        }
      }),
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    return webpackConfig
  },
  reactStrictMode: true,
  // Set by the Dockerfile
  output: process.env.NEXT_OUTPUT === 'standalone' ? 'standalone' : undefined,
  // payload-experiments: lets the proxy tell App Router navigations from prefetches.
  skipProxyUrlNormalize: true,
  redirects,
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
