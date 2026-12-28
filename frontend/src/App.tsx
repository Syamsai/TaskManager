import { useEffect, useState } from 'react'
import { createTask, deleteTask, errorMessage, fetchTask, fetchTasks, updateTask } from './api'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import { TaskStats } from './components/TaskStats'
import type { Task, TaskInput, TaskStatus } from './types'
import './App.css'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [editing, setEditing] = useState<Task>()
  const [selected, setSelected] = useState<Task>()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadFailed, setLoadFailed] = useState(false)
  const [loadAttempt, setLoadAttempt] = useState(0)
  const [busy, setBusy] = useState(false)
  const [formVersion, setFormVersion] = useState(0)
  const [filter, setFilter] = useState<TaskStatus | 'all'>('all')

  useEffect(() => {
    let active = true
    fetchTasks().then((items) => {
      if (active) setTasks(items)
    }).catch((failure: unknown) => {
      if (active) {
        setLoadFailed(true)
        setError(errorMessage(failure, 'Could not load tasks.'))
      }
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [loadAttempt])

  function retryLoading() {
    setError('')
    setLoadFailed(false)
    setLoading(true)
    setLoadAttempt((current) => current + 1)
  }

  async function saveTask(input: TaskInput) {
    setBusy(true)
    setError('')
    try {
      if (editing) {
        const updated = await updateTask(editing.id, input)
        setTasks((current) => current.map((task) => task.id === updated.id ? updated : task))
        setSelected((current) => current?.id === updated.id ? updated : current)
        setEditing(undefined)
      } else {
        const created = await createTask(input)
        setTasks((current) => [created, ...current])
      }
      setFormVersion((current) => current + 1)
    } catch (failure) {
      setError(errorMessage(failure, 'Could not save the task.'))
    } finally {
      setBusy(false)
    }
  }

  async function showTask(task: Task) {
    setBusy(true)
    setError('')
    try {
      setSelected(await fetchTask(task.id))
    } catch (failure) {
      setError(errorMessage(failure, 'Could not load task details.'))
    } finally {
      setBusy(false)
    }
  }

  async function toggleTask(task: Task) {
    setBusy(true)
    setError('')
    try {
      const { title, description, priority, due_date } = task
      const updated = await updateTask(task.id, { title, description, priority, due_date, status: task.status === 'pending' ? 'completed' : 'pending' })
      setTasks((current) => current.map((item) => item.id === updated.id ? updated : item))
      setSelected((current) => current?.id === updated.id ? updated : current)
      setEditing((current) => current?.id === updated.id ? updated : current)
    } catch (failure) {
      setError(errorMessage(failure, 'Could not update the task.'))
    } finally {
      setBusy(false)
    }
  }

  async function removeTask(task: Task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return
    setBusy(true)
    setError('')
    try {
      await deleteTask(task.id)
      setTasks((current) => current.filter((item) => item.id !== task.id))
      setSelected((current) => current?.id === task.id ? undefined : current)
      setEditing((current) => current?.id === task.id ? undefined : current)
    } catch (failure) {
      setError(errorMessage(failure, 'Could not delete the task.'))
    } finally {
      setBusy(false)
    }
  }

  const visibleTasks = filter === 'all' ? tasks : tasks.filter((task) => task.status === filter)

  return (
    <main className="container">
      <header className="page-header"><p className="eyebrow">YOUR WORKSPACE</p><h1>Task manager</h1><p>Keep track of what matters, one task at a time.</p></header>
      {error && <div className="error" role="alert">{error} {loadFailed && <button type="button" onClick={retryLoading}>Retry</button>}</div>}
      {!loading && !loadFailed && <TaskStats tasks={tasks} />}
      <div className="layout">
        <TaskForm key={`${editing?.id ?? 'new'}-${formVersion}`} task={editing} onSave={saveTask} onCancel={() => setEditing(undefined)} busy={busy || loading || loadFailed} />
        <section className="panel">
          <div className="list-header">
            <h2>Your tasks</h2>
            <label htmlFor="status-filter">Status</label>
            <select id="status-filter" value={filter} onChange={(event) => setFilter(event.target.value as TaskStatus | 'all')}>
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          {loading ? <p role="status">Loading tasks...</p> : !loadFailed && <TaskList tasks={visibleTasks} onSelect={showTask} onEdit={setEditing} onToggle={toggleTask} onDelete={removeTask} busy={busy} />}
          {selected && <div className="detail"><h3>{selected.title}</h3><p>{selected.description || 'No description provided.'}</p><p>Status: {selected.status} | Priority: {selected.priority}</p><p>Due: {selected.due_date || 'Not set'}</p><p>Created {new Date(selected.created_at).toLocaleString()}</p><button type="button" onClick={() => setSelected(undefined)}>Close details</button></div>}
        </section>
      </div>
    </main>
  )
}

export default App
