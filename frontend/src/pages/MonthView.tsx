import { useEffect, useMemo, useState } from 'react'
import { CalendarGrid } from '../components/CalendarGrid'
import { useCalendarState } from '../state/calendarState'
import { getMonthGrid, formatMonthLabel } from '../lib/calendarGrid'
import {
  listTasks,
  createTask,
  updateTask,
  deleteTask,
  type Task,
  type TaskStatus,
} from '../api/tasksApi'

export function MonthView() {
  const { year, month, goToPreviousMonth, goToNextMonth } = useCalendarState()
  const [tasks, setTasks] = useState<Task[]>([])

  const weeks = useMemo(() => getMonthGrid(year, month), [year, month])
  const rangeStart = weeks[0][0].date
  const rangeEnd = weeks[weeks.length - 1][6].date

  useEffect(() => {
    let cancelled = false
    listTasks(rangeStart, rangeEnd).then((fetched) => {
      if (!cancelled) setTasks(fetched)
    })
    return () => {
      cancelled = true
    }
  }, [rangeStart, rangeEnd])

  const tasksByDate = useMemo(() => {
    const map = new Map<string, Task[]>()
    for (const task of tasks) {
      const forDay = map.get(task.date) ?? []
      forDay.push(task)
      map.set(task.date, forDay)
    }
    return map
  }, [tasks])

  async function handleCreateTask(date: string, title: string) {
    const created = await createTask({ title, date })
    setTasks((prev) => [...prev, created])
  }

  async function handleToggleTask(task: Task, nextStatus: TaskStatus) {
    const updated = await updateTask(task.id, { status: nextStatus })
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
  }

  async function handleEditTask(task: Task, newTitle: string) {
    const updated = await updateTask(task.id, { title: newTitle })
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
  }

  async function handleDeleteTask(task: Task) {
    await deleteTask(task.id)
    setTasks((prev) => prev.filter((t) => t.id !== task.id))
  }

  return (
    <main className="month-view">
      <header className="month-header">
        <button type="button" onClick={goToPreviousMonth}>
          {'<'}
        </button>
        <h1>{formatMonthLabel(year, month)}</h1>
        <button type="button" onClick={goToNextMonth}>
          {'>'}
        </button>
      </header>
      <CalendarGrid
        year={year}
        month={month}
        tasksByDate={tasksByDate}
        onCreateTask={handleCreateTask}
        onToggleTask={handleToggleTask}
        onEditTask={handleEditTask}
        onDeleteTask={handleDeleteTask}
      />
    </main>
  )
}
