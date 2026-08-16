import Link from "next/link"
import { PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { TaskFilters } from "@/components/tasks/task-filters"
import { TaskList } from "@/components/tasks/task-list"
import { getTasks } from "@/lib/data"
import type { TaskFilter } from "@/lib/types"

export const metadata = {
  title: "Tasks · TaskFlow",
}

function readFilter(searchParams: {
  [key: string]: string | string[] | undefined
}): TaskFilter {
  const status = searchParams.status
  const sort = searchParams.sort
  return {
    status: status === "todo" || status === "doing" || status === "done" ? status : "all",
    sort: sort === "priority" ? "priority" : "created",
  }
}

export default async function TasksPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const filter = readFilter(await searchParams)
  const tasks = await getTasks(filter)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-lg font-semibold">Tasks</h1>
          <p className="text-sm text-muted-foreground">
            Everything your team is working on.
          </p>
        </div>
        <Button nativeButton={false} render={<Link href="/tasks/new" />}>
          <PlusIcon /> New task
        </Button>
      </div>

      <TaskFilters status={filter.status} sort={filter.sort} />
      <TaskList tasks={tasks} />
    </div>
  )
}
