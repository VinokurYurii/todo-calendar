# Tasks: Fix Calendar Grid Width (Visual Bug Fixes)

**Input**: Design documents from `/specs/002-fix-calendar-grid-width/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md (N/A), quickstart.md

**Tests**: Included. The project constitution (Principle II, non-negotiable) requires a
regression test for every bug fix, so a test task precedes the implementation task below.

**Organization**: This feature has a single user story (P1), so all implementation tasks
live in one phase. There is no Setup or Foundational phase — no new dependencies,
infrastructure, or shared prerequisites are needed; the existing frontend toolchain
(Vite, Vitest, TypeScript) from feature `001-todo-calendar-app` is reused as-is.

## Path Conventions

Web app layout already in place: `backend/` (Django + DRF, untouched by this feature) and
`frontend/` (React + TypeScript). All tasks below are under `frontend/`.

---

## Phase 1: User Story 1 - Calendar grid fills the screen width (Priority: P1) 🎯 MVP

**Goal**: The month calendar grid uses the full viewport width (with a ~20px margin on
each side) instead of being capped at a narrow, centered `960px` column.

**Independent Test**: Run the app, open the month view in a browser, and resize the
window across mobile-to-ultra-wide widths — the grid should track window width with only
a small (~20px) side gutter at every size, with no overlap/overflow and no behavior change.

### Tests for User Story 1 ⚠️

> Write this test FIRST and confirm it FAILS against the current `App.css` before making
> the implementation change.

- [X] T001 [US1] Add a layout-contract regression test in `frontend/tests/unit/appLayout.test.ts` that reads `frontend/src/App.css` as text, extracts the `.month-view { ... }` rule block, and asserts it no longer contains a narrow fixed `max-width` (e.g. `max-width: 960px`) and does contain a fluid `width: 100%` plus a `20px` side gutter (per `research.md` → "Regression test approach"; jsdom doesn't apply real CSS cascade for imported stylesheets, so the test reads the source rule directly rather than using `getComputedStyle`). Confirmed this test fails on the pre-fix CSS (2 of 3 assertions failed as expected).

### Implementation for User Story 1

- [X] T002 [US1] In `frontend/src/App.css`, changed the `.month-view` rule from `max-width: 960px; margin: 0 auto; padding: 16px;` to `width: 100%; box-sizing: border-box; padding: 16px 20px;` — fluid width with a constant 20px gutter on each side, per the decision in `research.md`. `.calendar-grid`/`.day-cell` rules were not modified.
- [X] T003 [US1] Re-ran `frontend/tests/unit/appLayout.test.ts` — all 3 assertions now pass. The 7 day-of-week columns in `.calendar-grid` already use `table-layout: fixed` + `width: 100%`, so no column-scaling adjustment was needed.
- [X] T004 [US1] Reviewed `.month-header` (flex, `justify-content: center`) and `.day-detail-overlay` (`position: fixed; inset: 0`) — both already scale correctly with the widened `.month-view` parent; no CSS changes were needed.

**Checkpoint**: User Story 1 is fully functional and independently testable — this is the
entire feature (single-story MVP).

---

## Phase 2: Polish & Cross-Cutting Concerns

**Purpose**: Confirm no regressions and close out validation.

- [X] T005 [P] Run the full frontend test suite and linter: `cd frontend && npm test && npm run lint`. All 8 test files / 26 tests pass unchanged; lint is clean. Also ran `npm run build` (`tsc -b && vite build`) to confirm the type-check and production build succeed with the new CSS.
- [ ] T006 Execute the manual browser verification steps in `specs/002-fix-calendar-grid-width/quickstart.md` (resize across mobile/desktop/ultra-wide widths, open day-detail modal, navigate months, add/toggle a task) and confirm all expected outcomes (maps to SC-001, SC-002, SC-003). **Not automatable from this environment — needs a human to eyeball it in a real browser**; the CSS-level and test-suite checks above (T001–T005) are complete, but this step still requires manual confirmation.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (User Story 1)**: No prerequisite phases — can start immediately.
- **Phase 2 (Polish)**: Depends on Phase 1 completion.

### Within User Story 1

- T001 (test) MUST be written and confirmed failing before T002 (implementation).
- T002 before T003 (re-run test to confirm it passes).
- T004 is a quick visual check that can follow T002/T003 in any order relative to them, but logically comes after the CSS change exists.

### Parallel Opportunities

- T001 has no dependencies and can be started immediately.
- T005 and T006 in Phase 2 can run in parallel (different activities: automated suite vs. manual browser check) once Phase 1 is complete.

---

## Parallel Example: Phase 2

```bash
# Once Phase 1 (User Story 1) is complete, run together:
Task: "Run full frontend test suite and linter (npm test && npm run lint)"
Task: "Execute quickstart.md manual browser verification"
```

---

## Implementation Strategy

### MVP (and only) scope

1. Complete Phase 1 (User Story 1: T001–T004) — this alone delivers the entire requested
   fix.
2. Complete Phase 2 (T005–T006) to validate no regressions and close out the feature.

There is no incremental multi-story rollout for this feature — it is a single, small,
independently deployable CSS fix.

## Notes

- [P] = different files/activities, no dependencies.
- [US1] labels all Phase 1 tasks since there is only one user story.
- Commit after T002/T003 (the actual fix + passing regression test) as one logical unit,
  and again after Phase 2 validation.
- No Complexity Tracking entries apply (see `plan.md` — no constitution violations).
