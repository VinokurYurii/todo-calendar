import { describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import * as tasksApi from '../../src/api/tasksApi'
import type { Task } from '../../src/api/tasksApi'
import { MonthView } from '../../src/pages/MonthView'
import { formatDate } from '../../src/lib/calendarGrid'

vi.mock('../../src/api/tasksApi', async () => {
  const actual = await vi.importActual<typeof tasksApi>('../../src/api/tasksApi')
  return { ...actual, listTasks: vi.fn() }
})

const mockedListTasks = vi.mocked(tasksApi.listTasks)

const today = formatDate(new Date())

function makeTasks(count: number): Task[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    title: `Task ${i + 1}`,
    date: today,
    status: 'not_done',
    parent: null,
    created_at: '2026-07-11T00:00:00',
    updated_at: '2026-07-11T00:00:00',
  }))
}

function getTodayCell() {
  const cell = document.querySelector(`[data-date="${today}"]`)
  if (!cell) throw new Error(`No day cell found for ${today}`)
  return cell as HTMLElement
}

describe('Day cell overflow', () => {
  it('shows individual tasks when the count is within the display capacity', async () => {
    mockedListTasks.mockResolvedValue(makeTasks(3))
    render(<MonthView />)

    const cell = getTodayCell()
    expect(await within(cell).findByText('Task 1')).toBeInTheDocument()
    expect(within(cell).getByText('Task 2')).toBeInTheDocument()
    expect(within(cell).getByText('Task 3')).toBeInTheDocument()
    expect(within(cell).queryByRole('button', { name: /\d+ tasks/ })).not.toBeInTheDocument()
  })

  it('shows a count instead of individual tasks when they exceed capacity, and opens a full day view', async () => {
    mockedListTasks.mockResolvedValue(makeTasks(5))
    render(<MonthView />)

    const cell = getTodayCell()
    const overflowButton = await within(cell).findByRole('button', { name: '5 tasks' })
    expect(within(cell).queryByText('Task 1')).not.toBeInTheDocument()

    await userEvent.click(overflowButton)

    const dialog = screen.getByRole('dialog', { name: `Tasks for ${today}` })
    for (let i = 1; i <= 5; i++) {
      expect(within(dialog).getByText(`Task ${i}`)).toBeInTheDocument()
    }
    expect(within(dialog).getByRole('checkbox', { name: 'Task 1' })).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Edit Task 1' })).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Delete Task 1' })).toBeInTheDocument()
  })
})
