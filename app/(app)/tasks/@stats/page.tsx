import { Suspense } from "react"

import { Skeleton } from "@/components/ui/skeleton"
import { TaskStatsPanel } from "@/components/tasks/task-stats-panel"

export default function StatsSlot() {
  return (
    <Suspense fallback={<Skeleton className="h-40 w-full" />}>
      <TaskStatsPanel />
    </Suspense>
  )
}
