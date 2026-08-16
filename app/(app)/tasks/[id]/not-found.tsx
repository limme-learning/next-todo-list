import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function TaskNotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-start gap-3 rounded-lg border border-dashed p-8">
      <p className="font-medium">Task not found</p>
      <p className="text-sm text-muted-foreground">
        It may have been deleted, or the link is out of date.
      </p>
      <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/tasks" />}>
        Back to tasks
      </Button>
    </div>
  )
}
