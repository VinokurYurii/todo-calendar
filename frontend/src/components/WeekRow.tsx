import type { CalendarDay } from '../lib/calendarGrid'
import type { Task, TaskStatus } from '../api/tasksApi'
import { DayCell } from './DayCell'

export interface WeekRowProps {
  days: CalendarDay[]
  tasksByDate: Map<string, Task[]>
  onCreateTask: (date: string, title: string) => void
  onToggleTask: (task: Task, nextStatus: TaskStatus) => void
  onEditTask: (task: Task, newTitle: string) => void
  onDeleteTask: (task: Task) => void
}

export function WeekRow({
  days,
  tasksByDate,
  onCreateTask,
  onToggleTask,
  onEditTask,
  onDeleteTask,
}: WeekRowProps) {
  return (
    <tr>
      {days.map((day) => (
        <DayCell
          key={day.date}
          day={day}
          tasks={tasksByDate.get(day.date) ?? []}
          onCreateTask={onCreateTask}
          onToggleTask={onToggleTask}
          onEditTask={onEditTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </tr>
  )
}
