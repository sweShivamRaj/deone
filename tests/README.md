# tests

Cross-workspace integration and adapter contract tests belong here in future phases. The current web render smoke test lives at apps/web/src/App.test.tsx and runs through npm test. It does not exercise browser interactions.

## Phase 02B

`browser/design-system.spec.ts` contains Playwright/axe regression tests. Run
`npm run test:browser`; the config starts Vite if needed. Use
`PLAYWRIGHT_CHANNEL=chrome` for installed Chrome or install bundled Chromium.
Component contract tests live next to web UI; portable token contrast and
serialization tests live in packages/design-tokens. Browser output is ignored.
