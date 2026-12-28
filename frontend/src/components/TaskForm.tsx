import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Task, TaskInput, TaskPriority } from '../types'

interface Props {
  task?: Task
  onSave: (task: TaskInput) => void
  onCancel: () => void
  busy: boolean
}

export function TaskForm({ task, onSave, onCancel, busy }: Props) {
  const [title, setTitle] = useState(task?.title ?? '')
  const [description, setDescription] = useState(task?.description ?? '')
  const [priority, setPriority] = useState<TaskPriority>(task?.priority ?? 'medium')
  const [dueDate, setDueDate] = useState(task?.due_date ?? '')
  const [titleError, setTitleError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!title.trim()) {
      setTitleError('Please enter a title that is not blank.')
      return
    }
    setTitleError('')
    onSave({
      title: title.trim(),
      description: description.trim() || null,
      priority,
      due_date: dueDate || null,
      status: task?.status ?? 'pending',
    })
  }

  return (
    <form className="panel form" onSubmit={handleSubmit} noValidate>
      <div>
        <p className="eyebrow">{task ? 'UPDATE TASK' : 'MAKE A PLAN'}</p>
        <h2>{task ? 'Edit task' : 'Add a task'}</h2>
      </div>
      <label htmlFor="title">Title</label>
      <input id="title" value={title} onChange={(event) => { setTitle(event.target.value); setTitleError('') }} maxLength={200} required aria-invalid={Boolean(titleError)} aria-describedby={titleError ? 'title-error' : undefined} placeholder="What needs to be done?" />
      {titleError && <p className="field-error" id="title-error" role="alert">{titleError}</p>}
      <label htmlFor="description">Description <span>(optional)</span></label>
      <textarea id="description" value={description} onChange={(event) => setDescription(event.target.value)} maxLength={5000} rows={4} placeholder="Add a few details..." />
      <div className="form-row">
        <div>
          <label htmlFor="priority">Priority</label>
          <select id="priority" value={priority} onChange={(event) => setPriority(event.target.value as TaskPriority)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div>
          <label htmlFor="due-date">Due date <span>(optional)</span></label>
          <input id="due-date" type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
        </div>
      </div>
      <div className="actions">
        <button className="primary" type="submit" disabled={busy}>{task ? 'Save changes' : 'Add task'}</button>
        {task && <button type="button" onClick={onCancel} disabled={busy}>Cancel</button>}
      </div>
    </form>
  )
}
