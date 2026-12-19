# Testing

## What is verified today

* `npx next typegen` + `tsc --noEmit` — the whole codebase is typed end to end, including AI
  schema inference.
* `npm run build` — production build.
* Runtime smoke path exercised during development: create client → create project → import real
  media → analyse → generate story → approve → generate scenes → build experience → preview →
  QA → publish → reopen the project and see the media again.
* Zod schemas are the executable contract for every AI result and every API mutation; invalid data
  is rejected before it can reach the database.

## Not implemented yet (Phase 9)

* Playwright end-to-end suite (studio workflow + generated experience).
* Headless runtime QA: console errors, failed requests, layout overflow, real performance timing.
  The QA report lists these as `skipped` rather than pretending they ran.
* Unit test runner. Deterministic modules (`analyzers.ts`, `lifecycle.ts`, `directors.ts`) are pure
  and were written to be trivially unit-testable.

## Scale testing plan

10 → 50 → 500 → 1,000 → 3,000+ assets. Architecture already in place for scale: paginated media
API, capped grid queries, per-scene asset activation, adaptive derivatives, incremental analysis,
batched uploads, and per-scene texture budgets enforced by QA.
