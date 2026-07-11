import { getMonthGrid } from '../lib/calendarGrid'
import type { Task, TaskStatus } from '../api/tasksApi'
import { WeekRow } from './WeekRow'

export interface CalendarGridProps {
  year: number
  month: number // 1-12
  tasksByDate: Map<string, Task[]>
  onCreateTask: (date: string, title: string) => void
  onToggleTask: (task: Task, nextStatus: TaskStatus) => void
  onEditTask: (task: Task, newTitle: string) => void
  onDeleteTask: (task: Task) => void
}

const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export function CalendarGrid({
  year,
  month,
  tasksByDate,
  onCreateTask,
  onToggleTask,
  onEditTask,
  onDeleteTask,
}: CalendarGridProps) {
  const weeks = getMonthGrid(year, month)

  return (
    <table className="calendar-grid">
      <thead>
        <tr>
          {WEEKDAY_LABELS.map((label) => (
            <th key={label}>{label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {weeks.map((week) => (
          <WeekRow
            key={week[0].date}
            days={week}
            tasksByDate={tasksByDate}
            onCreateTask={onCreateTask}
            onToggleTask={onToggleTask}
            onEditTask={onEditTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </tbody>
    </table>
  )
}
