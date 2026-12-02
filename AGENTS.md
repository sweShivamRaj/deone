# deone Development Rules

- Implement only the currently requested phase.
- Preserve previously completed and working functionality.
- Maintain modular, scalable and reusable code.
- Prepare the architecture for future native mobile development.
- Never expose secrets or private API keys.
- Do not introduce paid services without explicit approval.
- Do not install unnecessary dependencies.
- Never delete or overwrite existing project files without justification and approval.
- Test and verify every completed phase.
- Update `DEVELOPMENT_STATUS.md` after each phase.
- Clearly report errors, limitations and incomplete work.
- Do not create UI, mobile application code, database schema or backend unless the active phase requests it.

## Architecture rules added in Phase 01

- Keep shared domain logic independent of React, browser APIs, native APIs and backend SDKs.
- Put platform storage, authentication, clock and notification adapters in applications; inject their contracts into shared logic.
- Use `@deone/*` package public exports and declared dependencies; never import another package's internal source by relative path.
- Register only implemented packages with valid manifests as npm workspaces; future directories remain documented placeholders.
- Keep TypeScript strict and preserve the root validation scripts and lockfile.
- Treat all `VITE_` configuration as public; privileged administration must be authorized on the server.
- Clearly distinguish implemented functionality from proposals in documentation.
- Complete type checking, lint, relevant tests and production build for each implemented phase; document limitations honestly.

## Design system rules added in Phase 02B

- Keep canonical visual values in `@deone/design-tokens`; platform mappings belong in apps.
- Regenerate `apps/web/src/tokens.css` through `tokens:generate`; do not edit it manually.
- Preserve original brand assets and the approved white dark-mode wordmark treatment.
- Keep showcase navigation and mock fixtures development-only; do not promote them into production features.
- Run `npm run test:browser` for design-system changes alongside root validation.
- Preserve native controls, unique IDs, modal focus management and reduced-motion support.
- Keep the approved local design-reference snapshot separate and ignored.
