# deone design system — Phase 02B

Implemented on 2026-12-02. The approved Phase 02A source is retained locally at
`design-reference/phase-02` and excluded from Git, workspaces, lint and formatting.
The reference is evidence, not an application dependency. It is never executed by
the monorepo. Its original files were not modified.

## Brand and typography

- Write **deone** in lowercase. Do not add slogans or redesign the logo.
- Original PNG files are copied byte-for-byte to `apps/web/public/assets/brand`.
  `BrandAppIcon` preserves the reference crop; `BrandWordmark` preserves aspect
  ratio. Dark mode uses the reference grayscale/invert/screen CSS treatment,
  producing a white wordmark without altering the image file.
- Plus Jakarta Sans Variable is the heading family; Inter Variable is the body
  family. Fontsource packages serve fonts locally, with system fallbacks and swap.
- Type sizes are 12, 13, 15, 16, 20, 24, 32 and 48 logical pixels. Use tabular
  numerals for timers, dates and metrics. Body line height is 1.6.
- Glass surfaces use restrained violet, lavender and pink accents. Translucent
  surfaces have opaque-theme color bases, subtle shadows and 8/14/20px blur.

## Portable tokens and web mapping

`packages/design-tokens/src/index.ts` is the canonical serializable token source.
Import only its public API:

```ts
import { tokens } from '@deone/design-tokens';
const cardRadius = tokens.radii.xl;
```

The package has no React, DOM, storage, backend or native SDK imports. Numeric
dimensions use logical pixels; motion uses milliseconds; opacity is 0–1. Shadows
are structured color/opacity/offset/blur/spread values. Native applications must
provide their own font, shadow, blur and responsive mappings. Metro/Expo runtime
compatibility has not been tested; native development remains a later phase.

| Category | Values / purpose                                                                 |
| -------- | -------------------------------------------------------------------------------- |
| Brand    | Violet `#7C3AED`, hover `#6D28D9`, lavender `#C4B5FD`, pink `#F5B8E4`            |
| Light    | Canvas `#F8F6FF`, text `#251B38`, supporting `#5B4E75`, muted `#6F6189`          |
| Dark     | Canvas `#14101F`, text `#F5F2FC`, supporting `#C5BCD9`, muted `#B2A6C9`          |
| Semantic | Per-theme success, warning, error and information colors                         |
| Spacing  | 0, 4, 8, 12, 16, 20, 24, 32, 48                                                  |
| Radii    | 8, 12, 16, 20, 24 and pill radius 9999                                           |
| Glass    | Subtle: .62/.64; surface: .72/.66; elevated: .86/.80, light/dark                 |
| Motion   | 150, 220, 300ms; easing .16, 1, .3, 1                                            |
| States   | 48px target; 2px focus outline and offset; .48 disabled opacity; .98 press scale |

The dark primary action remains `#7C3AED` to meet 4.5:1 for white labels; the
reference's lighter dark-mode action fill was insufficient. Muted text and light
semantic colors are also adjusted for contrast. Decorative gradients are not
used as the sole information carrier.

`apps/web/src/theme/css-tokens.ts` maps portable values into CSS and Tailwind
breakpoints. `npm run tokens:generate --workspace @deone/web` writes `tokens.css`;
predev/prebuild run it automatically. Do not edit the generated file. The
showcase foundation tables and JSON/CSS exports derive from the same package.
`reference.css` retains reviewed web effects; `accessibility.css` contains the
tested responsive and accessibility adaptations.

## Component contracts

Web-only components live in `apps/web/src/components/ui`.

| Component                                     | Interface / behavior                                                                                           |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `BrandAppIcon`, `BrandWordmark`               | Original local image assets; numeric size/height                                                               |
| `GlassCard`                                   | Surface/elevated/subtle variant, padding, ordinary div attributes                                              |
| `DeoneButton`                                 | Primary/secondary/outline/ghost/icon, size, icons, native button props; defaults to `type="button"`            |
| `DeoneInput`                                  | Label, helper/error text and native input props; unique ID and described-by association                        |
| `DeoneSearchInput`                            | Controlled value/onChange, labelled search and clear action                                                    |
| `DeoneSelect`                                 | Controlled native select; label, options, value/onChange, disabled                                             |
| `DeoneCheckbox`, `DeoneSwitch`                | Controlled checked/onChange, label, disabled; visible keyboard focus                                           |
| `SegmentedControl`                            | Typed options, controlled selection, pressed state                                                             |
| `ActivityCard`, `SimpleTaskCard`              | Presentation props and completion callback; unavailable actions disabled                                       |
| `MeasurableGoalCard`, `RecurringActivityCard` | Value/target/step and callbacks, or weekly completion props                                                    |
| `CircularProgress`, `LinearProgress`          | Clamped 0–100 value, accessible name/value; unique SVG gradient IDs                                            |
| `TimerWidget`, timer overlays                 | Static mock time, local visual pause/reset/preset/ambient controls; no ticking engine                          |
| `WeeklyDateStrip`, `CalendarWidget`           | Demo date selection; calendar month range uses explicit fixtures                                               |
| `MonthlyTrackerGrid`                          | 31-day mock spreadsheet, row/column headers, state labels, keyboard-scrollable region                          |
| `DeoneModal`                                  | Controlled open/onClose, title, content/footer; native modal dialog with focus restoration and Tab containment |
| `ToastViewport`, `ToastCard`                  | Tone/title/description, dismissal; stable live region                                                          |
| Empty/loading/error                           | Explicit visible states; optional action/retry callback, busy/status semantics                                 |
| Analytics/profile                             | Visual cards and fixture-driven charts/profile controls; no analytics pipeline or account                      |
| Navigation                                    | Showcase bottom navigation, tablet rail and collapsible desktop sidebar; active labels and skip link           |

