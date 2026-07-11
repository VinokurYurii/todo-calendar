export type TaskStatus = 'not_done' | 'done'

export interface Task {
  id: number
  title: string
  date: string // YYYY-MM-DD
  status: TaskStatus
  parent: number | null
  created_at: string
  updated_at: string
}

export interface CreateTaskInput {
  title: string
  date: string
}

export interface UpdateTaskInput {
  title?: string
  date?: string
  status?: TaskStatus
}

const BASE_URL = '/api/tasks/'

async function parseJsonOrThrow(response: Response): Promise<unknown> {
  const body = response.status === 204 ? null : await response.json()
  if (!response.ok) {
    const message =
      body && typeof body === 'object' && 'detail' in body
        ? String((body as { detail: unknown }).detail)
        : JSON.stringify(body)
    throw new Error(message)
  }
  return body
}

export async function listTasks(start: string, end: string): Promise<Task[]> {
  const params = new URLSearchParams({ start, end })
  const response = await fetch(`${BASE_URL}?${params.toString()}`)
  return (await parseJsonOrThrow(response)) as Task[]
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  return (await parseJsonOrThrow(response)) as Task
}

export async function updateTask(id: number, input: UpdateTaskInput): Promise<Task> {
  const response = await fetch(`${BASE_URL}${id}/`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  return (await parseJsonOrThrow(response)) as Task
}

export async function deleteTask(id: number): Promise<void> {
  const response = await fetch(`${BASE_URL}${id}/`, { method: 'DELETE' })
  await parseJsonOrThrow(response)
}
