"use client"

import { useRouter } from "next/navigation"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export function RouteDialog({
  title,
  description,
  children,
}: {
  title: string
  description?: React.ReactNode
  children: React.ReactNode
}) {
  const router = useRouter()

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        // Navigating back to this same intercepted route a second time can
        // reuse the same @modal component instance instead of remounting
        // it, so an uncontrolled `defaultOpen` would stay closed forever.
        // Keeping `open` always true while this component is mounted (it
        // unmounts via @modal/default.tsx when not shown) sidesteps that.
        if (!open) router.back()
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  )
}
