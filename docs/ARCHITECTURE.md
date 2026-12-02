# Architecture

## Implemented in Phase 01

One private npm workspace, `@deone/web`, contains React, Vite, strict TypeScript,
Tailwind and a temporary development screen. Root scripts orchestrate checks.
No business features, storage, service worker, authentication or backend exist.

## Planned dependency boundaries

Applications compose platform adapters and presentation. Shared packages must not
import applications. Dependencies flow from applications to shared packages;
`core`, `validation` and `sync-engine` may depend on `types`, never the reverse.
Avoid circular dependencies and avoid a shared package that re-exports everything.

| Location                 | Future responsibility                                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `apps/web`               | Web UI, browser lifecycle, IndexedDB and notification adapters                                                |
| `apps/mobile`            | React Native/Expo UI, SQLite and native lifecycle adapters                                                    |
| `apps/admin`             | Separate React portal, authorized administrative workflows                                                    |
| `packages/types`         | Platform-neutral domain contracts and adapter interfaces                                                      |
| `packages/core`          | Activity, task, goal and recurrence rules; daily progress; timer calculations; history, analytics and streaks |
| `packages/validation`    | Pure validation rules shared by applications and trusted server code                                          |
| `packages/design-tokens` | Platform-neutral visual values; web/native mappings live in apps                                              |
| `packages/sync-engine`   | Queue processing, conflict policy and retry orchestration through injected adapters                           |
| `supabase`               | Future reviewed migrations and privileged server functions                                                    |

Except for the implemented design-tokens package (Phase 02B), listed shared
packages and future apps remain documentation-only placeholders.
Do not add them to workspaces until there is real source and a valid manifest.

## Feature ownership (planned)

- Activity management: core domain rules for simple tasks, measurable goals and
  recurring activities. Apps own forms, navigation and presentation.
- Daily progress, monthly spreadsheet tracker, history, analytics and streaks:
  core computes values; apps render views. The monthly grid is a projection, not
  an independent source of progress records.
- Persistent timers: core computes elapsed time from timestamps; apps supply
  clocks and persist records through adapters. Fullscreen mode and Deep Focus
  are app presentation/lifecycle concerns, with any session rules in core.
- Authentication: platform adapter for Supabase Auth; shared contracts describe
  user/session state without exposing SDK objects.
- Notifications: shared scheduling intent with browser/native delivery adapters.
- Preferences: portable preference data; storage and OS integration in apps.
- Offline storage: repository and transaction interfaces; IndexedDB on web and
  SQLite on mobile. No browser globals in shared logic.
- Synchronization: shared orchestration with injected local repositories, remote
  transport, clock, network status and retry scheduler.
- Administration: separate application and server authorization, never a client
  flag that grants elevated access.

## Package conventions (planned)

Use names such as `@deone/core` and explicit public `exports` in each package.
Declare consumer dependencies with matching local package versions so npm links
workspaces. Import only public exports, never `../../packages/.../src`.
TypeScript path aliases alone are not package linking. Choose a tested source or
build export strategy when the first shared package is implemented; verify both
Vite and later Metro resolution. Keep contracts plain serializable data, with no
React, DOM, IndexedDB, SQLite, Supabase SDK or native dependencies in core.

Tests should follow behavior: pure unit tests in shared packages, adapter contract
tests for storage and sync, and integration/accessibility/browser tests in apps.
Phase 01 includes only a Node-based render smoke test, not browser automation.

## Implemented in Phase 02B

`@deone/design-tokens` exports portable TypeScript source through its manifest;
web declares an explicit local dependency. Web-specific CSS mapping, themes and
components stay in apps/web. The six-section showcase is lazy-loaded only in
development; production preserves the Phase 01 screen. Mock fixtures are isolated
under showcase/fixtures. No domain, backend or native implementation was added.
See DESIGN_SYSTEM.md for detailed interfaces, test results and native limitations.

## Phase 03 application shell

The web entry point mounts ThemeProvider and Shell. The shell owns navigation,
the current page title, initial focus, Add Activity dialog and mobile More sheet.
Home owns local date selection. Page content has a route-keyed error boundary.
The head bootstrap resolves theme before paint. Theme and sidebar preferences
use local browser storage with an in-memory fallback.

The central route list supplies labels and icons. The web router uses anchor
links, pushState, popstate and React useSyncExternalStore. All routes are static,
so this adds no dependency. Vite development and preview serve the SPA entry
on deep links. Future hosting must rewrite application paths to index.html.

| Paths                                              | Access                                    |
| -------------------------------------------------- | ----------------------------------------- |
| /, /activities, /tracker, /focus                   | Home and primary navigation               |
| /calendar, /goals, /analytics, /settings, /profile | Desktop sidebar, tablet rail, mobile More |
| /focus/timer, /focus/deep                          | Immersive views from Focus                |
| /design-system                                     | Lazy development showcase                 |
| Other paths                                        | Missing-page view with a Home link        |

Simple tasks and recurring activities belong to Activities. Goals have a separate
secondary destination. Below 768px the fixed bottom bar reserves trailing space
and supports safe-area insets. At 768px the shell uses an icon rail, and at
1280px it offers a persistent collapsible sidebar. Theme selection is available
in Settings on every layout. Home uses the device calendar and time of day.
The Add Activity entry explains creation availability. Immersive routes show idle
states. Authentication boundaries await the authentication phase.
