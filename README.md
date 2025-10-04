# Darohar Digital — Indians Tales

> A community-driven digital heritage site and marketplace showcasing India's cities, heritage, festivals, and cultural assets.

This repository powers the Darohar Digital (a.k.a. "Indians Tales") front-end and site content. It is a Vite + React + TypeScript project with Supabase integrations and content organized under `public/` and `docs/`.

## Key features

- Browse curated heritage sites, cities, festivals, and galleries
- Volunteer dashboard and tools for content contributors
- Marketplace and cart/checkout flows
- Supabase-backed authentication and data storage (supabase folder + scripts)
- Progressive, mobile-friendly UI built with Tailwind CSS and Vite

## Tech stack

- Frontend: React + TypeScript
- Bundler/dev server: Vite
- Styling: Tailwind CSS
- Backend-as-a-Service: Supabase (for auth, database, storage)
- Package managers: npm / pnpm / Bun (project contains `package.json` and `bun.lockb`)

## Quick start (Windows PowerShell)

1. Clone the repository and open the project folder.

2. Install dependencies (pick one):

PowerShell - npm

```powershell
npm install
```

PowerShell - pnpm

```powershell
pnpm install
```

PowerShell - bun

```powershell
bun install
```

3. Start the dev server (typical scripts):

```powershell
npm run dev
# or
pnpm dev
# or
bun dev
```

Note: Exact script names live in `package.json`. If a script name differs, use the commands listed in that file (for example `dev`, `start`, `preview`, etc.).

## Environment & Supabase

This project expects a Supabase backend for auth and some data. Look inside the `supabase/` folder for migration SQL and `config.toml` examples. Common environment variables you may need:

- SUPABASE_URL
- SUPABASE_ANON_KEY
- VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY (if prefixed for Vite)

Create a `.env` or `.env.local` in the project root (do not commit secrets) and add the required keys.

Example `.env` (do not commit):

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=public-anon-key
```

To populate a local Supabase instance or production DB, check `supabase/migrations/` and the SQL sample files in `scripts/supabase/`.

## Project structure (important folders)

- `src/` — application source code (components, pages, contexts, hooks)
- `public/` — static assets (images, logos, icons)
- `docs/` — guides, design and content docs (see `docs/guides`)
- `supabase/` — Supabase project config and migrations
- `scripts/supabase/` — helpful SQL and sample data scripts
- `components/` — reusable UI components (inside `src/components`)

Browse `src/pages` to see available routes and page components (Index, About, Gallery, Heritage, Marketplace, Volunteer Dashboard, etc.).

## Development notes

- Follow TypeScript and linting rules defined in `tsconfig.*` and `eslint.config.js`.
- Tailwind configuration is at `tailwind.config.ts`.
- Vite config is at `vite.config.ts`.
- Run any project-specific tests or utilities found under `scripts/testing/`.

## Building and previewing

Build for production:

```powershell
npm run build
# or
pnpm build
# or
bun build
```

Preview locally (after build):

```powershell
npm run preview
# or
pnpm preview
# or
bun preview
```

## Contributing

We welcome contributions. Suggested flow:

1. Fork the repository or create a branch off `main`.
2. Install dependencies and run the dev server.
3. Add or fix features, run linters and type checks.
4. Open a pull request with a clear description and linked issue (if any).

Please include screenshots or short recordings for UI changes. If your change requires backend updates (database schema, new Supabase policies), include migration SQL and a short migration plan.

## Notes & TODOs

- Add a LICENSE file (project currently does not include a license file in the repository root).
- Document exact `package.json` scripts and CI steps if you add CI.
- If you use Bun for development, consider adding a `bun.lockb`-specific CI path.

## Where to find more docs

- In-repo documentation: `docs/` and `docs/guides/` contain content briefs and contribution guidelines.
- Supabase setup: `docs/setup/` and `supabase/` have details and SQL.

---

If you'd like, I can:

- Add a LICENSE file (MIT/Apache) and commit it.
- Add a small CONTRIBUTING.md with PR checklist.
- Extract the actual script names from `package.json` and update the README commands to match the repo exactly.

Tell me which of those you'd like me to do next.
