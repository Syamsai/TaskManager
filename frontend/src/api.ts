import axios from 'axios'
import type { Task, TaskInput } from './types'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000',
})

export function errorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) return `${fallback} Check that the backend is running.`
    const detail: unknown = error.response.data?.detail
    if (typeof detail === 'string') return `${fallback} ${detail}`
    if (Array.isArray(detail)) {
      const messages = detail
        .map((item: unknown) => typeof item === 'object' && item !== null && 'msg' in item ? item.msg : null)
        .filter((message): message is string => typeof message === 'string')
      if (messages.length) return `${fallback} ${messages.join('; ')}`
    }
  }
  return fallback
}

export async function fetchTasks(): Promise<Task[]> {
  const response = await api.get<Task[]>('/tasks')
  return response.data
}

export async function fetchTask(id: number): Promise<Task> {
  const response = await api.get<Task>(`/tasks/${id}`)
  return response.data
}

export async function createTask(task: TaskInput): Promise<Task> {
  const response = await api.post<Task>('/tasks', task)
  return response.data
}

export async function updateTask(id: number, task: TaskInput): Promise<Task> {
  const response = await api.put<Task>(`/tasks/${id}`, task)
  return response.data
}

export async function deleteTask(id: number): Promise<void> {
  await api.delete(`/tasks/${id}`)
}
