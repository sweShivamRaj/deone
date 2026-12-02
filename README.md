# deone

deone is a daily activity tracking and productivity platform.

## Development strategy

- Build the website first with React, Vite, TypeScript and Tailwind CSS.
- Prioritize mobile-first responsive design and user experience.
- Build a native mobile application later with React Native and Expo.
- Plan backend services around Supabase and PostgreSQL.
- Consider IndexedDB and SQLite for future offline support.
- Use Git and GitHub for version control and npm for package management.
- Keep development free or minimal cost where practical.

See [DEVELOPMENT_STATUS.md](DEVELOPMENT_STATUS.md) for phase progress and [AGENTS.md](AGENTS.md) for development rules.

## Phase 01 foundation

Development now opens the Phase 02B design-system showcase. Production retains
the Phase 01 temporary foundation screen. Activity
features, offline persistence, authentication, synchronization, mobile and admin
are planned, not functional. There is no live backend or deployment.

### Install and run

Run from the repository root with Node.js matching `package.json` engines and npm
10 or later. Verified local versions and dependencies are in
[TECH_STACK.md](docs/TECH_STACK.md). No system Node/npm upgrade is required.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5173. Stop the server with Ctrl+C. On Windows PowerShell,
use `npm.cmd` in place of `npm` if execution policy blocks `npm.ps1`; changing
the machine's execution policy is unnecessary.

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run format:check
npm run verify
npm run preview
```

`verify` runs all checks. Build output is `apps/web/dist`; preview serves that
production output at http://127.0.0.1:4173. `npm run format` applies formatting.
Use `npm run test:watch --workspace @deone/web` for test development.
Both servers bind to loopback and fail if their configured port is occupied.

### Environment and workspaces

No environment file is needed. `.env.example` documents future public settings.
If later required, copy it to `apps/web/.env.local`, where Vite reads web settings.
Every `VITE_` variable is public build-time data; never use it for service-role
keys or secrets. Root environment files are not loaded by the web app. Restart
Vite after changing configuration. Runtime validation and Supabase initialization
are deferred until the backend phase.

`apps/web` and `packages/design-tokens` are active npm workspaces. Other future
directories remain README placeholders. Shared packages use `@deone/*` public
exports and explicit dependencies.

### Planning documents

- [Architecture and module boundaries](docs/ARCHITECTURE.md)
- [Technology stack and compatibility](docs/TECH_STACK.md)
- [Proposed database and security](docs/DATABASE_PLAN.md)
- [Proposed offline and synchronization strategy](docs/SYNC_STRATEGY.md)
- [Approval-gated roadmap](docs/DEVELOPMENT_ROADMAP.md)

Phase 02B is the approved current scope. Phase 03, remotes, pushes, Supabase and
deployment require separate approval.

### Phase 02B design system

See [DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) for tokens, brand assets, components,
theme architecture and usage. The showcase at http://127.0.0.1:5173 exists only
in development. All activity data and timers are mock visual interactions; only
theme preference persists. Production preview intentionally shows the preserved
foundation screen.

Run `npm run test:browser` in addition to `npm run verify`. Install the free test
browser once with `npm exec playwright install chromium`; alternatively use the
installed Chrome with `$env:PLAYWRIGHT_CHANNEL='chrome'` in PowerShell. Tests
start the development server when necessary. The approved reference snapshot
remains local, ignored and untouched.
