# Vercelli

A Vercel-styled starter built on TanStack Start with Better Auth, file-based routing, and shadcn/ui. Ships with team/project management scaffolding and a clean foundation for building your own app.

## Stack

- [TanStack Start](https://tanstack.com/start/latest) — full-stack React framework (SSR, server functions, file-based routing)
- [TanStack Router](https://tanstack.com/router/latest) — type-safe file-based routing
- [TanStack Query](https://tanstack.com/query/latest) — async state management
- [Better Auth](https://betterauth.dev) — authentication (magic link, invitation-only)
- [shadcn/ui](https://ui.shadcn.com) + [Tailwind CSS v4](https://tailwindcss.com) — components and styling
- [Biome](https://biomejs.dev) — linting and formatting
- [Vitest](https://vitest.dev) — testing
- SQLite via `bun:sqlite`

## Quick Start

```bash
bun install
bun run dev       # http://localhost:3000
```

### Database

Better Auth with bun:sqlite. The database file (`sqlite.db`) is created on first run.

```bash
bun run db:migrate    # run migrations
```

### Build

```bash
bun run build         # production build + typecheck
bun run serve         # preview
```

## Scripts

| Script        | Purpose                    |
| ------------- | -------------------------- |
| `dev`         | Start dev server           |
| `build`       | Build + typecheck          |
| `serve`       | Preview production build   |
| `test`        | Run Vitest                 |
| `lint`        | Lint with Biome            |
| `format`      | Format with Biome          |
| `check`       | Check & fix with Biome     |
| `typecheck`   | TypeScript check only      |
| `db:migrate`  | Run Better Auth migrations |
| `db:generate` | Generate Better Auth types |

## Project Structure

```
src/
  routes/
    __root.tsx              # root layout
    index.tsx               # home / redirect
    login.tsx               # login page
    $teamId.tsx             # team layout (loader + header)
    $teamId/
      index.tsx             # team overview
      projects.tsx          # project grid
      team.tsx              # team members
      $projectId.tsx        # project layout
      $projectId/
        index.tsx           # project todos
        settings.tsx        # project settings
    api/
      auth/                 # Better Auth API routes
  components/
    site-header.tsx         # header with contextual nav
    team-project-switcher.tsx
    login-form.tsx
    ui/                     # shadcn/ui primitives
  lib/
    auth.ts                 # Better Auth server config
    auth-client.ts          # Better Auth client
    data.ts                 # mock data (teams, projects)
  middleware/
    auth.ts                 # auth + redirect middleware
  server/
    data.ts                 # server functions
```

## Auth

Better Auth with magic link authentication. Key files:

- `src/lib/auth.ts` — server config
- `src/lib/auth-client.ts` — client
- `src/routes/login.tsx` — login page
- `src/routes/api/auth/$.ts` — API handler

## Routing

File-based routing via TanStack Router. The `$teamId` layout loads team data and renders a header with contextual navigation — team-level tabs (Overview, Projects, Team) or project-level tabs (Todos, Settings) depending on the active route.

## Styling

Tailwind CSS v4 with the Vite plugin. Design tokens in `src/styles.css`. Components via shadcn/ui.
