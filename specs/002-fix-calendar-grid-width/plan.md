# Implementation Plan: Fix Calendar Grid Width (Visual Bug Fixes)

**Branch**: `002-fix-calendar-grid-width` | **Date**: 2026-07-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/002-fix-calendar-grid-width/spec.md`

## Summary

The month calendar view (`frontend/src/pages/MonthView.tsx`, wrapped in `.month-view`) is
currently capped at `max-width: 960px` and centered (`App.css:1-5`), leaving large empty
margins on wide screens. The fix replaces the fixed max-width with a fluid width that
fills the viewport, keeping only a small (~20px) gutter on each side, while preserving the
existing `table-layout: fixed` column-sizing behavior of `.calendar-grid` so the 7 day
columns keep scaling evenly. This is a CSS/layout-only change; no component structure,
props, or data flow changes.

## Technical Context

**Language/Version**: TypeScript 6 / React 19 (frontend), plain CSS (no CSS framework)

**Primary Dependencies**: Vite, Vitest + Testing Library + jsdom (existing frontend
toolchain) — no new dependencies required

**Storage**: N/A (no data/model changes)

**Testing**: Vitest (jsdom) for component-level assertions; jsdom does not run a real
layout/paint engine, so exact pixel-width regression checks are not possible in it — see
Constitution Check below for how this is handled

**Target Platform**: Web browser, responsive from mobile (~320px) to large desktop
(~2560px) viewport widths

**Project Type**: Web application (frontend + backend); this feature only touches the
`frontend/` package

**Performance Goals**: N/A — pure CSS change, no measurable perf impact expected

**Constraints**: Must not alter existing calendar behavior (navigation, task CRUD, day
detail modal) or component markup/props; day-of-week columns must remain evenly sized;
layout must not introduce horizontal scrolling or overflow at any supported viewport width

**Scale/Scope**: Single CSS file (`frontend/src/App.css`), scoped to the `.month-view`
container rule (and, if needed, minor adjustments to `.calendar-grid`/`.day-cell` sizing)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Code Quality**: Fix is a small, targeted CSS rule change with no new abstraction —
  PASS.
- **II. Testing Standards (NON-NEGOTIABLE)**: A regression test must reproduce the bug
  before the fix. jsdom (the project's test environment) does not compute real CSS layout
  or pixel widths, so a literal "grid is N px wide" assertion isn't meaningful there. The
  regression test instead asserts the fix at the level the tooling can actually verify:
  the `.month-view` container's stylesheet no longer constrains width via a narrow fixed
  `max-width`, via a rendered-DOM/class-contract check in a component test, plus the
  `quickstart.md` manual browser verification steps for the actual visual/pixel outcome.
  This is documented here rather than treated as a silent gap — PASS with documented
  approach (no Complexity Tracking entry needed; this is a tooling constraint, not a
  principle violation).
- **III. User Experience Consistency**: No user-facing command/flag/output surface is
  touched (this is a web UI, not a CLI); the visual change is additive polish, not a
  breaking change — PASS.
- **IV. Performance Requirements**: CSS-only change, no hot-path/data-loading impact —
  PASS.

No violations. Complexity Tracking table is not needed.

## Project Structure

### Documentation (this feature)

```text
specs/002-fix-calendar-grid-width/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md         # Phase 1 output (N/A — no data entities; documents that explicitly)
├── quickstart.md        # Phase 1 output
└── tasks.md             # Phase 2 output (/speckit-tasks — not created here)
```

### Source Code (repository root)

```text
backend/                      # Django + DRF backend (untouched by this feature)
├── ...

frontend/
├── src/
│   ├── App.css              # PRIMARY EDIT: .month-view width/margin rule
│   ├── pages/
│   │   └── MonthView.tsx    # Renders the `.month-view` wrapper (no change expected)
│   └── components/
│       ├── CalendarGrid.tsx # Renders `.calendar-grid` table (no change expected)
│       └── WeekRow.tsx
└── tests/
    ├── unit/
    │   └── calendarGrid.test.ts   # Existing; may gain a layout-contract assertion
    └── integration/
        └── monthNavigation.test.tsx
```

**Structure Decision**: Existing web application layout (`backend/` + `frontend/`) is
unchanged. This feature is scoped entirely to `frontend/src/App.css`, with a possible
companion test added under `frontend/tests/unit/` or a new `frontend/tests/unit/appLayout.test.tsx`.

## Complexity Tracking

Not applicable — no Constitution Check violations.
