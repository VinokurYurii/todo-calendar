import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DayDetailModal } from '../../src/components/DayDetailModal'
import type { Task } from '../../src/api/tasksApi'

const tasks: Task[] = [
  {
    id: 1,
    title: 'Buy groceries',
    date: '2026-07-14',
    status: 'not_done',
    parent: null,
    created_at: '2026-07-11T00:00:00',
    updated_at: '2026-07-11T00:00:00',
  },
  {
    id: 2,
    title: 'Walk the dog',
    date: '2026-07-14',
    status: 'done',
    parent: null,
    created_at: '2026-07-11T00:00:00',
    updated_at: '2026-07-11T00:00:00',
  },
]

describe('DayDetailModal', () => {
  it('lists every task for the day with toggle, edit, and delete available', () => {
    render(
      <DayDetailModal
        date="2026-07-14"
        tasks={tasks}
        onToggle={vi.fn()}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
        onClose={vi.fn()}
      />,
    )

    expect(screen.getByText('Buy groceries')).toBeInTheDocument()
    expect(screen.getByText('Walk the dog')).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: 'Buy groceries' })).not.toBeChecked()
    expect(screen.getByRole('checkbox', { name: 'Walk the dog' })).toBeChecked()
    expect(screen.getByRole('button', { name: 'Edit Buy groceries' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete Walk the dog' })).toBeInTheDocument()
  })

  it('calls onClose when the close control is activated', async () => {
    const onClose = vi.fn()
    render(
      <DayDetailModal
        date="2026-07-14"
        tasks={tasks}
        onToggle={vi.fn()}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
        onClose={onClose}
      />,
    )

    await userEvent.click(screen.getByRole('button', { name: /close/i }))

    expect(onClose).toHaveBeenCalled()
  })
})
