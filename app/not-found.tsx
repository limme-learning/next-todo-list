import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-3 p-6 text-center">
      <p className="font-heading text-2xl font-semibold">404</p>
      <p className="text-sm text-muted-foreground">This page doesn&apos;t exist.</p>
      <Button variant="outline" nativeButton={false} render={<Link href="/" />}>
        Back home
      </Button>
    </div>
  )
}
