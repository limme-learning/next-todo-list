import Link from "next/link"

import { Button } from "@/components/ui/button"

export const metadata = {
  title: "About · TaskFlow",
  description: "What this example app demonstrates.",
}

const FEATURES = [
  { title: "Route groups", detail: "(app) isolates the dashboard shell from marketing pages." },
  { title: "Parallel routes", detail: "/tasks renders @stats and @modal alongside the list." },
  {
    title: "Intercepting routes",
    detail: "Opening a task from the list shows a modal; direct links render the full page.",
  },
  { title: "Cache Components", detail: "'use cache', cacheLife and cacheTag drive the data layer." },
  { title: "Server Actions", detail: "Create/update/delete/toggle mutate data and call updateTag." },
  { title: "Route Handlers", detail: "/api/tasks exposes the same data over plain REST." },
  { title: "proxy.ts", detail: "Guards /tasks/settings behind a role cookie." },
]

export default function AboutPage() {
  return (
    <div className="mx-auto flex min-h-svh max-w-xl flex-col justify-center gap-6 p-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold">About this build</h1>
        <p className="text-sm text-muted-foreground">
          This page is fully static — no data fetching, no cache tags, prerendered once.
        </p>
      </div>

      <ul className="flex flex-col gap-3">
        {FEATURES.map((feature) => (
          <li key={feature.title} className="rounded-lg border p-3">
            <p className="text-sm font-medium">{feature.title}</p>
            <p className="text-sm text-muted-foreground">{feature.detail}</p>
          </li>
        ))}
      </ul>

      <Button variant="outline" nativeButton={false} render={<Link href="/tasks" />} className="self-start">
        Open tasks
      </Button>
    </div>
  )
}
