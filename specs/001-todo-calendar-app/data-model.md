# Phase 1 Data Model: Todo Calendar App

## Task

Represents a single todo item, placed on a specific day.

| Field        | Type                              | Required | Notes |
|--------------|------------------------------------|----------|-------|
| `id`         | integer (auto)                     | yes (server-generated) | Primary key |
| `title`      | string, max length 200             | yes      | Trimmed; must be non-empty after trimming (FR-005) |
| `date`       | date (`YYYY-MM-DD`, no time)       | yes      | The day the task belongs to; determines which cell it renders in |
| `status`     | enum: `done` \| `not_done`         | yes      | Defaults to `not_done` on creation (FR-006); toggled via update (FR-007) |
| `parent`     | nullable self-reference (Task id)  | no       | Reserved for future subtask support (FR-013); always `null` in this iteration — no behavior reads or writes it yet |
| `created_at` | datetime (auto)                    | yes (server-generated) | Standard audit metadata |
| `updated_at` | datetime (auto)                    | yes (server-generated) | Standard audit metadata |

### Validation rules

- `title`: required; rejected if empty or whitespace-only after trimming (FR-005).
- `date`: required; must be a valid calendar date. No range restriction — past and future
  dates are both valid (a user may log a past task or plan ahead).
- `status`: must be one of `done` / `not_done`. No other values are valid in this
  iteration.
- `parent`: not exposed for writing in this iteration's API (see `contracts/tasks-api.md`)
  — the field exists in the schema so a future iteration can introduce it without a
  migration that changes the table shape, but no validation logic (e.g., preventing a
  task from being its own ancestor) is needed until that iteration actually uses it.

### State transitions

`status` has exactly one transition, reversible in both directions:

```
not_done  <-->  done
```

There is no other lifecycle state (no "archived", "cancelled", etc.) in this iteration.

### Relationships

- `Task.parent -> Task` (self-referential, nullable, unused this iteration). No other
  entities exist in this feature; there is no separate "Day" or "Month" record — the
  calendar grid is derived entirely from `date` values on `Task` rows plus the currently
  viewed month/year, computed client-side.

### Indexing

- Index on `date` — every read in this feature (month view, day view) filters by a date
  range or exact date; this keeps that lookup fast as the table grows (constitution's
  Performance Requirements).