Example controlled use:

```tsx
const [checked, setChecked] = useState(false);
<DeoneCheckbox checked={checked} onChange={setChecked} label="Morning walk" />;
```

Treat demonstration widgets as visual specimens. Mock dates, tasks, timer presets
and chart values live under `showcase/fixtures`; no shared business rules are
implemented. A later production feature must supply real state and adapters.
The sample Home deliberately uses a fixed December 2026 fixture, not today's
live activity history. Add Activity currently demonstrates a notification, not
creation or persistence. Only the theme preference persists.

## Theme architecture

`public/theme-init.js` executes in the document head before rendering to select
the saved preference or OS theme. The default preference is System. The React
provider subscribes to OS changes and cross-tab storage events, while explicit
Light/Dark overrides OS changes. Invalid values fall back to System. Storage
denial does not crash the UI; that session keeps the preference in memory.

The browser adapter owns `localStorage`, `matchMedia` and document classes. The
portable token package has no theme persistence code. CSS supports reduced
motion and keyboard focus. A native app must implement its own platform adapter.

## Responsive and accessibility requirements

- Below 768px: compact single-column layout and fixed bottom navigation with
  safe-area padding and trailing content clearance. Weekly dates wrap when seven
  48px targets cannot fit.
- 768–1279px: 80px navigation rail. At 1280px and above: collapsible 256px sidebar.
- At calendar content widths below 364px, use the labelled full-width native date
  selector. Wider cards show the seven-column grid with 48px day controls. This
  resolves the Phase 02A narrow-calendar target limitation without page scrolling.
- Only the tracker, token code and responsive demonstration regions may scroll
  horizontally. Keep those regions keyboard reachable. Do not hide page overflow
  to mask layout defects.
- Use text/state labels with color, unique accessible names, native controls,
  visible focus, Escape dismissal, background inertness and focus restoration.
- Meet 4.5:1 for ordinary text. Token tests verify text/semantic colors against
  both opaque surface and canvas bases, plus white primary-action labels. Browser
  axe checks cover rendered combinations it can evaluate; they do not prove all
  possible translucent/image combinations accessible.

## Development-only showcase and verification

Run `npm run dev`, then open http://127.0.0.1:5173/design-system. The six sections are Brand &
Overview, Foundations, Components, Responsive, Sample Home, and Tokens & Export.
`import.meta.env.DEV` gates the lazy showcase import. Production opens the Phase 03 Home workspace; showcase JavaScript and fixtures are absent from the
production bundle. Shared styles/assets remain available for future web features.

```sh
npm run verify
npm exec playwright install chromium
npm run test:browser
```

Browser tests start the local server if needed. To use an installed Chrome in
PowerShell, set `$env:PLAYWRIGHT_CHANNEL='chrome'` before running browser tests.
Browser output is ignored in Git. Tests cover all seven requested viewport widths
in both themes, interactions, focus, themes, image loading, motion preferences,
storage denial and accessibility scans. See DEVELOPMENT_STATUS.md for actual
results and limitations. Physical devices, Safari, Firefox, screen readers and
native safe-area behavior require future validation; browser emulation is not a
claim of testing those platforms.

## Dependency and security review

Retained the Phase 01 React/Vite/Tailwind/TypeScript versions and strict settings.
Added Lucide 0.546.0 for the approved icons, Fontsource variable Inter and Plus
Jakarta Sans 5.3.0 for local typography, and development-only Playwright 1.65.2 /
axe Playwright 4.14.1 for browser verification. The token workspace is local.
No GenAI, Gemini, Express, dotenv, Motion, backend, paid service or deployment was
introduced. Reference environment values were placeholders and were not copied.
No external font, image or API requests are needed by the integrated showcase.
