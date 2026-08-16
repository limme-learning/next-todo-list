"use client"

import Link from "next/link"
import { startTransition, useOptimistic } from "react"
import { RotateCwIcon } from "lucide-react"
import { toast } from "sonner"

import { deleteTask, toggleTaskStatus } from "@/lib/actions"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { DeleteTaskDialog } from "@/components/tasks/delete-task-dialog"
import { PriorityBadge } from "@/components/tasks/priority-badge"
import { StatusBadge } from "@/components/tasks/status-badge"
import type { Task, TaskStatus } from "@/lib/types"

function nextStatus(status: TaskStatus): TaskStatus {
  return status === "todo" ? "doing" : status === "doing" ? "done" : "todo"
}

type OptimisticAction =
  | { type: "toggle"; id: string }
  | { type: "delete"; id: string }

export function TaskList({ tasks }: { tasks: Task[] }) {
  const [optimisticTasks, applyOptimistic] = useOptimistic(
    tasks,
    (state, action: OptimisticAction) => {
      if (action.type === "toggle") {
        return state.map((t) =>
          t.id === action.id ? { ...t, status: nextStatus(t.status) } : t
        )
      }
      return state.filter((t) => t.id !== action.id)
    }
  )

  function handleToggle(task: Task) {
    startTransition(async () => {
      applyOptimistic({ type: "toggle", id: task.id })
      await toggleTaskStatus(task.id)
    })
  }

  function handleDelete(task: Task) {
    startTransition(async () => {
      applyOptimistic({ type: "delete", id: task.id })
      await deleteTask(task.id)
      toast.success("Task deleted", { description: task.title })
    })
  }

  if (optimisticTasks.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed p-10 text-center text-sm text-muted-foreground">
        <p>No tasks match this filter.</p>
        <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/tasks/new" />}>
          Create a task
        </Button>
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Task</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Priority</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {optimisticTasks.map((task) => (
          <TableRow key={task.id}>
            <TableCell>
              <Link href={`/tasks/${task.id}`} className="font-medium hover:underline">
                {task.title}
              </Link>
              {task.notes && (
                <p className="line-clamp-1 text-xs text-muted-foreground">{task.notes}</p>
              )}
            </TableCell>
            <TableCell>
              <button
                type="button"
                onClick={() => handleToggle(task)}
                className="inline-flex items-center gap-1.5"
                aria-label={`Advance status of ${task.title}`}
              >
                <StatusBadge status={task.status} />
                <RotateCwIcon className="size-3 text-muted-foreground" />
              </button>
            </TableCell>
            <TableCell>
              <PriorityBadge priority={task.priority} />
            </TableCell>
            <TableCell className="text-right">
              <DeleteTaskDialog title={task.title} onConfirm={() => handleDelete(task)} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
