# aryan's archive

My personal site, styled as a 2009 social network profile. Live at
[aryqn.vercel.app](https://aryqn.vercel.app).

Bun workspaces + Turborepo. One package, `packages/web`: a Vite + React
frontend and a Hono API (guestbook, feeds, the owner-only `/studio`), with
Drizzle on Turso/LibSQL. Deployed on Vercel (`vercel.json`).

## Commands

| Command | Purpose |
| --- | --- |
| `bun run dev` | Start the dev server |
| `bun run build:web` | Build the site |
| `bun run lint` | oxlint |
| `bun run typecheck` | Typecheck |
| `bun run db:generate` / `db:migrate` / `db:push` | Database workflows |

## Layout

```
packages/web/
  index.html                 HTML entry
  vite.config.ts             Vite config, loads the root .env
  public/                    Favicons, images, fonts
  src/
    api/                     Hono + oRPC routes, Drizzle schema
    web/
      app.tsx                Routes
      pages/                 profile, work, notes & likes, network, 404, studio
      components/            Shell, masthead, sidebar, wall, sections
      config/content.ts      All site copy (studio edits merge on top)
      styles.css             Tailwind v4 theme
design.md                    The design system
```

## Environment

Secrets live in `.env` at the repo root (gitignored) and are loaded by
Vite's `loadEnv`. API code reads `process.env.X`; browser code only sees
`VITE_`-prefixed vars.
