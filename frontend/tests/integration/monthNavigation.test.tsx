import { describe, expect, it, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import * as tasksApi from '../../src/api/tasksApi'
import { MonthView } from '../../src/pages/MonthView'
import { formatMonthLabel } from '../../src/lib/calendarGrid'

vi.mock('../../src/api/tasksApi', async () => {
  const actual = await vi.importActual<typeof tasksApi>('../../src/api/tasksApi')
  return { ...actual, listTasks: vi.fn() }
})

const mockedListTasks = vi.mocked(tasksApi.listTasks)

const now = new Date()
const currentLabel = formatMonthLabel(now.getFullYear(), now.getMonth() + 1)
const nextDate = new Date(now.getFullYear(), now.getMonth() + 1, 1)
const nextLabel = formatMonthLabel(nextDate.getFullYear(), nextDate.getMonth() + 1)
const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1)
const prevLabel = formatMonthLabel(prevDate.getFullYear(), prevDate.getMonth() + 1)

describe('MonthView month navigation', () => {
  beforeEach(() => {
    mockedListTasks.mockResolvedValue([])
  })

  it('renders the current month as a grid with a month/year label and nav controls', async () => {
    render(<MonthView />)

    expect(await screen.findByText(currentLabel)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '<' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '>' })).toBeInTheDocument()
    // 5 or 6 week rows, each with 7 day cells
    const rows = screen.getAllByRole('row')
    expect(rows.length).toBeGreaterThanOrEqual(4)
  })

  it('moves to the next month when the next control is activated', async () => {
    render(<MonthView />)
    await screen.findByText(currentLabel)

    await userEvent.click(screen.getByRole('button', { name: '>' }))

    expect(await screen.findByText(nextLabel)).toBeInTheDocument()
  })

  it('moves to the previous month when the previous control is activated', async () => {
    render(<MonthView />)
    await screen.findByText(currentLabel)

    await userEvent.click(screen.getByRole('button', { name: '<' }))

    expect(await screen.findByText(prevLabel)).toBeInTheDocument()
  })

  it('fetches tasks for the newly visible range after navigating', async () => {
    render(<MonthView />)
    await screen.findByText(currentLabel)
    mockedListTasks.mockClear()

    await userEvent.click(screen.getByRole('button', { name: '>' }))

    await waitFor(() => expect(mockedListTasks).toHaveBeenCalled())
    const [start, end] = mockedListTasks.mock.calls[0]
    expect(typeof start).toBe('string')
    expect(typeof end).toBe('string')
    expect(start <= end).toBe(true)
  })
})
