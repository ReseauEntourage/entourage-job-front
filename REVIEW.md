# Review instructions

General conventions live in `CLAUDE.md`; this file only calibrates reviews.
Reviews are advisory: never approve or block a pull request.

## What Important means here

Reserve Important for findings that would break behavior, leak data or break
an API contract: incorrect logic, personal data or tokens exposed in logs,
URLs or client-side storage, an API call that no longer matches the back
(`entourage-job-back`), and a `queryFn` that can throw. Style, naming and
refactoring suggestions are Nit at most.

## Cap the nits

Report at most five Nits per review.

## Do not report

- Anything CI already enforces: lint, formatting, type errors, failing tests
- Generated or lock files: `pnpm-lock.yaml`, `LIBRARIES.md`, `OVERVIEW.md`,
  `MOCKUP.md`, `cypress/pr-screenshots/output/`, `*.tsbuildinfo`
- French UI strings and user-facing copy: they are intentional

## Always check

- No raw HTML elements in business code: use the components of
  `src/components/ui/`
- No `uk-*` class and no `uikit` import
- Styled-components live in a sibling `ComponentName.styles.ts`, never inline
  in a `.tsx`; no hard-coded hex values (use `src/constants/styles`)
- A single `createApi` instance (`src/store/api/api.slice.ts`); domains use
  `injectEndpoints`
- `queryFn` returns `{ data }` or `{ error }` and never throws
- Comments and JSDoc are written in English
