"use client"

import { useRouter } from "next/navigation"

import { RouteDialog } from "@/components/route-dialog"
import { TaskForm } from "@/components/tasks/task-form"

export default function InterceptedNewTask() {
  const router = useRouter()

  return (
    <RouteDialog title="New task" description="Add a task to the board.">
      <TaskForm
        onSuccess={(task) => {
          router.replace(`/tasks/${task.id}`)
        }}
      />
    </RouteDialog>
  )
}
