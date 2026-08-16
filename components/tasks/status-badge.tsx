import { Badge } from "@/components/ui/badge"
import type { TaskStatus } from "@/lib/types"

const LABEL: Record<TaskStatus, string> = {
  todo: "To do",
  doing: "In progress",
  done: "Done",
}

const VARIANT: Record<TaskStatus, "secondary" | "default" | "outline"> = {
  todo: "outline",
  doing: "secondary",
  done: "default",
}

export function StatusBadge({ status }: { status: TaskStatus }) {
  return <Badge variant={VARIANT[status]}>{LABEL[status]}</Badge>
}
