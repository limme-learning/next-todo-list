import { notFound } from "next/navigation"
import { Suspense } from "react"

import { RouteDialog } from "@/components/route-dialog"
import { Skeleton } from "@/components/ui/skeleton"
import { RequestId } from "@/components/tasks/request-id"
import { TaskDetailContent } from "@/components/tasks/task-detail-content"
import { getTask } from "@/lib/data"

export default function InterceptedTaskDetail({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  return (
    <RouteDialog title="Task">
      <Suspense fallback={<TaskDetailSkeleton />}>
        <TaskDetailBody params={params} />
      </Suspense>
    </RouteDialog>
  )
}

async function TaskDetailBody({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const task = await getTask(id)

  if (!task) {
    notFound()
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <p className="font-heading text-base font-medium">{task.title}</p>
        <Suspense fallback={<Skeleton className="h-5 w-16" />}>
          <RequestId />
        </Suspense>
      </div>
      <TaskDetailContent task={task} />
    </div>
  )
}

function TaskDetailSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-5 w-16" />
      </div>
      <Skeleton className="h-8 w-24" />
      <Skeleton className="h-9 w-full" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-9 w-full" />
    </div>
  )
}
