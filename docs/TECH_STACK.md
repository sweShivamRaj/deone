# Technology stack

## Implemented

- Private npm-workspaces monorepo; `apps/web` is the only active workspace.
- React and React DOM for the temporary development screen.
- Vite with its React plugin and strict TypeScript for development and builds.
- Tailwind CSS through `@tailwindcss/vite` and a CSS `@import 'tailwindcss'`.
- ESLint flat configuration with TypeScript, React Hooks and React Refresh rules.
- Prettier for source/document formatting.
- Vitest in Node with React DOM server rendering for the foundation smoke test.
  No DOM simulator or browser automation dependency is needed for this screen.
- Git for local version history. No remote or deployment is configured.

Exact direct dependency versions are pinned in the root/web manifests; the root
lockfile records the resolved dependency graph for `npm ci`.

| Direct dependency               | Installed version |
| ------------------------------- | ----------------- |
| react / react-dom               | 19.3.1 / 19.3.1   |
| vite / @vitejs/plugin-react     | 8.4.0 / 6.3.0     |
| tailwindcss / @tailwindcss/vite | 4.3.5 / 4.3.5     |
| typescript / typescript-eslint  | 6.0.3 / 8.74.0    |
| eslint / @eslint/js             | 10.16.0 / 10.0.1  |
| eslint-plugin-react-hooks       | 7.1.1             |
| eslint-plugin-react-refresh     | 0.5.8             |
| globals                         | 17.15.0           |
| prettier                        | 3.10.1            |
| vitest                          | 5.1.2             |
| @types/node                     | 26.6.11           |
| @types/react / @types/react-dom | 19.3.3 / 19.3.0   |

## Runtime compatibility

The inspected environment has Node.js **26.14.0**, npm **11.21.3** and Git
**2.55.0.windows.5**. Vite 8.4.0 and React plugin 6.3.0 advertise Node
`^20.19.0 || >=22.12.0`; Vitest 5.1.2 advertises
`^22.12.0 || ^24.0.0 || >=26.0.0`. The project engine range is intentionally
restricted to compatible modern Node release ranges. The installed Node version
satisfies those requirements. No system installation or execution policy changes
are needed. Use `npm.cmd` on PowerShell when the npm script wrapper is blocked.

Dependency installation, type checking, lint, tests and build passed on the
inspected runtime. The final npm audit reported zero vulnerabilities on
2026-12-01. Review future findings rather than applying `npm audit fix --force`.
An initially selected ESLint 9 release emitted an unsupported-version warning;
it was replaced with compatible ESLint 10 before final validation.

TypeScript is selected from the 6.0 release line because the inspected
`typescript-eslint` peer range is `>=4.8.4 <6.1.0`; the registry's newer TypeScript
7 release is outside that range. Avoid upgrading a compiler beyond lint-tool
support merely to use the latest major.

## Planned only

| Technology                   | Intended role                                 |
| ---------------------------- | --------------------------------------------- |
| React Native and Expo        | Future native mobile application              |
| React and TypeScript         | Future separate admin portal                  |
| Supabase Auth and PostgreSQL | Authentication and cloud persistence with RLS |
| IndexedDB                    | Web local persistence adapter                 |
| SQLite                       | Mobile local persistence adapter              |
| Cloudflare Pages             | Future static web hosting, not provisioned    |

No Supabase client, database driver, mobile tooling, router, state library or paid
service is installed. Add dependencies only when an approved feature needs them.

## References checked for setup

- [Vite guide and runtime requirements](https://vite.dev/guide/)
- [Tailwind Vite integration](https://tailwindcss.com/docs/installation/using-vite)
- npm registry metadata (`npm view ... engines peerDependencies`) is the source
  for exact selected package compatibility; manifests and lockfile record what
  was actually installed.

## Phase 02B additions (2026-12-02)

- Active local workspace: `@deone/design-tokens` 0.1.0, public TypeScript source export.
- Web: `lucide-react` 0.546.0; `@fontsource-variable/inter` and `@fontsource-variable/plus-jakarta-sans` 5.3.0.
- Development: `@playwright/test` 1.65.2 and `@axe-core/playwright` 4.14.1.
- Existing strict TypeScript and React/Vite/Tailwind versions retained. No backend dependencies added.
- `npm ls --depth=0` reports a valid tree; audit reports zero vulnerabilities.
- Browser checks use installed Chrome; other engines and physical devices are unverified.
