# Implementation Plan: Todo Calendar App

**Branch**: `001-todo-calendar-app` | **Date**: 2026-07-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-todo-calendar-app/spec.md`

## Summary

A locally-run todo app whose main (and only) page is a month calendar: weeks as rows,
days as cells, a "+" per day to add a task, and a header control to page between months.
Tasks have a title, a date, and a done/not-done status; editing/deleting/toggling and a
full day view (for overflow) round out the iteration. Backend is a Django + Django REST
Framework API persisting to SQLite; frontend is a React single-page app; both are
packaged as containers brought up together with `docker compose` so the whole app runs
locally with one command.

## Technical Context

**Language/Version**: Python 3.12 (backend), Node.js 20 / TypeScript 5 (frontend build)

**Primary Dependencies**: Django 5.x + Django REST Framework (backend API); React 18 +
Vite (frontend SPA and dev/build tooling)

**Storage**: SQLite, a single file persisted via a Docker named volume mounted into the
backend container

**Testing**: pytest + pytest-django (backend contract/unit tests); Vitest + React Testing
Library (frontend unit/component tests)

**Target Platform**: Local machine, all services run as containers via `docker compose`;
accessed through a browser on `localhost`

**Project Type**: Web application (separate backend API + frontend SPA)

**Performance Goals**: Common operations (open calendar, switch month, add/toggle/edit/
delete a task) feel instantaneous — under 100ms perceived latency for typical data
volumes, per the constitution's Performance Requirements principle

**Constraints**: Must run fully offline/locally after images are built (no runtime
dependency on external services); SQLite file must remain a plain, directly-inspectable
format (constitution's Additional Constraints); single local user, no auth

**Scale/Scope**: Single local user; expected volume of tens to low thousands of tasks
over the tool's lifetime, with a typical month holding well under 100 tasks

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Code Quality**: Backend uses type hints throughout (models, serializers, views)
  checked by a type checker (mypy or pyright) and formatted/linted with ruff; frontend
  uses TypeScript (checked by `tsc`) and is linted/formatted with ESLint + Prettier. Each
  Django app/React module keeps a single responsibility (e.g., one `tasks` app for the
  task domain, no speculative subtask module until subtasks are actually built). **PASS**.
- **II. Testing Standards (NON-NEGOTIABLE)**: Every functional requirement gets a backend
  contract/unit test and, where it affects rendering/interaction, a frontend component
  test, written before the corresponding implementation task. Both suites are runnable
  locally via `docker compose run` and must pass before a change is considered done.
  **PASS**.
- **III. User Experience Consistency**: One set of REST conventions across all endpoints
  (consistent resource naming, consistent error body shape with a message field), and one
  shared set of UI components (day cell, task item, modal) so the calendar look/feel and
  vocabulary (task vs. subtask, done vs. not done) stay uniform across the app. **PASS**.
- **IV. Performance Requirements**: The month view fetches only the tasks in the visible
  month range (indexed by `date`), not the entire table, keeping common operations fast
  as the data set grows over time. **PASS**.
- **Additional Constraints**: SQLite is a plain file (inspectable, human-recoverable) and
  requires no external service, satisfying the offline/local-only and plain-storage
  constraints. Dependency list is limited to the two frameworks the user specified plus
  their standard test tooling — no extra runtime dependencies. **PASS**.

No violations identified; Complexity Tracking is not needed.

## Project Structure

### Documentation (this feature)

```text
specs/001-todo-calendar-app/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/           # Phase 1 output (/speckit-plan command)
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
backend/
├── manage.py
├── config/                  # Django project (settings, root urls, wsgi/asgi)
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── tasks/                   # Django app: the task/calendar domain
│   ├── models.py            # Task model (title, date, status, parent)
│   ├── serializers.py       # DRF serializers + validation
│   ├── views.py             # ViewSet: list/create/retrieve/update/delete
│   ├── urls.py               # /api/tasks/ routes
│   └── migrations/
├── tests/
│   ├── contract/             # API contract tests (request/response shape)
│   ├── integration/          # DB-backed behavior tests (filters, persistence)
│   └── unit/                 # Model/serializer unit tests
├── requirements.txt
└── Dockerfile

frontend/
├── src/
│   ├── components/           # CalendarGrid, WeekRow, DayCell, TaskItem, DayDetailModal, TaskForm
│   ├── pages/                # MonthView (the app's single page)
│   ├── api/                  # Typed REST client for the tasks endpoint
│   └── state/                # Current month + loaded-tasks state
├── tests/
│   ├── unit/                 # Component tests (DayCell, TaskItem, TaskForm, ...)
│   └── integration/          # MonthView flow tests (navigate month, add/toggle/edit/delete)
├── package.json
├── vite.config.ts
└── Dockerfile

docker-compose.yml             # Brings up backend + frontend together for local use
```

**Structure Decision**: Web application structure (separate `backend/` and `frontend/`)
because the feature spans a DRF REST API and a React SPA, per the user-specified tech
stack. `docker-compose.yml` at the repository root wires both services together (plus the
SQLite volume) so the whole app starts with a single local command, matching the
constitution's offline/local-only constraint and the spec's "runs entirely locally"
requirement (FR-014).

## Complexity Tracking

> No Constitution Check violations were identified; this section is intentionally empty.
