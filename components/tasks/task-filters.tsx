"use client"

import { useRouter } from "next/navigation"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { TaskFilter } from "@/lib/types"

const STATUS_TABS: { value: NonNullable<TaskFilter["status"]>; label: string }[] = [
  { value: "all", label: "All" },
  { value: "todo", label: "To do" },
  { value: "doing", label: "In progress" },
  { value: "done", label: "Done" },
]

export function TaskFilters({ status, sort }: TaskFilter) {
  const router = useRouter()

  function update(next: Partial<TaskFilter>) {
    const params = new URLSearchParams()
    const nextStatus = next.status ?? status ?? "all"
    const nextSort = next.sort ?? sort ?? "created"
    if (nextStatus !== "all") params.set("status", nextStatus)
    if (nextSort !== "created") params.set("sort", nextSort)
    const query = params.toString()
    router.push(`/tasks${query ? `?${query}` : ""}`)
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Tabs value={status ?? "all"} onValueChange={(value) => update({ status: value as TaskFilter["status"] })}>
        <TabsList>
          {STATUS_TABS.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <Select value={sort ?? "created"} onValueChange={(value) => update({ sort: value as TaskFilter["sort"] })}>
        <SelectTrigger size="sm" className="min-w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="created">Newest first</SelectItem>
          <SelectItem value="priority">By priority</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
