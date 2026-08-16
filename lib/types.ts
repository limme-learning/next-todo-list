export type TaskStatus = "todo" | "doing" | "done"
export type TaskPriority = "low" | "medium" | "high"

export type Task = {
  id: string
  title: string
  notes: string
  status: TaskStatus
  priority: TaskPriority
  createdAt: number
}

export type TaskSort = "created" | "priority"

export type TaskFilter = {
  status?: TaskStatus | "all"
  sort?: TaskSort
}
