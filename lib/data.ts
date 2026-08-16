import { cacheLife, cacheTag } from "next/cache"

import { delay, getTaskRaw, listTasksRaw } from "@/lib/store"
import type { Task, TaskFilter } from "@/lib/types"

export async function getTasks(filter: TaskFilter = {}): Promise<Task[]> {
  "use cache"
  cacheLife("minutes")
  cacheTag("tasks")

  await delay(400)
  return listTasksRaw(filter)
}

export async function getTask(id: string): Promise<Task | undefined> {
  "use cache"
  cacheLife("minutes")
  cacheTag("tasks")
  cacheTag(`task-${id}`)

  await delay(300)
  return getTaskRaw(id)
}

export type TaskStats = {
  total: number
  todo: number
  doing: number
  done: number
}

export async function getTaskStats(): Promise<TaskStats> {
  "use cache"
  cacheLife("minutes")
  cacheTag("tasks")

  await delay(700)
  const tasks = listTasksRaw()
  return {
    total: tasks.length,
    todo: tasks.filter((t) => t.status === "todo").length,
    doing: tasks.filter((t) => t.status === "doing").length,
    done: tasks.filter((t) => t.status === "done").length,
  }
}
