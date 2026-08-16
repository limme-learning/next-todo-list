import { Badge } from "@/components/ui/badge"
import type { TaskPriority } from "@/lib/types"

const LABEL: Record<TaskPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
}

const VARIANT: Record<TaskPriority, "outline" | "secondary" | "destructive"> = {
  low: "outline",
  medium: "secondary",
  high: "destructive",
}

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  return <Badge variant={VARIANT[priority]}>{LABEL[priority]}</Badge>
}
