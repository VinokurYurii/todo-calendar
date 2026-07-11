# Feature Specification: Fix Calendar Grid Width (Visual Bug Fixes)

**Feature Branch**: `002-fix-calendar-grid-width`

**Created**: 2026-07-11

**Status**: Draft

**Input**: User description: "we need to fix some bugs, it mostly about visual. The calendar grid should be screen wide (maybe 20px marging from each side)."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Calendar grid fills the screen width (Priority: P1)

As a user viewing the monthly calendar, I want the calendar grid to use the full width of my browser window (with only a small margin on each side) instead of being squeezed into a narrow, centered column, so that I can see day cells and their contents more clearly, especially on wide monitors.

**Why this priority**: This is the only concretely reported visual bug and delivers immediate, visible value — the calendar currently wastes most of the screen on wide displays.

**Independent Test**: Open the monthly calendar view on a desktop-sized browser window. Verify the calendar grid stretches to within ~20px of the left and right edges of the viewport, rather than stopping at a fixed narrow width with large empty margins.

**Acceptance Scenarios**:

1. **Given** the user opens the calendar on a wide desktop screen, **When** the month view loads, **Then** the calendar grid extends to approximately 20px from the left edge and 20px from the right edge of the screen.
2. **Given** the user resizes the browser window wider or narrower, **When** the resize completes, **Then** the calendar grid width adjusts to keep the ~20px side margins at the new window size.
3. **Given** the calendar grid is now full width, **When** the user views day cells, **Then** all existing calendar content (day numbers, tasks, today/other-month styling) remains fully visible and correctly aligned, with no overlapping or cut-off text.

---

### Edge Cases

- On very narrow (mobile-width) screens, the grid must still respect the ~20px side margins without causing horizontal scrolling or cell content overflow.
- On very wide (ultra-wide monitor) screens, day cells should not stretch so wide that empty space inside cells looks visually broken; column widths should scale evenly across the 7 days.
- The month header (title and prev/next navigation) must remain visually centered/aligned with the newly widened grid, not left stranded at the old narrow width.
- The day-detail popup/modal opened from a day cell must continue to display correctly and remain centered regardless of the new grid width.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The calendar grid MUST expand to use the available width of the browser viewport, rather than being capped at a fixed narrow width.
- **FR-002**: The calendar grid MUST keep a consistent margin of approximately 20px between the grid and each of the left and right edges of the screen, across screen sizes.
- **FR-003**: The seven day-of-week columns MUST remain evenly sized relative to one another as the grid width changes.
- **FR-004**: Other elements on the calendar page (month header, navigation buttons) MUST stay visually aligned with the widened grid.
- **FR-005**: The change MUST be visual/layout only — existing calendar functionality (month navigation, viewing tasks, opening day details) MUST continue to work exactly as before.
- **FR-006**: The layout MUST remain usable and free of overflow or overlapping content on both small (mobile) and large (desktop/ultra-wide) screen widths.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: On a typical desktop browser window, the calendar grid visibly occupies the full window width, leaving only a small (~20px) gap on the left and right edges, instead of a large centered empty margin.
- **SC-002**: The calendar remains fully readable with no overlapping, cut-off, or overflowing content across screen widths ranging from mobile (~320px) to large desktop (~2560px).
- **SC-003**: No existing calendar behavior (navigating months, viewing/toggling tasks, opening day details) regresses as a result of the layout change.

## Assumptions

- The ~20px side margin applies symmetrically to both the left and right edges of the screen.
- "Screen wide" means the grid should scale with the viewport width (minus the side margins), not a new, larger fixed max-width.
- This feature covers only the specific visual bug described (the calendar grid's constrained width). Other unspecified visual issues are out of scope for this feature and should be reported separately if found.
- Existing non-visual calendar functionality is unaffected and does not need to be re-specified here.
