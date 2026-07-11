---

description: "Task list template for feature implementation"
---

# Tasks: Todo Calendar App

**Input**: Design documents from `/specs/001-todo-calendar-app/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/tasks-api.md, quickstart.md

**Tests**: Included. The project constitution's Testing Standards principle is
non-negotiable — every functional requirement gets an automated test before its
implementation task.

**Organization**: Tasks are grouped by user story (from spec.md) to enable independent
implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3, US4)
- Paths are exact, relative to the repository root

## Path Conventions

Web application structure per plan.md: `backend/` (Django + DRF) and `frontend/` (React
+ Vite + TypeScript), composed via `docker-compose.yml` at the repository root.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization for both services and their local orchestration

- [X] T001 Create backend Django project skeleton (`manage.py`, `config/settings.py`, `config/urls.py`, `config/wsgi.py`) in `backend/`
- [X] T002 [P] Create frontend Vite + React + TypeScript project skeleton in `frontend/` (`package.json`, `vite.config.ts`, `src/main.tsx`)
- [X] T003 [P] Configure backend linting/formatting (ruff) and type checking (mypy) in `backend/pyproject.toml`
- [X] T004 [P] Configure frontend linting/formatting (ESLint + Prettier) and strict TypeScript config in `frontend/.eslintrc.cjs`, `frontend/tsconfig.json`
- [X] T005 [P] Create backend `Dockerfile` in `backend/Dockerfile`
- [X] T006 [P] Create frontend `Dockerfile` in `frontend/Dockerfile`
- [X] T007 Create `docker-compose.yml` at repo root wiring `backend` + `frontend` services and a named volume for the SQLite file (depends on T001, T002, T005, T006)

**Checkpoint**: `docker compose up --build` starts both services (even with no feature code yet)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T008 Create `Task` model (title, date, status, parent, created_at, updated_at; index on `date`) in `backend/tasks/models.py` per data-model.md
- [X] T009 Generate and apply the initial migration for the `Task` model in `backend/tasks/migrations/0001_initial.py` (depends on T008)
- [X] T010 [P] Create `TaskSerializer` with validation rules (non-blank title, valid date, status choices) in `backend/tasks/serializers.py` (depends on T008)
- [X] T011 [P] Wire DRF router and URLs for `/api/tasks/` in `backend/tasks/urls.py` and `backend/config/urls.py` (depends on T008)
- [X] T012 [P] Configure Django settings: SQLite path on the mounted volume, `USE_TZ = False`, installed apps (`rest_framework`, `tasks`) in `backend/config/settings.py`
- [X] T013 [P] Create typed API client and `Task` interface in `frontend/src/api/tasksApi.ts` per contracts/tasks-api.md
- [X] T014 [P] Create calendar date-grid utility (pure functions computing weeks/day cells, including adjacent-month spillover days, for a given month) in `frontend/src/lib/calendarGrid.ts`
- [X] T015 [P] Configure backend test runner (pytest + pytest-django settings, `conftest.py`) in `backend/`
- [X] T016 [P] Configure frontend test runner (Vitest config + React Testing Library setup) in `frontend/vitest.config.ts`

**Checkpoint**: Foundation ready — user story implementation can now begin

---

## Phase 3: User Story 1 - View the monthly calendar and change months (Priority: P1) 🎯 MVP

**Goal**: Main page renders the current month as a week/day grid and can navigate to the previous/next month

**Independent Test**: Open the app, confirm the current month renders as a grid with a month/year label and `<`/`>` controls; click `>` and `<` and confirm the displayed month changes accordingly — no tasks need to exist yet

### Tests for User Story 1

- [X] T017 [P] [US1] Contract test for `GET /api/tasks/?start=&end=` (empty result, range filtering) in `backend/tests/contract/test_tasks_list.py`
- [X] T018 [P] [US1] Unit test for the calendar date-grid utility (weeks/day cells, adjacent-month spillover) in `frontend/tests/unit/calendarGrid.test.ts`
- [X] T019 [P] [US1] Integration test for month navigation (renders current month, next/prev updates label and grid) in `frontend/tests/integration/monthNavigation.test.tsx`

### Implementation for User Story 1

- [X] T020 [US1] Implement `TaskViewSet` list action with `start`/`end` query-param range filtering in `backend/tasks/views.py` (depends on T009, T010, T011, T012)
- [X] T021 [P] [US1] Create `CalendarGrid` component (renders weeks as rows) in `frontend/src/components/CalendarGrid.tsx` (depends on T014)
- [X] T022 [P] [US1] Create `WeekRow` component in `frontend/src/components/WeekRow.tsx`
- [X] T023 [P] [US1] Create `DayCell` component (view-only for now) in `frontend/src/components/DayCell.tsx`
- [X] T024 [US1] Create `MonthView` page (month/year label, `<`/`>` controls, renders `CalendarGrid`, fetches tasks for the visible range via `tasksApi`) in `frontend/src/pages/MonthView.tsx` (depends on T013, T020, T021, T022, T023)
- [X] T025 [US1] Implement month-navigation state (current month, prev/next handlers) in `frontend/src/state/calendarState.ts` (depends on T014)

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Add a task to a day (Priority: P2)

**Goal**: A "+" control in each day cell creates a new task on that day

**Independent Test**: Click "+" on a day cell, enter a title, submit, and confirm the task appears in that cell as not done; submit with an empty title and confirm it is rejected with a message

### Tests for User Story 2

- [X] T026 [P] [US2] Contract test for `POST /api/tasks/` (valid create; blank-title rejected) in `backend/tests/contract/test_tasks_create.py`
- [X] T027 [P] [US2] Component test for `TaskForm` (submit calls API; blank title shows validation message) in `frontend/tests/unit/taskForm.test.tsx`

### Implementation for User Story 2

- [X] T028 [US2] Implement `TaskViewSet` create action returning field-level validation errors in `backend/tasks/views.py` (depends on T010, T020)
- [X] T029 [P] [US2] Create `TaskForm` component (title input + submit) in `frontend/src/components/TaskForm.tsx`
- [X] T030 [US2] Add "+" control to `DayCell` that opens `TaskForm`, posts via `tasksApi`, and inserts the created task into that cell (depends on T023, T029, T013, T028)

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Mark a task done or not done (Priority: P2)

**Goal**: A task's status can be toggled between done and not done

**Independent Test**: Create a task, toggle it to done and confirm the display reflects it, toggle it back to not done and confirm that too

### Tests for User Story 3

- [X] T031 [P] [US3] Contract test for `PATCH /api/tasks/{id}/` status toggle in `backend/tests/contract/test_tasks_update_status.py`
- [X] T032 [P] [US3] Component test for `TaskItem` toggle interaction in `frontend/tests/unit/taskItem.test.tsx`

### Implementation for User Story 3

- [X] T033 [US3] Implement `TaskViewSet` partial-update action for `status` in `backend/tasks/views.py` (depends on T010, T020)
- [X] T034 [P] [US3] Create `TaskItem` component (title + done/not-done toggle) in `frontend/src/components/TaskItem.tsx`
- [X] T035 [US3] Render `TaskItem`s inside `DayCell` and wire the toggle to `PATCH` via `tasksApi`, updating local state (depends on T023, T030, T034, T033)

**Checkpoint**: At this point, User Stories 1, 2, AND 3 should all work independently — the core capture/complete loop is usable end to end

---

## Phase 6: User Story 4 - Edit, delete, and view all tasks for a day (Priority: P3)

**Goal**: Tasks can be edited (title/date) and deleted, and a day with more tasks than its cell can show has a full view listing all of them

**Independent Test**: Edit an existing task's title and confirm it persists; delete a task and confirm it disappears; for a day with several tasks, open its full view and confirm every task is listed there with toggle/edit/delete available

### Tests for User Story 4

- [X] T036 [P] [US4] Contract test for `PATCH /api/tasks/{id}/` title/date edit in `backend/tests/contract/test_tasks_update_fields.py`
- [X] T037 [P] [US4] Contract test for `DELETE /api/tasks/{id}/` in `backend/tests/contract/test_tasks_delete.py`
- [X] T038 [P] [US4] Component test for `DayDetailModal` listing all tasks with actions in `frontend/tests/unit/dayDetailModal.test.tsx`
- [X] T039 [P] [US4] Integration test for day-cell overflow (count shown, opens full day view) in `frontend/tests/integration/dayOverflow.test.tsx`

### Implementation for User Story 4

- [X] T040 [US4] Implement `TaskViewSet` partial-update (title/date) and destroy actions in `backend/tasks/views.py` (depends on T033)
- [X] T041 [P] [US4] Add edit and delete controls to `TaskItem` in `frontend/src/components/TaskItem.tsx` (depends on T034)
- [X] T042 [P] [US4] Create `DayDetailModal` component listing all of a day's tasks with toggle/edit/delete in `frontend/src/components/DayDetailModal.tsx` (depends on T034, T041)
- [X] T043 [US4] Add overflow handling to `DayCell`: show a task count plus an "open day" control when tasks exceed display capacity, opening `DayDetailModal` (depends on T023, T042)

**Checkpoint**: All four user stories independently functional — full CRUD plus overflow handling complete

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T044 [P] Add current-day highlighting to `CalendarGrid`/`DayCell` per spec.md Assumptions in `frontend/src/components/DayCell.tsx`
- [X] T045 [P] Walk through `specs/001-todo-calendar-app/quickstart.md` end to end and fix any gaps found
- [X] T046 [P] Run the full backend suite (`docker compose run --rm backend pytest`) and confirm it passes
- [X] T047 [P] Run the full frontend suite (`docker compose run --rm frontend npm test`) and confirm it passes
- [X] T048 Execute the quickstart.md persistence scenario (create a task, `docker compose restart backend`, confirm the task and its state survive)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational completion
  - User Story 1 (P1): No dependency on other stories
  - User Story 2 (P2): Builds on US1's `DayCell` (T023) but is otherwise independent
  - User Story 3 (P2): Builds on US2's task rendering in `DayCell` (T030) but is otherwise independent
  - User Story 4 (P3): Builds on US3's `TaskItem`/`DayCell` (T033, T034) but is otherwise independent
  - Recommended order given the above: P1 → P2 (US2) → P2 (US3) → P3, matching spec.md priorities
- **Polish (Phase 7)**: Depends on all four user stories being complete

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Backend model/serializer/route work before backend view-action work
- Frontend leaf components (`DayCell`, `TaskItem`, `TaskForm`) before the components/pages that compose them
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] (T002-T006) can run in parallel once repo scaffolding starts
- All Foundational tasks marked [P] (T010-T016) can run in parallel after T008/T009
- All tests for a given user story marked [P] can run in parallel with each other
- Backend and frontend implementation tasks within a story marked [P] can run in parallel with each other (different services)

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
Task: "Contract test for GET /api/tasks/?start=&end= in backend/tests/contract/test_tasks_list.py"
Task: "Unit test for calendar date-grid utility in frontend/tests/unit/calendarGrid.test.ts"
Task: "Integration test for month navigation in frontend/tests/integration/monthNavigation.test.tsx"

# Launch independent components for User Story 1 together:
Task: "Create CalendarGrid component in frontend/src/components/CalendarGrid.tsx"
Task: "Create WeekRow component in frontend/src/components/WeekRow.tsx"
Task: "Create DayCell component in frontend/src/components/DayCell.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Confirm the calendar renders and month navigation works
5. Demo if ready — this alone is not yet a usable todo list, but proves the base view

### Incremental Delivery

1. Setup + Foundational → foundation ready
2. Add User Story 1 → validate independently → demo (calendar view only)
3. Add User Story 2 → validate independently → demo (can capture tasks)
4. Add User Story 3 → validate independently → demo (MVP todo list: capture + complete)
5. Add User Story 4 → validate independently → demo (full edit/delete/day-view feature set)
6. Each story adds value without breaking previous stories

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Tests are included per the constitution's non-negotiable Testing Standards principle — verify each fails before implementing the corresponding task
- Commit after each task or logical group
- Stop at any checkpoint to validate a story independently
- Avoid: vague tasks, same-file conflicts across "parallel" tasks, cross-story dependencies that break independent testability
