# See "Deploying with Docker" in the README.
# From https://github.com/vercel/next.js/blob/canary/examples/with-docker/Dockerfile

FROM node:26-alpine AS base

# Node 25 and later come without Corepack, which installs the pnpm version named in package.json
RUN npm install -g corepack && corepack enable pnpm

# Install dependencies only when needed
FROM base AS deps
# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile


# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Next.js collects completely anonymous telemetry data about general usage.
# Learn more here: https://nextjs.org/telemetry
# Uncomment the following line in case you want to disable telemetry during the build.
# ENV NEXT_TELEMETRY_DISABLED=1

# The build reads the database, so it needs your environment. Keep this file name: Next.js copies
# `.env` and `.env.production` into the image, but not this one. The last line makes sure of it.
ENV NEXT_OUTPUT=standalone
RUN --mount=type=secret,id=env,target=/app/.env.production.local \
  pnpm run build && \
  test -z "$(find .next/standalone -name '.env*' -not -path '*/node_modules/*')"

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
# Uncomment the following line in case you want to disable telemetry during runtime.
# ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Remove this line if you do not have this folder
COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Uploads go here when there is no BLOB_READ_WRITE_TOKEN. Mount a volume, or a new container loses them
RUN mkdir -p public/media && chown nextjs:nodejs public/media

# Automatically leverage output traces to reduce image size
# https://nextjs.org/docs/advanced-features/output-file-tracing
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000

# server.js is created by next build from the standalone output
# https://nextjs.org/docs/pages/api-reference/next-config-js/output
CMD HOSTNAME="0.0.0.0" node server.js
