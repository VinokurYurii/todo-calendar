import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TaskItem } from '../../src/components/TaskItem'
import type { Task } from '../../src/api/tasksApi'

const baseTask: Task = {
  id: 1,
  title: 'Buy groceries',
  date: '2026-07-14',
  status: 'not_done',
  parent: null,
  created_at: '2026-07-11T00:00:00',
  updated_at: '2026-07-11T00:00:00',
}

function renderTaskItem(
  task: Task,
  overrides: Partial<{
    onToggle: (task: Task, nextStatus: Task['status']) => void
    onEdit: (task: Task, newTitle: string) => void
    onDelete: (task: Task) => void
  }> = {},
) {
  const onToggle = overrides.onToggle ?? vi.fn()
  const onEdit = overrides.onEdit ?? vi.fn()
  const onDelete = overrides.onDelete ?? vi.fn()
  render(<TaskItem task={task} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />)
  return { onToggle, onEdit, onDelete }
}

describe('TaskItem', () => {
  it('shows a not-done task as not checked and toggles it to done', async () => {
    const { onToggle } = renderTaskItem(baseTask)

    const checkbox = screen.getByRole('checkbox', { name: 'Buy groceries' })
    expect(checkbox).not.toBeChecked()

    await userEvent.click(checkbox)

    expect(onToggle).toHaveBeenCalledWith(baseTask, 'done')
  })

  it('shows a done task as checked and toggles it back to not_done', async () => {
    const doneTask: Task = { ...baseTask, status: 'done' }
    const { onToggle } = renderTaskItem(doneTask)

    const checkbox = screen.getByRole('checkbox', { name: 'Buy groceries' })
    expect(checkbox).toBeChecked()

    await userEvent.click(checkbox)

    expect(onToggle).toHaveBeenCalledWith(doneTask, 'not_done')
  })

  it('edits the title when the edit form is submitted', async () => {
    const { onEdit } = renderTaskItem(baseTask)

    await userEvent.click(screen.getByRole('button', { name: 'Edit Buy groceries' }))
    const input = screen.getByRole('textbox', { name: 'Edit title for Buy groceries' })
    await userEvent.clear(input)
    await userEvent.type(input, 'Buy groceries and milk')
    await userEvent.click(screen.getByRole('button', { name: 'Save' }))

    expect(onEdit).toHaveBeenCalledWith(baseTask, 'Buy groceries and milk')
  })

  it('does not submit an edit with a blank title', async () => {
    const { onEdit } = renderTaskItem(baseTask)

    await userEvent.click(screen.getByRole('button', { name: 'Edit Buy groceries' }))
    const input = screen.getByRole('textbox', { name: 'Edit title for Buy groceries' })
    await userEvent.clear(input)
    await userEvent.click(screen.getByRole('button', { name: 'Save' }))

    expect(onEdit).not.toHaveBeenCalled()
    expect(screen.getByText(/title is required/i)).toBeInTheDocument()
  })

  it('deletes the task when the delete control is activated', async () => {
    const { onDelete } = renderTaskItem(baseTask)

    await userEvent.click(screen.getByRole('button', { name: 'Delete Buy groceries' }))

    expect(onDelete).toHaveBeenCalledWith(baseTask)
  })
})
