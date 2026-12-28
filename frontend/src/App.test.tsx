import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import * as api from './api'
import type { Task } from './types'

vi.mock('./api', async (importOriginal) => ({
  ...await importOriginal<typeof import('./api')>(),
  fetchTasks: vi.fn(),
  createTask: vi.fn(),
  updateTask: vi.fn(),
  fetchTask: vi.fn(),
  deleteTask: vi.fn(),
}))

const task: Task = {
  id: 1,
  title: 'Learn FastAPI',
  description: null,
  status: 'pending',
  priority: 'medium',
  due_date: null,
  created_at: '2026-01-01T00:00:00Z',
}

beforeEach(() => {
  vi.resetAllMocks()
})

afterEach(() => {
  cleanup()
})

describe('task interface', () => {
  it('shows loading and allows retry after a load failure', async () => {
    vi.mocked(api.fetchTasks).mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce([])
    render(<App />)
    expect(screen.getByRole('status').textContent).toContain('Loading')
    expect((await screen.findByRole('alert')).textContent).toContain('Could not load tasks')
    expect(screen.queryByLabelText('Task statistics')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }))
    expect(await screen.findByText('No tasks to show yet.')).toBeTruthy()
    expect(api.fetchTasks).toHaveBeenCalledTimes(2)
  })

  it('rejects blank titles and preserves input when saving fails', async () => {
    vi.mocked(api.fetchTasks).mockResolvedValue([])
    vi.mocked(api.createTask).mockRejectedValue({
      isAxiosError: true,
      response: { data: { detail: 'The server rejected this task.' } },
    })
    render(<App />)
    await screen.findByText('No tasks to show yet.')
    const title = screen.getByLabelText('Title') as HTMLInputElement
    fireEvent.change(title, { target: { value: '   ' } })
    fireEvent.click(screen.getByRole('button', { name: 'Add task' }))
    expect(screen.getByText('Please enter a title that is not blank.')).toBeTruthy()
    expect(api.createTask).not.toHaveBeenCalled()
    fireEvent.change(title, { target: { value: 'Learn FastAPI' } })
    fireEvent.click(screen.getByRole('button', { name: 'Add task' }))
    expect((await screen.findByRole('alert')).textContent).toContain('Could not save the task')
    expect(screen.getByRole('alert').textContent).toContain('The server rejected this task.')
    expect(title.value).toBe('Learn FastAPI')
  })

  it('creates tasks and filters without changing overall statistics', async () => {
    vi.mocked(api.fetchTasks).mockResolvedValue([])
    vi.mocked(api.createTask).mockResolvedValue(task)
    vi.mocked(api.updateTask).mockResolvedValue({ ...task, status: 'completed' })
    render(<App />)
    await screen.findByText('No tasks to show yet.')
    fireEvent.change(screen.getByLabelText('Title'), { target: { value: task.title } })
    fireEvent.click(screen.getByRole('button', { name: 'Add task' }))
    await screen.findByRole('button', { name: task.title })
    fireEvent.click(screen.getByRole('button', { name: 'Complete' }))
    await waitFor(() => expect(api.updateTask).toHaveBeenCalled())
    await screen.findByRole('button', { name: 'Mark pending' })
    fireEvent.change(screen.getByLabelText('Status'), { target: { value: 'pending' } })
    expect(screen.queryByRole('button', { name: task.title })).toBeNull()
    expect(screen.getByLabelText('Task statistics').textContent).toContain('Completed1')
    expect(screen.getByLabelText('Task statistics').textContent).toContain('Total1')
  })
})
