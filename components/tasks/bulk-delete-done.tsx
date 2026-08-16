"use client"

import { useRouter } from "next/navigation"
import { startTransition, useState } from "react"
import { toast } from "sonner"

import { bulkDeleteDone } from "@/lib/actions"
import { Button } from "@/components/ui/button"

export function BulkDeleteDone() {
  const [pending, setPending] = useState(false)
  const router = useRouter()

  function handleClick() {
    setPending(true)
    startTransition(async () => {
      const removed = await bulkDeleteDone()
      setPending(false)
      toast.success(`Removed ${removed} completed task${removed === 1 ? "" : "s"}.`)
      router.refresh()
    })
  }

  return (
    <Button variant="destructive" onClick={handleClick} disabled={pending}>
      {pending ? "Clearing..." : "Clear all done tasks"}
    </Button>
  )
}
