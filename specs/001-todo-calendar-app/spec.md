# Feature Specification: Todo Calendar App

**Feature Branch**: `001-todo-calendar-app`

**Created**: 2026-07-11

**Status**: Draft

**Input**: User description: "I need to build TODO list. It should work locally, and that is its base purpose. There should be a main page that looks like a calendar. The main page represents a month with the ability to switch between months via controls at the top of the screen (like "< June >"). The screen is split into weeks, each week is a row, and each row has cells for days. Inside each cell, tasks can be added via a "+" button. Tasks will have subtasks in a future iteration, so the data structure needs to anticipate that. Each task has a status: done or not done, for now."

## User Scenarios & Testing *(mandatory)*
l
### User Story 1 - View the monthly calendar and change months (Priority: P1)

A user opens the app and sees the current month laid out as a calendar grid: one row per week, one cell per day. The user can move to the previous or next month using controls at the top of the screen and see that month's grid instead.

**Why this priority**: This is the base view every other interaction depends on. Without it there is no way to see or reach any day's tasks.

**Independent Test**: Can be fully tested by opening the app and confirming the current month renders as a week-by-week grid, then clicking the "previous"/"next" controls and confirming the displayed month changes accordingly, with no tasks required to exist yet.

**Acceptance Scenarios**:

1. **Given** the app is opened, **When** the main page loads, **Then** it displays the current month as a grid of weeks (rows) and days (cells), with a month/year label and "previous"/"next" controls at the top.
2. **Given** the calendar is showing a given month, **When** the user activates the "next" control, **Then** the grid updates to show the following month.
3. **Given** the calendar is showing a given month, **When** the user activates the "previous" control, **Then** the grid updates to show the prior month.

---

### User Story 2 - Add a task to a day (Priority: P2)

From the month view, the user adds a new task to a specific day using a "+" control inside that day's cell.

**Why this priority**: Capturing a task is the core value of the app — the calendar view alone is not useful without the ability to add todos.

**Independent Test**: Can be fully tested by clicking the "+" control on a given day, entering a title, and confirming the new task now appears in that day's cell, marked as not done.

**Acceptance Scenarios**:

1. **Given** the month view is displayed, **When** the user activates the "+" control on a day cell and provides a title, **Then** a new task is created for that day with status "not done".
2. **Given** the user activates "+" on a day cell, **When** the user submits an empty title, **Then** the task is not created and the user is shown that a title is required.

---

### User Story 3 - Mark a task done or not done (Priority: P2)

The user toggles a task's status directly from the calendar (or the day's full task view) to reflect that it has been completed or needs to be reopened.

**Why this priority**: Tracking completion is the other half of a todo list's core value, alongside creating tasks.

**Independent Test**: Can be fully tested by creating a task, toggling it to "done", confirming its display reflects the done state, then toggling it back to "not done" and confirming that too.

**Acceptance Scenarios**:

1. **Given** a task with status "not done", **When** the user toggles its status, **Then** the task's status becomes "done" and this is visibly reflected.
2. **Given** a task with status "done", **When** the user toggles its status, **Then** the task's status becomes "not done".

---

### User Story 4 - Edit, delete, and view all tasks for a day (Priority: P3)

The user can correct a task's title or move it to a different day, remove a task entirely, and — when a day has more tasks than fit in its cell — open a full view listing every task for that day.

**Why this priority**: Refines day-to-day management once the core capture/complete loop (US1–US3) works; not required for a minimally usable calendar but expected of any real todo tool.

**Independent Test**: Can be fully tested by editing an existing task's title and confirming the change persists, deleting a task and confirming it no longer appears, and — for a day with several tasks — opening that day's full view and confirming all its tasks are listed there with the same actions available.

**Acceptance Scenarios**:

1. **Given** an existing task, **When** the user edits its title, **Then** the updated title is saved and displayed.
2. **Given** an existing task, **When** the user edits its date to a different day, **Then** the task moves to and is displayed under the new day.
3. **Given** an existing task, **When** the user deletes it, **Then** it no longer appears anywhere in the calendar.
4. **Given** a day whose task count exceeds what its cell can display, **When** the user opens that day, **Then** a full view lists every task for that day, each with the ability to toggle, edit, or delete it.

---

### Edge Cases

- A day cell with zero tasks shows only the "+" control.
- A day cell whose task count exceeds the cell's display capacity shows a count instead of the individual tasks; opening the day reveals the full list.
- Navigating months does not lose or alter tasks on days not currently in view.
- Submitting a task title that is empty or only whitespace is rejected with a message that a title is required.
- Editing a task's date to a day in a different month moves the task there; navigating to that month shows it.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a month as a grid of weeks (rows), each containing the days of that week (cells).
- **FR-002**: System MUST show the currently displayed month/year and controls, at the top of the screen, to move to the previous and next month.
- **FR-003**: System MUST update the displayed grid to the selected month immediately when a "previous"/"next" control is used.
- **FR-004**: System MUST provide a "+" control within each day cell to add a new task to that day.
- **FR-005**: System MUST require a non-empty title when creating a task and MUST reject creation otherwise, with a message to the user.
- **FR-006**: Each task MUST have a status of either "done" or "not done", set to "not done" when the task is created.
- **FR-007**: Users MUST be able to toggle a task's status between "done" and "not done".
- **FR-008**: Users MUST be able to edit a task's title.
- **FR-009**: Users MUST be able to change a task's date, moving it to a different day.
- **FR-010**: Users MUST be able to delete a task.
- **FR-011**: When a day's task count exceeds the cell's display capacity, the system MUST show a count for that day and MUST provide a way to open a full view listing all of that day's tasks, with toggle/edit/delete available there.
- **FR-012**: System MUST persist all tasks and their state locally so they remain available after the application is closed and reopened.
- **FR-013**: System's task data structure MUST allow a task to optionally reference a parent task, so that subtasks can be introduced in a future iteration without a data migration; no subtask creation, display, or management is required in this iteration.
- **FR-014**: System MUST be fully usable on a single local machine without depending on an internet connection for its core purpose (viewing the calendar, and creating/completing/editing/deleting tasks).

### Key Entities

- **Task**: A single todo item. Attributes: unique identifier; title (required text); date (the day it belongs to); status (`done` or `not done`); an optional reference to a parent task, reserved for future subtask support and not used by any behavior in this iteration.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: From the main page, a user can switch to the previous or next month in a single action.
- **SC-002**: A user can create a new task on a chosen day, from the month view, in under 10 seconds.
- **SC-003**: A user can determine a day's tasks and each one's done/not-done state — directly from the month view when they fit, or via the day's full view otherwise — without needing to consult any other screen.
- **SC-004**: 100% of tasks that were created, edited, completed, reopened, or deleted are found in that exact state after the application is restarted.
- **SC-005**: A day with any number of tasks can have all of its tasks viewed, with none hidden or inaccessible.

## Assumptions

- Single local user: no login, accounts, or multi-user access control are needed, consistent with the app's stated purpose of running locally.
- The calendar week starts on Monday; this can be revisited later if a different convention is preferred.
- The current day is visually distinguished in the month view so the user can orient themselves at a glance.
- Tasks are associated with a day only (no time-of-day scheduling) in this iteration.
- Recurring tasks are out of scope for this iteration.
- Rescheduling a task to a different day is done by editing its date (FR-009), not via a dedicated drag-and-drop interaction.
- Subtasks themselves (creation, display, completion) are out of scope for this iteration; only the data structure needs to anticipate them, per FR-013.
