"use client"

import { useActionState, useEffect } from "react"
import { useFormStatus } from "react-dom"
import { toast } from "sonner"

import { createTask, updateTask, type ActionState } from "@/lib/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import type { Task } from "@/lib/types"

const initialState: ActionState = { status: "idle" }

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Saving..." : label}
    </Button>
  )
}

export function TaskForm({
  task,
  onSuccess,
}: {
  task?: Task
  onSuccess?: (task: Task) => void
}) {
  const action = task ? updateTask : createTask
  const [state, formAction] = useActionState(action, initialState)

  useEffect(() => {
    if (state.status === "success" && state.task) {
      toast.success(task ? "Task updated" : "Task created", {
        description: state.task.title,
      })
      onSuccess?.(state.task)
    }
    if (state.status === "error") {
      toast.error(state.message ?? "Something went wrong.")
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {task && <input type="hidden" name="id" value={task.id} />}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          name="title"
          defaultValue={task?.title}
          placeholder="Ship the release notes"
          required
          aria-invalid={state.status === "error" ? true : undefined}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          name="notes"
          defaultValue={task?.notes}
          placeholder="Optional details..."
          rows={3}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label>Priority</Label>
        <RadioGroup name="priority" defaultValue={task?.priority ?? "medium"} className="flex gap-4">
          {(["low", "medium", "high"] as const).map((value) => (
            <label key={value} className="flex items-center gap-1.5 text-sm capitalize">
              <RadioGroupItem value={value} />
              {value}
            </label>
          ))}
        </RadioGroup>
      </div>

      {state.status === "error" && (
        <p className="text-sm text-destructive">{state.message}</p>
      )}

      <SubmitButton label={task ? "Save changes" : "Create task"} />
    </form>
  )
}
