# DD Starter for Payload 4 (beta)

> **This branch runs Payload 4.0.0-beta.15.** Payload 4 is not finished, and each new beta can need changes and migrations. For a site that is going live, use the [`main` branch](https://github.com/delmaredigital/dd-starter), which runs Payload 3.

A Payload CMS and Next.js starter with visual page editing, a page tree, a form builder, a menu builder, A/B tests and Better Auth. Built and maintained by [Delmare Digital](https://delmaredigital.com).

All six [Delmare Digital plugins](https://plugins.delmaredigital.com/starter) are set up in it, so you can try them together.

<p align="center">
  <a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fdelmaredigital%2Fdd-starter%2Ftree%2Fpayload-4&project-name=my-payload-site&build-command=pnpm%20run%20ci&env=PAYLOAD_SECRET,BETTER_AUTH_SECRET,XP_SECRET,CRON_SECRET,PREVIEW_SECRET&envDescription=Five%20secrets%20of%20your%20own.%20Use%20a%20different%20random%20value%20of%20at%20least%2032%20characters%20for%20each%2C%20such%20as%20from%3A%20openssl%20rand%20-hex%2032&envLink=https%3A%2F%2Fgithub.com%2Fdelmaredigital%2Fdd-starter%2Fblob%2Fpayload-4%2FREADME.md%23environment-variables&stores=%5B%7B%22type%22%3A%22integration%22%2C%22protocol%22%3A%22storage%22%2C%22productSlug%22%3A%22neon%22%2C%22integrationSlug%22%3A%22neon%22%7D%2C%7B%22type%22%3A%22blob%22%7D%5D"><img src="https://vercel.com/button" alt="Deploy with Vercel" height="32"></a>
</p>

## Included Plugins

### [@delmaredigital/payload-puck](https://github.com/delmaredigital/payload-puck)
Visual page builder powered by [Puck](https://puckeditor.com). Create pages with a drag-and-drop interface instead of traditional block-based editing.

- Visual WYSIWYG page editing
- Pre-built components (Section, Flex, Grid, Heading, Text, Button, etc.)
- Multiple page layouts (Default, Full Width, Landing)
- Live preview in editor
- Server-side rendering support

### [@delmaredigital/payload-page-tree](https://github.com/delmaredigital/payload-page-tree)
Hierarchical content organization with automatic slug generation.

- Visual tree view for content hierarchy
- Folder-based URL structure
- Auto-generated slugs from path segments
- Works with Pages and Posts collections

### [@delmaredigital/payload-better-auth](https://github.com/delmaredigital/payload-better-auth)
Enhanced authentication using [Better Auth](https://better-auth.com).

- Email/password authentication
- Passkey/WebAuthn support
- Two-factor authentication (TOTP)
- API key management
- Role-based access control

### [@delmaredigital/payload-experiments](https://plugins.delmaredigital.com/docs/experiments)
No-code A/B testing with statistics inside the admin.

- **Test block** in the Puck editor (A/B tests category): one slot per version
- Exposure logging, sequential-safe statistics and plain-English verdicts under **Tests** in the admin
- Admins are treated as staff, so their visits never count toward results

### [@delmaredigital/payload-forms](https://plugins.delmaredigital.com/docs/forms)
A form builder in the admin panel, for contact forms, registrations and surveys.

- Build forms under **Forms**, with templates, themes, rules and a test mode
- **Form block** in the Puck editor, which follows the site's colors, also in dark mode
- A page of its own for every published form, at `/forms/<id>`, in the design chosen in the builder
- Responses with an inbox, export and insights

### [@delmaredigital/payload-menus](https://plugins.delmaredigital.com/docs/menus)
A menu builder in the admin panel, for the header and footer.

- Build menus under **Menus**, and see them on a desktop, a tablet and a phone while you work
- Entries take the names and addresses of pages and posts, and leave out what isn't published
- One entry can list the pages of a folder in the Page Tree
- **Menu block** in the Puck editor, for a menu on a page itself

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org) (App Router)
- **CMS**: [Payload CMS 4](https://payloadcms.com) (beta)
- **Database**: PostgreSQL (`@payloadcms/db-postgres`; Neon on Vercel)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com)
- **Storage**: Vercel Blob Storage

## Getting Started

### Prerequisites

- Node.js 24.22.3+ or 26.13.1+ (CI and the Dockerfile use Node 26)
- pnpm
- PostgreSQL database, or Docker: `docker compose up -d` starts one at `postgresql://postgres@localhost:54320/dd_starter`

### Installation

1. Clone this branch:
   ```bash
   git clone -b payload-4 https://github.com/delmaredigital/dd-starter.git
   ```
2. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```
3. Configure your environment variables (see below)
4. Install dependencies:
   ```bash
   pnpm install
   ```
5. Start the development server:
   ```bash
   pnpm dev
   ```
   The database schema is automatically synced in development mode (push mode).

### Environment Variables

Each secret needs a random value of its own. This prints all five, ready for `.env.local` or for your hosting service:

```bash
for name in PAYLOAD_SECRET BETTER_AUTH_SECRET XP_SECRET CRON_SECRET PREVIEW_SECRET; do echo "$name=$(openssl rand -hex 32)"; done
```

`pnpm dev` and `pnpm build` stop and name the setting if the site can't run without it.

Required:
- `POSTGRES_URL` - PostgreSQL connection string
- `PAYLOAD_SECRET` - Secret for JWT signing (min 32 chars)
- `BETTER_AUTH_SECRET` - Secret for Better Auth (min 32 chars)
- `XP_SECRET` - Signs A/B test visitor cookies (min 32 chars, keep stable)
- `CRON_SECRET` - Bearer token for the scheduled routes (experiment results, rate-limit cleanup, jobs)
- `PREVIEW_SECRET` - Protects draft previews; without it, Preview answers 403

Optional:
- `NEXT_PUBLIC_SERVER_URL` - Public address of the site, such as `https://example.com`. On Vercel it defaults to the production domain
- `BLOB_READ_WRITE_TOKEN` - Vercel Blob storage token
- `PUCK_API_KEY` - For Puck AI page generation (from [puckeditor.com](https://puckeditor.com))

## Project Structure

```
src/
├── app/(frontend)/     # Next.js frontend routes
├── app/(forms)/        # Pages that are only a form
├── app/(payload)/      # Payload admin routes
├── collections/        # Payload collections (Posts, Media, Users)
├── components/         # React components
├── lib/
│   ├── auth/          # Better Auth configuration
│   └── puck/          # Puck layouts and options
├── puck/              # Puck editor configuration
└── plugins/           # Payload plugin configuration
```

## Usage

### Creating Pages

1. Navigate to `/admin/page-tree`
2. Click "New Page" to create a page
3. Use the Puck visual editor to build your page layout
4. Publish when ready

### Managing Content Hierarchy

The Page Tree view (`/admin/page-tree`) provides a visual interface for organizing your content. Drag pages to reorder or nest them within folders.

### Header and footer

1. Go to **Menus** in the admin panel and create a new one. Under **Where it shows**, choose **Header** or **Footer**
2. Add pages, folders or links, and publish it

Until you publish them, the header and footer only show the logo. Their code is in `src/Header` and `src/Footer`, and `src/utilities/siteMenus.ts` lists the menus the site shows.

### Forms

1. Go to **Forms** in the admin panel, create a form and publish it
2. Drop the **Form** block on a page and choose it, or share its own address, `/forms/<id>`. Pages can't use addresses of that shape: a page `contact` in a folder `forms` would not open
3. Read the answers under **Responses** in the form

Forms can send emails after someone fills them in. For that, add an [email adapter](https://payloadcms.com/docs/email/overview) to `src/payload.config.ts` before you publish such a form: without one, no email goes out. Asking visitors for files is off. Before you turn on [`uploads`](https://plugins.delmaredigital.com/docs/forms/questions#files), decide where the files go: everyone who has the address of a file in a public Blob store can open it.

### Authentication and roles

Better Auth handles sign-in; Payload's admin panel manages users. Public sign-up is enabled, so the role model is deliberately strict:

| Role | Admin panel | Author content (pages, posts, media, forms, menus, redirects, templates, folders) | Read form responses | Read published content, fill in forms |
|------|-------------|------------------------------------------------------------------------------------|---------------------|---------------------------------------|
| `admin` | yes | yes | yes | yes |
| `user` | no | no | no | yes |
| anonymous | no | no | no | yes |

The first account created becomes `admin`; every later sign-up is a `user` and cannot set its own role. Users may change their own name and image; everything else on a user, email included, is for admins. If your site needs no accounts, close sign-up after creating yours: set `emailAndPassword: { enabled: true, disableSignUp: true }` in `src/lib/auth/config.ts`. Drafts, version history, the Page Tree endpoints, the job runner and draft preview are all admin-only. An API key, also an admin's, doesn't count as the person it belongs to: to let keys in, add `requirePermission` from payload-better-auth to a collection's rule, as `src/access/admin.ts` shows. The access helpers live in `src/access/` and the integration tests in `tests/int/cms-access.int.spec.ts` pin this matrix.

## Development

```bash
# Start dev server
pnpm dev

# Type check + lint
pnpm check

# Integration tests (needs POSTGRES_URL; CI runs them against a Postgres service)
pnpm test:int

# Browser tests (first run: pnpm exec playwright install chromium)
pnpm test:e2e

# Build for production
pnpm build

# Run production build
pnpm start
```

## Deploying to Vercel

This template is ready to deploy to Vercel:

1. Push your repository to GitHub
2. Import the project in Vercel
3. Configure environment variables in Vercel dashboard
4. **Important**: Override the build command to `pnpm run ci`

The `ci` script runs migrations before building, which is required for production deployments.

`vercel.json` schedules four routes ([Vercel Schedules](https://vercel.com/docs/schedules)), all of which require `Authorization: Bearer $CRON_SECRET`:

| Route | Schedule | Purpose |
|-------|----------|---------|
| `/api/payload-jobs/run` | daily | Payload jobs queue (scheduled publishing) |
| `/api/cron/xp-results` | hourly | Computes A/B test results |
| `/api/cron/xp-limits-cleanup` | daily | Deletes expired experiment rate-limit rows |
| `/api/cron/form-tasks` | every 15 minutes | Tries failed form follow-ups again, deletes responses that are due |

On other hosts, call them from your own scheduler. The experiment rate limiter keys on Vercel's `x-vercel-forwarded-for` header; behind another proxy, update `addressBucket` in `src/experiments/rateLimit.ts` to read your trusted proxy's client-address header. Forms tell visitors apart by the last address in `x-forwarded-for`; with more than one proxy in front, set [`submissions.rateLimit.proxies`](https://plugins.delmaredigital.com/docs/forms/responses#rate-limits).

## Deploying with Docker

The build reads the database, so migrate it first. Then pass your settings twice: as a secret for the build, and again when the image runs.

```bash
pnpm payload migrate
docker build --secret id=env,src=.env.local -t my-site .
docker run --env-file .env.local -v my-site-media:/app/public/media -p 3000:3000 my-site
```

- The volume keeps uploaded files. Without it, a new container starts without them. With `BLOB_READ_WRITE_TOKEN`, they go to Vercel Blob instead.
- The image holds no secrets, so it does not start without settings. Give a hosting service the same variables in its own settings.
- `NEXT_PUBLIC_*` values are public and fixed when you build. Build again to change them.
- A/B tests show everyone the Original until the site knows its visitors' addresses. Outside Vercel, set the header in `src/experiments/rateLimit.ts`, as the end of [Deploying to Vercel](#deploying-to-vercel) says.
- Write values without quotes: `docker run` would keep the quotes as part of the value.
- `POSTGRES_URL` must be reachable from inside Docker: use `host.docker.internal` instead of `localhost` for a database on your computer.

> **Did you build an image from this template before December 23, 2026?** If your project folder had a `.env` or `.env.production` file and you had set `output: 'standalone'`, as the Dockerfile asked, that file is inside the image, secrets included. If you pushed the image to a registry or gave it to anyone, change every secret in the file, the database password too. Then take over the new `Dockerfile` and `.dockerignore`, and delete the old images. A `.env.local` file was not copied into the final image, but it is in the build stage, so do the same if you pushed that stage or its build cache.

## Moving a Payload 3 site to this branch

Try it on a copy of your database first. Tested with a site made from this template on Payload 3.97 and Postgres: pages, drafts, menus, forms, responses, pictures, redirects and passwords were all there afterwards.

Before you start, your migrations on Payload 3 must be complete: `pnpm payload migrate:create --skip-empty` creates nothing and says "Cancelled". Back up the database, and stop the site until you are done. If `pnpm dev` has ever used this database, remove the mark it leaves, or `migrate` asks about data loss:

```bash
psql "$POSTGRES_URL" -c "DELETE FROM payload_migrations WHERE batch = -1"
```

**If you never made a migration of your own,** take over this branch with its three `20270101_*` migrations and run them:

```bash
pnpm payload migrate
```

**If you have migrations of your own,** leave those three files out, also in `src/migrations/index.ts`. They don't know your tables. Create yours in this order:

```bash
pnpm payload migrate:create --file @payloadcms/db-postgres/row-ids
pnpm payload migrate:create --file @payloadcms/db-postgres/sizes-to-variants
pnpm payload migrate:create payload_4              # asks about payload_jobs: choose "create column" each time
pnpm payload migrate
pnpm payload migrate:create check --skip-empty     # must create nothing (it says "Cancelled")
```

Without the second step, the sizes of your pictures would be lost. If your site has several languages and drafts, also [keep your pages published](https://plugins.delmaredigital.com/docs/payload-4-published-status).

Don't start `pnpm dev` before the migrations have run.

## What was tested

On Payload 4.0.0-beta.15: signing in with a password and a passkey, editing and publishing pages, menus, forms, a running A/B test, the Docker image, and the move from Payload 3. **Not tested:** Vercel Blob with a real token.

## Database Migrations

The project uses **push mode** in development, which automatically syncs schema changes.

For production, migrations are created once and included in the repository. If you make schema changes:

```bash
# Create a new migration
pnpm payload migrate:create
```

The experiment rate limiter's table lives in its own Postgres schema (`xp_host`), created by a migration. Keep host-owned tables out of `public`: push mode introspects that schema and fails on (or tries to drop) tables Payload doesn't know.

## License

MIT

---

Built by [Delmare Digital](https://delmaredigital.com)
