"use client"

import { useRouter } from "next/navigation"
import { startTransition, useOptimistic } from "react"
import { toast } from "sonner"

import { deleteTask, toggleTaskStatus } from "@/lib/actions"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { DeleteTaskDialog } from "@/components/tasks/delete-task-dialog"
import { StatusBadge } from "@/components/tasks/status-badge"
import { TaskForm } from "@/components/tasks/task-form"
import type { Task, TaskStatus } from "@/lib/types"

function nextStatus(status: TaskStatus): TaskStatus {
  return status === "todo" ? "doing" : status === "doing" ? "done" : "todo"
}

export function TaskDetailContent({
  task,
  onClose,
}: {
  task: Task
  onClose?: () => void
}) {
  const router = useRouter()
  const [optimisticTask, applyOptimistic] = useOptimistic<Task, void>(
    task,
    (state) => ({ ...state, status: nextStatus(state.status) })
  )

  function handleAdvance() {
    startTransition(async () => {
      applyOptimistic()
      await toggleTaskStatus(task.id)
      router.refresh()
    })
  }

  function handleDelete() {
    startTransition(async () => {
      await deleteTask(task.id)
      toast.success("Task deleted", { description: task.title })
      onClose?.()
      router.push("/tasks")
      router.refresh()
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <button type="button" onClick={handleAdvance}>
          <StatusBadge status={optimisticTask.status} />
        </button>
        <DeleteTaskDialog
          title={task.title}
          onConfirm={handleDelete}
          trigger={
            <Button variant="destructive" size="sm">
              Delete
            </Button>
          }
        />
      </div>

      <Separator />

      <TaskForm
        task={task}
        onSuccess={() => {
          router.refresh()
        }}
      />
    </div>
  )
}
