# Contract: Tasks API

Base path: `/api/tasks/`

All request/response bodies are JSON. All error responses use the shape:

```json
{ "detail": "human-readable message" }
```

or, for field-level validation errors, DRF's standard shape:

```json
{ "title": ["This field may not be blank."] }
```

---

## `GET /api/tasks/?start=YYYY-MM-DD&end=YYYY-MM-DD`

Lists tasks whose `date` falls within `[start, end]` inclusive. The frontend calls this
once per displayed month (using the first/last date shown in the grid, which may spill
a few days into the adjacent month to fill a week row).

**Response** `200 OK`:

```json
[
  {
    "id": 1,
    "title": "Buy groceries",
    "date": "2026-07-14",
    "status": "not_done",
    "parent": null,
    "created_at": "2026-07-11T10:00:00Z",
    "updated_at": "2026-07-11T10:00:00Z"
  }
]
```

- `start`/`end` are required query params; missing or malformed dates → `400` with a
  `detail` message.

---

## `POST /api/tasks/`

Creates a task.

**Request**:

```json
{ "title": "Buy groceries", "date": "2026-07-14" }
```

- `status` is not accepted on create — it is always initialized to `not_done` (FR-006).
- `parent` is not accepted in this iteration (reserved field; see data-model.md).

**Response** `201 Created`: the created task, same shape as the list response.

**Errors**: `400` if `title` is missing/blank or `date` is missing/invalid — response
body follows DRF's field-error shape (FR-005).

---

## `PATCH /api/tasks/{id}/`

Partially updates a task. Any subset of the writable fields may be sent.

**Writable fields**: `title`, `date`, `status`.

Examples:

- Toggle done: `{"status": "done"}` (or `{"status": "not_done"}`) — implements FR-007.
- Rename: `{"title": "Buy groceries and milk"}` — implements FR-008.
- Reschedule: `{"date": "2026-07-20"}` — implements FR-009.

**Response** `200 OK`: the updated task.

**Errors**: `404` if the task does not exist; `400` for the same validation rules as
create (blank title, invalid date, invalid status value).

---

## `DELETE /api/tasks/{id}/`

Deletes a task. Implements FR-010.

**Response**: `204 No Content`.

**Errors**: `404` if the task does not exist.
