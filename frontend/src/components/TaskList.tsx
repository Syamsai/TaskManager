import type { Task } from '../types'

interface Props {
  tasks: Task[]
  onSelect: (task: Task) => void
  onEdit: (task: Task) => void
  onToggle: (task: Task) => void
  onDelete: (task: Task) => void
  busy: boolean
}

export function TaskList({ tasks, onSelect, onEdit, onToggle, onDelete, busy }: Props) {
  if (tasks.length === 0) return <p className="empty">No tasks to show yet.</p>

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li className="task-card" key={task.id}>
          <div className="task-heading">
            <button type="button" className="task-title" onClick={() => onSelect(task)} disabled={busy}>{task.title}</button>
            <span className={`badge ${task.status}`}>{task.status}</span>
          </div>
          <p className="meta"><span>{task.priority} priority</span>{task.due_date && <span>Due {task.due_date}</span>}</p>
          <div className="actions">
            <button type="button" onClick={() => onToggle(task)} disabled={busy}>{task.status === 'pending' ? 'Complete' : 'Mark pending'}</button>
            <button type="button" onClick={() => onEdit(task)} disabled={busy}>Edit</button>
            <button type="button" className="danger" onClick={() => onDelete(task)} disabled={busy}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  )
}
