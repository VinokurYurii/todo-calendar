# Phase 0 Research: Fix Calendar Grid Width

No open `NEEDS CLARIFICATION` items remain from the Technical Context — the project's
stack, tooling, and conventions are already established by the existing codebase
(`001-todo-calendar-app`). This document records the layout-approach decisions for the fix.

## Decision: Replace fixed `max-width` with fluid width + fixed side gutter

**Decision**: Change `.month-view` (`frontend/src/App.css:1-5`) from
`max-width: 960px; margin: 0 auto;` to a fluid width that fills the viewport, with a fixed
~20px gutter on each side (e.g. `width: 100%; box-sizing: border-box; padding-inline: 20px;`
in place of/alongside the existing `padding: 16px`), removing the `max-width` cap entirely
(or raising it only enough to guard against absurd ultra-wide stretching if needed later —
not required by the current spec).

**Rationale**: The spec (FR-001, FR-002) requires the grid to use the available viewport
width while keeping a ~20px side margin on all screen sizes. `max-width: 960px; margin: 0
auto` is exactly what caps the grid to a narrow centered column today. Switching the
container to fluid width with side padding is the minimal change that satisfies the
requirement without touching the table's own sizing logic.

**Alternatives considered**:
- *CSS Grid/Flexbox rewrite of the whole page layout* — rejected as unnecessary scope
  expansion; the existing `<table className="calendar-grid">` with `table-layout: fixed`
  already scales its 7 columns proportionally once its container is fluid, so no table
  markup change is needed.
- *`max-width: none` with `margin: 0 20px`* — functionally similar to the chosen approach,
  but `margin: 0 20px` doesn't scale symmetrically inside a viewport as cleanly as
  `width: 100%` + `box-sizing: border-box` + inline padding when combined with the page's
  root container; padding-based gutters were chosen for consistency with the existing
  `padding: 16px` declaration already on `.month-view`.
- *Container query / responsive breakpoints (e.g. different max-widths per breakpoint)* —
  rejected; the spec asks for the grid to be screen-wide with a constant small margin, not
  a set of new fixed breakpoints, so a single fluid rule is sufficient and simpler
  (Constitution Principle I: no speculative configuration for hypothetical needs).

## Decision: Keep column-sizing responsibility inside `.calendar-grid` / `table-layout: fixed`

**Decision**: No change to `.calendar-grid { table-layout: fixed; width: 100%; }` or
`.day-cell` — they already scale to their parent's width and keep the 7 columns even.

**Rationale**: `table-layout: fixed` combined with `width: 100%` already makes column
widths track the container's width evenly (satisfies FR-003 and the ultra-wide edge
case). The bug is solely in the container (`.month-view`) capping the available width, not
in how the table itself distributes that width.

**Alternatives considered**: Adding explicit per-column `width` percentages — rejected as
redundant; `table-layout: fixed` with equal `<th>`/`<td>` counts already divides width
evenly with no extra CSS needed.

## Decision: Regression test approach given jsdom's layout limitations

**Decision**: Add/extend a frontend component test that renders `MonthView` (or reads the
compiled/parsed CSS rule) and asserts the `.month-view` rule no longer applies a narrow
fixed `max-width` (e.g. asserting the computed style's `max-width` is `none` or absent, and
that `width`/`box-sizing` reflect the fluid rule), using `@testing-library/react` +
jsdom's `getComputedStyle`, which does resolve simple property values from attached
stylesheets even though it doesn't run real layout/paint.

**Rationale**: Constitution Principle II requires a regression test for every bug fix.
jsdom cannot measure real pixel widths (no layout engine), but it can read declared CSS
property values via `getComputedStyle`, which is sufficient to assert "the max-width cap
is gone" and catch a future regression that reintroduces it. The true pixel-perfect
verification (does it actually look screen-wide with ~20px margins in a real browser) is
covered by the manual steps in `quickstart.md`.

**Alternatives considered**: A visual regression/screenshot test (e.g. Playwright) —
rejected as out of scope; the project has no existing visual-regression tooling and
introducing one is disproportionate to a single CSS property fix (Constitution Principle
I: YAGNI / minimal dependency footprint).
