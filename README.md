# ABC Marine Spare Part

B2B marine spare-parts catalog & RFQ web app. Single-route SPA built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4, shadcn/ui, Prisma (SQLite), and Zustand.

## Quick start

```bash
git clone https://github.com/rezagdrzi/Kmarine.git abc-marine
cd abc-marine
bun install            # install deps
bunx prisma generate   # generate Prisma client
bun run db:push        # create the SQLite schema
bun run seed           # populate catalog data (brands, categories, products, articles, services, testimonials, settings)
bun run dev            # http://localhost:3000
```

The database is created **from code** — no binary DB file is stored in git. `scripts/seed.ts` rebuilds the full catalog deterministically.

## Binary assets note

Two kinds of binary assets are intentionally not stored in git (the upload channel used for this repo can only store text):

1. **`db/custom.db`** — not needed; recreated by `bun run db:push && bun run seed`.
2. **`public/images/**` (29 JPG photos)** — not in git. To restore: copy the original JPGs from the project zip into `public/images/{brand,categories,products,uploaded}/`, or (in the original AI dev sandbox) run `bun run gen:images` to regenerate them.

Everything else — all source code, configs, Prisma schema and seed data — is committed as plain text.

## Scripts

| Script | Purpose |
|---|---|
| `bun run dev` | Start dev server on port 3000 (logs to `dev.log`) |
| `bun run build` | Production build (standalone output) |
| `bun run lint` | ESLint |
| `bun run seed` | Seed the SQLite DB with the full catalog |
| `bun run gen:images` | Regenerate product/category images (AI; sandbox only) |
| `bun run db:push` | Push Prisma schema to the SQLite DB |
| `bun run db:generate` | Generate Prisma client |

## Tech stack

- **Framework:** Next.js 16 (App Router) + TypeScript 5
- **Styling:** Tailwind CSS 4 + shadcn/ui (New York) + Lucide icons
- **DB:** Prisma ORM with SQLite
- **State:** Zustand (client) + TanStack Query (server)
- **Auth:** NextAuth.js v4 (available)
- **AI SDK:** z-ai-web-dev-sdk (server-side only)

## Project structure

```
src/
  app/            # routes: page.tsx (single SPA route), api/* (REST), layout, robots, sitemap
    api/          # /api/products, /api/brands, /api/catalog, /api/inquiries, /api/articles, /api/settings
  components/
    site/         # business components (catalog, product-detail, rfq-modal, header, footer, ...)
    ui/           # shadcn/ui primitives (standard registry components)
    theme-provider.tsx
  hooks/          # use-mobile, use-toast
  lib/            # api.ts (client fetcher), db.ts (Prisma client), types.ts, utils.ts
  store/          # site.ts (Zustand store: 10 views)
prisma/           # schema.prisma
scripts/          # seed.ts, gen-images.ts
public/           # logo.svg + images/{brand,categories,products,uploaded}
examples/         # websocket demo (frontend.tsx, server.ts)
```

## Architecture

- **Single-route SPA:** `src/app/page.tsx` renders `<Home/>`, which switches between 10 views via the Zustand store (`src/store/site.ts`): home, catalog, product-detail, compare, my-requests, about, services, contact, insights, article.
- **API:** REST routes under `src/app/api/*` read/write Prisma. The client uses `src/lib/api.ts`.
- **Prisma:** schema at `prisma/schema.prisma`; client at `src/lib/db.ts` with a global singleton in dev. `.env` sets `DATABASE_URL=file:../db/custom.db` (relative to the schema file, resolves to `db/custom.db` at project root).

## Conventions for continuing agents

- All UI uses existing shadcn/ui components in `src/components/ui/` — do not rebuild from scratch. If a primitive is missing, add it with `bunx shadcn@latest add <name>` (components.json is preconfigured; style: new-york).
- Use `'use client'` / `'use server'` directives appropriately.
- Backend AI calls must use `z-ai-web-dev-sdk` server-side; never import it into client components.
- Dev server must run on port 3000.
- The only user-visible route is `/` (`src/app/page.tsx`).
- Sticky footer: root wrapper `min-h-screen flex flex-col`, footer `mt-auto`.
- Prisma/SQLite stores arrays as JSON strings; parse with the `safeParse` helpers seen in the API routes.
