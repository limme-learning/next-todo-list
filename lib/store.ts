import "server-only"

import type { Task, TaskFilter } from "@/lib/types"

declare global {
  var __taskflowStore: Task[] | undefined
}

function seed(): Task[] {
  const now = Date.now()
  return [
    {
      id: "1",
      title: "Draft Q3 roadmap",
      notes: "Circulate to eng leads before Friday's planning sync.",
      status: "doing",
      priority: "high",
      createdAt: now - 1000 * 60 * 60 * 24 * 2,
    },
    {
      id: "2",
      title: "Fix flaky checkout test",
      notes: "Intermittent timeout in the payment-confirmation step.",
      status: "todo",
      priority: "high",
      createdAt: now - 1000 * 60 * 60 * 24,
    },
    {
      id: "3",
      title: "Review design system tokens",
      notes: "Compare against the new base-nova palette.",
      status: "todo",
      priority: "medium",
      createdAt: now - 1000 * 60 * 60 * 5,
    },
    {
      id: "4",
      title: "Write onboarding doc",
      notes: "",
      status: "done",
      priority: "low",
      createdAt: now - 1000 * 60 * 60 * 30,
    },
    {
      id: "5",
      title: "Set up staging alerts",
      notes: "Route to #oncall once thresholds are tuned.",
      status: "doing",
      priority: "medium",
      createdAt: now - 1000 * 60 * 45,
    },
  ]
}

function db(): Task[] {
  if (!globalThis.__taskflowStore) {
    globalThis.__taskflowStore = seed()
  }
  return globalThis.__taskflowStore
}

export function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

const PRIORITY_RANK: Record<Task["priority"], number> = {
  high: 0,
  medium: 1,
  low: 2,
}

export function listTasksRaw(filter: TaskFilter = {}): Task[] {
  let tasks = db().slice()

  if (filter.status && filter.status !== "all") {
    tasks = tasks.filter((t) => t.status === filter.status)
  }

  if (filter.sort === "priority") {
    tasks.sort((a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority])
  } else {
    tasks.sort((a, b) => b.createdAt - a.createdAt)
  }

  return tasks
}

export function getTaskRaw(id: string): Task | undefined {
  return db().find((t) => t.id === id)
}

export function createTaskRaw(input: {
  title: string
  notes: string
  priority: Task["priority"]
}): Task {
  const task: Task = {
    id: crypto.randomUUID(),
    title: input.title,
    notes: input.notes,
    status: "todo",
    priority: input.priority,
    createdAt: Date.now(),
  }
  db().unshift(task)
  return task
}

export function updateTaskRaw(
  id: string,
  patch: Partial<Pick<Task, "title" | "notes" | "priority" | "status">>
): Task | undefined {
  const task = getTaskRaw(id)
  if (!task) return undefined
  Object.assign(task, patch)
  return task
}

export function deleteTaskRaw(id: string): boolean {
  const tasks = db()
  const index = tasks.findIndex((t) => t.id === id)
  if (index === -1) return false
  tasks.splice(index, 1)
  return true
}

export function bulkDeleteDoneRaw(): number {
  const tasks = db()
  const before = tasks.length
  const remaining = tasks.filter((t) => t.status !== "done")
  tasks.length = 0
  tasks.push(...remaining)
  return before - remaining.length
}
