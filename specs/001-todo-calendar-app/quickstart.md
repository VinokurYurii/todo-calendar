# Quickstart: Todo Calendar App

Validates that the feature works end-to-end, per the user stories in
[spec.md](./spec.md). Field/endpoint details live in [data-model.md](./data-model.md) and
[contracts/tasks-api.md](./contracts/tasks-api.md) — not repeated here.

## Prerequisites

- Docker and Docker Compose installed.
- No other setup: SQLite and both app services run inside containers.

## Run it

```bash
docker compose up --build
```

- Frontend: http://localhost:5173 (or the port mapped in `docker-compose.yml`)
- Backend API: http://localhost:8000/api/tasks/

## Validation scenarios

### US1 — View the monthly calendar and change months

1. Open the frontend URL. **Expect**: current month renders as a grid of week rows /
   day cells, with a month/year label and `<`/`>` controls at the top.
2. Click `>`. **Expect**: grid updates to next month.
3. Click `<` twice. **Expect**: grid updates to the previous month relative to start.

### US2 — Add a task to a day

1. Click `+` on any visible day cell, enter a title (e.g. "Buy groceries"), submit.
   **Expect**: the task appears in that cell, shown as not done.
2. Click `+` again and submit with an empty title. **Expect**: no task is created; a
   message indicates a title is required (FR-005).

### US3 — Mark a task done or not done

1. Toggle the task created above. **Expect**: it visibly switches to done.
2. Toggle it again. **Expect**: it switches back to not done.

### US4 — Edit, delete, and view all tasks for a day

1. Edit the task's title. **Expect**: the new title persists after a page reload.
2. Edit the task's date to a different day. **Expect**: it now appears under the new day
   (and under the new month, if applicable, after navigating there).
3. Delete the task. **Expect**: it no longer appears anywhere.
4. Add enough tasks to one day to exceed the cell's display capacity. **Expect**: the
   cell shows a count instead of listing every task; clicking the day opens a full view
   listing all of that day's tasks, each with toggle/edit/delete available (FR-011).

### Persistence (FR-012)

1. Create a task, then run `docker compose restart backend` (or `down` + `up`).
   **Expect**: the task and its status are unchanged after the restart, confirming the
   SQLite volume persisted the data.

## Automated checks

```bash
docker compose run --rm backend pytest
docker compose run --rm frontend npm test
```

Both suites must pass before the feature is considered done (constitution's Testing
Standards principle).
