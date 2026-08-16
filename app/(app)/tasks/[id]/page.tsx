import { notFound } from "next/navigation"
import { Suspense } from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { RequestId } from "@/components/tasks/request-id"
import { TaskDetailContent } from "@/components/tasks/task-detail-content"
import { getTask } from "@/lib/data"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const task = await getTask((await params).id)
  return { title: task ? `${task.title} · TaskFlow` : "Task not found · TaskFlow" }
}

export default async function TaskDetailPage({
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
    <div className="mx-auto max-w-md">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2">
          <CardTitle>{task.title}</CardTitle>
          <Suspense fallback={<Skeleton className="h-5 w-16" />}>
            <RequestId />
          </Suspense>
        </CardHeader>
        <CardContent>
          <TaskDetailContent task={task} />
        </CardContent>
      </Card>
    </div>
  )
}
