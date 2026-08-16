import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 text-center">
      <div className="flex max-w-lg flex-col gap-3">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Next.js 16 feature showcase
        </p>
        <h1 className="font-heading text-3xl font-semibold text-balance">TaskFlow</h1>
        <p className="text-sm text-muted-foreground text-balance">
          A small task manager built to exercise App Router routing, Cache Components/PPR,
          Server Actions, Route Handlers, and shadcn/ui end to end.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Button size="lg" nativeButton={false} render={<Link href="/tasks" />}>
          Open tasks <ArrowRightIcon />
        </Button>
        <Button size="lg" variant="outline" nativeButton={false} render={<Link href="/about" />}>
          About this build
        </Button>
      </div>
      <p className="font-mono text-xs text-muted-foreground">
        Press <kbd>d</kbd> to toggle dark mode
      </p>
    </div>
  )
}
