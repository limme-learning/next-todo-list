"use server"

import { updateTag } from "next/cache"

import {
  bulkDeleteDoneRaw,
  createTaskRaw,
  deleteTaskRaw,
  delay,
  getTaskRaw,
  updateTaskRaw,
} from "@/lib/store"
import type { Task, TaskPriority, TaskStatus } from "@/lib/types"

export type ActionState = {
  status: "idle" | "success" | "error"
  message?: string
  task?: Task
}

const TITLE_MAX = 120

function readPriority(formData: FormData): TaskPriority {
  const value = formData.get("priority")
  return value === "low" || value === "medium" || value === "high" ? value : "medium"
}

export async function createTask(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const title = String(formData.get("title") ?? "").trim()
  const notes = String(formData.get("notes") ?? "").trim()

  if (!title) {
    return { status: "error", message: "Title is required." }
  }
  if (title.length > TITLE_MAX) {
    return { status: "error", message: `Title must be under ${TITLE_MAX} characters.` }
  }

  await delay(200)
  const task = createTaskRaw({ title, notes, priority: readPriority(formData) })
  updateTag("tasks")

  return { status: "success", task }
}

export async function updateTask(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const id = String(formData.get("id") ?? "")
  const title = String(formData.get("title") ?? "").trim()
  const notes = String(formData.get("notes") ?? "").trim()

  if (!getTaskRaw(id)) {
    return { status: "error", message: "Task not found." }
  }
  if (!title) {
    return { status: "error", message: "Title is required." }
  }

  await delay(200)
  const task = updateTaskRaw(id, { title, notes, priority: readPriority(formData) })
  updateTag("tasks")
  updateTag(`task-${id}`)

  return { status: "success", task }
}

export async function toggleTaskStatus(id: string) {
  const task = getTaskRaw(id)
  if (!task) return

  const next: TaskStatus =
    task.status === "todo" ? "doing" : task.status === "doing" ? "done" : "todo"

  await delay(250)
  updateTaskRaw(id, { status: next })
  updateTag("tasks")
  updateTag(`task-${id}`)
}

export async function deleteTask(id: string) {
  await delay(200)
  deleteTaskRaw(id)
  updateTag("tasks")
  updateTag(`task-${id}`)
}

export async function bulkDeleteDone() {
  await delay(300)
  const removed = bulkDeleteDoneRaw()
  updateTag("tasks")
  return removed
}
