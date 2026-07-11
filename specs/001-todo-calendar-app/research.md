# Phase 0 Research: Todo Calendar App

All items below were fully determined by the user-specified tech stack, the ratified
project constitution, and standard practice for this stack — no items required
[NEEDS CLARIFICATION] in the plan's Technical Context.

## Backend framework & project layout

- **Decision**: Django 5.x + Django REST Framework, a single `tasks` app inside one
  Django project (`config/`), exposing a DRF `ModelViewSet` at `/api/tasks/`.
- **Rationale**: DRF is the standard, most direct way to build a REST API in Django and
  was explicitly requested. A single `tasks` app matches the constitution's "no
  speculative abstractions" rule — the feature has one real domain (tasks) today; a
  separate `subtasks` app would be premature until subtasks are actually implemented.
- **Alternatives considered**: Splitting into multiple Django apps (e.g., `calendar` +
  `tasks`) was rejected as unnecessary indirection for a single-entity domain. Django
  Ninja/FastAPI were rejected since DRF was explicitly specified.

## Frontend build tooling

- **Decision**: React 18 with Vite (`+` TypeScript template) for the dev server and
  production build.
- **Rationale**: Create React App is deprecated and no longer recommended for new
  projects; Vite is the current standard, fast dev-server/build tool for React and pairs
  cleanly with a containerized dev workflow (fast rebuilds inside the container).
  TypeScript satisfies the constitution's code-quality requirement for verifiable typed
  interfaces on the frontend.
- **Alternatives considered**: Create React App (deprecated), Next.js (adds
  server-rendering/routing machinery this single-page local app does not need).

## Persistence & data location

- **Decision**: SQLite file stored on a Docker named volume mounted into the backend
  container (e.g., `/data/db.sqlite3`), referenced by Django's `DATABASES` setting.
- **Rationale**: Keeps the database a plain, inspectable file (constitution's Additional
  Constraints) while surviving container recreation. A named volume (rather than
  in-container storage) is what makes data outlive `docker compose down`/`up` cycles.
- **Alternatives considered**: Bind-mounting a host path was rejected as a default to
  avoid hard-coding a host path in versioned config; a named volume is the more portable
  docker-compose default. In-memory/ephemeral SQLite was rejected since FR-012 requires
  persistence across restarts.

## Local composition (docker compose)

- **Decision**: Two services, `backend` (Django/DRF, dev server or gunicorn) and
  `frontend` (Vite dev server, or nginx serving the built bundle), composed together with
  one `docker-compose.yml`; the frontend proxies `/api/*` calls to the backend service.
- **Rationale**: Matches the spec's requirement that "all stuff" starts with docker
  compose, and keeps local usage to a single command as this is a personal local tool,
  not a deployed multi-environment service.
- **Alternatives considered**: A single combined container (Django serving the built
  frontend as static files) was considered simpler to run, but two services keep the
  frontend's fast dev-server reload available during development; this can be revisited
  if a simpler single-container "user-run" mode is wanted later.

## Date/time handling

- **Decision**: `Task.date` is a plain `DateField` (no time component); Django's
  `USE_TZ` is left off (naive datetimes) since only a date, not a timestamp, is stored or
  compared.
- **Rationale**: The spec (Assumptions) explicitly scopes tasks to a day, not a
  time-of-day; avoiding timezone-aware datetimes keeps the stored data simple and
  human-readable in the SQLite file, matching the constitution's plain-storage
  constraint.
- **Alternatives considered**: Timezone-aware `DateTimeField` was rejected as
  unnecessary complexity for a feature that only ever needs a calendar day.

## API surface

- **Decision**: A single resource, `/api/tasks/`, supporting:
  - `GET /api/tasks/?start=YYYY-MM-DD&end=YYYY-MM-DD` — list tasks whose date falls in a
    range (the frontend requests the visible month's range; the day-detail view reuses
    already-loaded data rather than a separate per-day endpoint)
  - `POST /api/tasks/` — create a task (`title`, `date`; `status` defaults to `not_done`)
  - `PATCH /api/tasks/{id}/` — partial update (title, date, and/or status — status change
    is how both "toggle done" and "edit" are implemented; no separate toggle endpoint)
  - `DELETE /api/tasks/{id}/` — delete a task
- **Rationale**: One resource with range filtering and PATCH-based updates covers every
  functional requirement (FR-004 through FR-011) without adding endpoints the spec
  doesn't call for (YAGNI, per the constitution's Code Quality principle).
- **Alternatives considered**: A dedicated `POST /api/tasks/{id}/toggle/` endpoint was
  considered but rejected as redundant with a plain `PATCH {"status": "done"}`.

## Testing tooling

- **Decision**: `pytest` + `pytest-django` for backend contract/unit/integration tests;
  Vitest + React Testing Library for frontend component/integration tests; both run via
  `docker compose run` so no local host toolchain is required beyond Docker.
- **Rationale**: Standard, well-supported pairings for each framework; satisfies the
  constitution's non-negotiable testing principle with deterministic, fast tests.
- **Alternatives considered**: Jest for the frontend was considered but Vitest was chosen
  for tighter integration with the chosen Vite build tool and faster run times.
