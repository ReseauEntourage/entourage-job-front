# Review instructions

General conventions live in `CLAUDE.md`; this file only calibrates reviews.
Reviews are advisory: never approve or block a pull request.

## What Important means here

Reserve Important for findings that would break behavior, leak data or break
an API contract: incorrect logic, personal data or tokens exposed in logs,
URLs or client-side storage, an API call whose route, parameters or response typing look inconsistent with
the types in `src/api/types.ts` (this review only sees the front), and a
`queryFn` that can throw. Style, naming and
refactoring suggestions are Nit at most.

## Cap the nits

Report at most five Nits per review.

## Do not report

- Anything CI already enforces: lint, formatting, type errors, failing tests
- Lock files, reference documents and generated output: `pnpm-lock.yaml`,
  `LIBRARIES.md`, `OVERVIEW.md`, `MOCKUP.md`, `cypress/pr-screenshots/output/`,
  `*.tsbuildinfo`
- French UI strings and user-facing copy: they are intentional

## Always check

- No raw HTML elements in business code: use the components of
  `src/components/ui/`
- A new component that can be generic and reusable (no domain logic) is created
  as a primitive in `src/components/ui/`, not as a business component in
  `src/components/`; a variant of an existing primitive is a prop on it, not a
  fork. Report it as a Nit
- Styled-components live in a sibling `ComponentName.styles.ts`, never inline
  in a `.tsx`; no hard-coded hex values (use `src/constants/styles`)
- A single `createApi` instance (`src/store/api/api.slice.ts`); domains use
  `injectEndpoints`
- `queryFn` returns `{ data }` or `{ error }` and never throws
- Comments and JSDoc are written in English
