"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { PlusIcon, SearchIcon } from "lucide-react"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { PriorityBadge } from "@/components/tasks/priority-badge"
import { StatusBadge } from "@/components/tasks/status-badge"
import type { Task } from "@/lib/types"

export function CommandMenu({ tasks }: { tasks: Task[] }) {
  const [open, setOpen] = React.useState(false)
  const router = useRouter()

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((value) => !value)
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  function go(path: string) {
    setOpen(false)
    router.push(path)
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title="Task search"
      description="Jump to a task or action"
    >
      <CommandInput placeholder="Search tasks..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Actions">
          <CommandItem onSelect={() => go("/tasks/new")}>
            <PlusIcon /> New task
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading="Tasks">
          {tasks.map((task) => (
            <CommandItem key={task.id} onSelect={() => go(`/tasks/${task.id}`)}>
              <SearchIcon />
              <span className="flex-1 truncate">{task.title}</span>
              <PriorityBadge priority={task.priority} />
              <StatusBadge status={task.status} />
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
