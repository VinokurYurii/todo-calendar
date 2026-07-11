import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Task, TaskStatus } from '../api/tasksApi'

export interface TaskItemProps {
  task: Task
  onToggle: (task: Task, nextStatus: TaskStatus) => void
  onEdit: (task: Task, newTitle: string) => void
  onDelete: (task: Task) => void
}

export function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [error, setError] = useState<string | null>(null)
  const isDone = task.status === 'done'

  function handleEditSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) {
      setError('A title is required.')
      return
    }
    onEdit(task, trimmed)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <li data-status={task.status}>
        <form onSubmit={handleEditSubmit}>
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value)
              setError(null)
            }}
            aria-label={`Edit title for ${task.title}`}
            autoFocus
          />
          {error && <p className="task-item-error">{error}</p>}
          <button type="submit">Save</button>
          <button
            type="button"
            onClick={() => {
              setTitle(task.title)
              setError(null)
              setIsEditing(false)
            }}
          >
            Cancel
          </button>
        </form>
      </li>
    )
  }

  return (
    <li data-status={task.status}>
      <label>
        <input
          type="checkbox"
          aria-label={task.title}
          checked={isDone}
          onChange={() => onToggle(task, isDone ? 'not_done' : 'done')}
        />
        {task.title}
      </label>
      <button type="button" aria-label={`Edit ${task.title}`} onClick={() => setIsEditing(true)}>
        Edit
      </button>
      <button type="button" aria-label={`Delete ${task.title}`} onClick={() => onDelete(task)}>
        Delete
      </button>
    </li>
  )
}
