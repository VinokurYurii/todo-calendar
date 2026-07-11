import { describe, expect, it, vi, beforeEach } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import * as tasksApi from '../../src/api/tasksApi'
import type { Task } from '../../src/api/tasksApi'
import { MonthView } from '../../src/pages/MonthView'
import { formatDate } from '../../src/lib/calendarGrid'

vi.mock('../../src/api/tasksApi', async () => {
  const actual = await vi.importActual<typeof tasksApi>('../../src/api/tasksApi')
  return { ...actual, listTasks: vi.fn(), createTask: vi.fn() }
})

const mockedListTasks = vi.mocked(tasksApi.listTasks)
const mockedCreateTask = vi.mocked(tasksApi.createTask)

const today = formatDate(new Date())

function getTodayCell() {
  const cell = document.querySelector(`[data-date="${today}"]`)
  if (!cell) throw new Error(`No day cell found for ${today}`)
  return cell as HTMLElement
}

describe('Adding a task to a day', () => {
  beforeEach(() => {
    mockedListTasks.mockResolvedValue([])
  })

  it('adds a task to the day cell after submitting the form', async () => {
    render(<MonthView />)
    await screen.findByText(/\d{4}/) // wait for grid to render

    const createdTask: Task = {
      id: 1,
      title: 'Buy groceries',
      date: today,
      status: 'not_done',
      parent: null,
      created_at: '2026-07-11T00:00:00',
      updated_at: '2026-07-11T00:00:00',
    }
    mockedCreateTask.mockResolvedValue(createdTask)

    const cell = getTodayCell()
    await userEvent.click(within(cell).getByRole('button', { name: `Add task on ${today}` }))
    await userEvent.type(within(cell).getByRole('textbox'), 'Buy groceries')
    await userEvent.click(within(cell).getByRole('button', { name: /add/i }))

    expect(mockedCreateTask).toHaveBeenCalledWith({ title: 'Buy groceries', date: today })
    expect(await within(cell).findByText('Buy groceries')).toBeInTheDocument()
  })

  it('does not call the API when the title is blank', async () => {
    render(<MonthView />)
    await screen.findByText(/\d{4}/)

    const cell = getTodayCell()
    await userEvent.click(within(cell).getByRole('button', { name: `Add task on ${today}` }))
    await userEvent.click(within(cell).getByRole('button', { name: /add/i }))

    expect(mockedCreateTask).not.toHaveBeenCalled()
    expect(within(cell).getByText(/title is required/i)).toBeInTheDocument()
  })
})
