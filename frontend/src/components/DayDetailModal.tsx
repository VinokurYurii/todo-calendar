import type { Task, TaskStatus } from '../api/tasksApi'
import { TaskItem } from './TaskItem'

export interface DayDetailModalProps {
  date: string
  tasks: Task[]
  onToggle: (task: Task, nextStatus: TaskStatus) => void
  onEdit: (task: Task, newTitle: string) => void
  onDelete: (task: Task) => void
  onClose: () => void
}

export function DayDetailModal({ date, tasks, onToggle, onEdit, onDelete, onClose }: DayDetailModalProps) {
  return (
    <div className="day-detail-overlay">
      <div className="day-detail-modal" role="dialog" aria-label={`Tasks for ${date}`}>
        <header>
          <h2>{date}</h2>
          <button type="button" onClick={onClose}>
            Close
          </button>
        </header>
        <ul>
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </ul>
      </div>
    </div>
  )
}
