import { useState } from 'react'
import type { CalendarDay } from '../lib/calendarGrid'
import { isToday } from '../lib/calendarGrid'
import type { Task, TaskStatus } from '../api/tasksApi'
import { TaskForm } from './TaskForm'
import { TaskItem } from './TaskItem'
import { DayDetailModal } from './DayDetailModal'

const MAX_VISIBLE_TASKS = 3

export interface DayCellProps {
  day: CalendarDay
  tasks: Task[]
  onCreateTask: (date: string, title: string) => void
  onToggleTask: (task: Task, nextStatus: TaskStatus) => void
  onEditTask: (task: Task, newTitle: string) => void
  onDeleteTask: (task: Task) => void
}

export function DayCell({
  day,
  tasks,
  onCreateTask,
  onToggleTask,
  onEditTask,
  onDeleteTask,
}: DayCellProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [isDayOpen, setIsDayOpen] = useState(false)
  const dayNumber = Number(day.date.split('-')[2])
  const isOverflowing = tasks.length > MAX_VISIBLE_TASKS

  function handleSubmit(title: string) {
    onCreateTask(day.date, title)
    setIsAdding(false)
  }

  return (
    <td
      className="day-cell"
      data-date={day.date}
      data-current-month={day.isCurrentMonth}
      data-today={isToday(day.date)}
    >
      <div className="day-cell-header">
        <span className="day-number">{dayNumber}</span>
        {!isAdding && (
          <button type="button" aria-label={`Add task on ${day.date}`} onClick={() => setIsAdding(true)}>
            +
          </button>
        )}
      </div>

      {isOverflowing ? (
        <button type="button" className="day-overflow" onClick={() => setIsDayOpen(true)}>
          {tasks.length} tasks
        </button>
      ) : (
        <ul className="day-tasks">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggleTask}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
            />
          ))}
        </ul>
      )}

      {isAdding && <TaskForm onSubmit={handleSubmit} onCancel={() => setIsAdding(false)} />}

      {isDayOpen && (
        <DayDetailModal
          date={day.date}
          tasks={tasks}
          onToggle={onToggleTask}
          onEdit={onEditTask}
          onDelete={onDeleteTask}
          onClose={() => setIsDayOpen(false)}
        />
      )}
    </td>
  )
}
