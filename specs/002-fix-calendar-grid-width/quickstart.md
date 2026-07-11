# Quickstart: Validate the Calendar Grid Width Fix

## Prerequisites

- Node.js toolchain installed for `frontend/` (see `frontend/package.json`)
- Repo checked out on branch `002-fix-calendar-grid-width`

## Setup

```bash
cd frontend
npm install   # if not already installed
```

## Automated check

```bash
npm test
```

Expect the existing suite to pass, plus the new/updated layout-contract test (see
`research.md` → "Regression test approach") asserting `.month-view` no longer declares a
narrow fixed `max-width`.

## Manual/browser verification (the real-world check)

```bash
npm run dev
```

1. Open the printed local URL in a browser.
2. Resize the browser window to a wide desktop size (e.g. ~1600–2560px wide).
   - **Expected**: The calendar grid extends to within ~20px of the left and right edges
     of the window — no large empty margins on either side.
3. Resize the window down to a narrow/mobile width (e.g. ~320–400px).
   - **Expected**: The grid still keeps a small side margin, with no horizontal scrollbar
     and no cut-off or overlapping day-cell content.
4. Slowly resize the window across a range of widths.
   - **Expected**: The 7 day-of-week columns stay evenly sized relative to each other at
     every width; the month header stays aligned with the grid.
5. Click a day with overflow tasks to open the day-detail modal.
   - **Expected**: The modal still opens centered and displays correctly regardless of the
     new grid width.
6. Navigate to the previous/next month and toggle/add/edit a task.
   - **Expected**: All existing functionality behaves exactly as before the fix (this is a
     visual-only change per FR-005).

## Success criteria mapping

- Step 2 validates **SC-001**.
- Steps 2–4 validate **SC-002**.
- Steps 5–6 validate **SC-003**.
