import Link from "next/link"
import { cookies } from "next/headers"
import { Suspense } from "react"
import { ClipboardListIcon, HomeIcon, SettingsIcon } from "lucide-react"

import { CommandMenu } from "@/components/command-menu"
import { ThemeToggle } from "@/components/theme-toggle"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { getTasks } from "@/lib/data"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-svh flex-col md:flex-row">
      <aside className="flex shrink-0 flex-col gap-4 border-b p-4 md:w-56 md:border-r md:border-b-0">
        <Link href="/" className="font-heading text-sm font-semibold">
          TaskFlow
        </Link>

        <nav className="flex flex-row gap-1 text-sm md:flex-col">
          <NavLink href="/tasks" icon={<ClipboardListIcon className="size-4" />}>
            Tasks
          </NavLink>
          <NavLink href="/tasks/settings" icon={<SettingsIcon className="size-4" />}>
            Settings
          </NavLink>
          <NavLink href="/" icon={<HomeIcon className="size-4" />}>
            Home
          </NavLink>
        </nav>

        <Separator />

        <Suspense fallback={<Skeleton className="h-4 w-28" />}>
          <ViewerGreeting />
        </Suspense>

        <div className="mt-auto flex items-center justify-between pt-4">
          <ThemeToggle />
          <Suspense fallback={null}>
            <CommandMenuLoader />
          </Suspense>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-6">{children}</main>
    </div>
  )
}

function NavLink({
  href,
  icon,
  children,
}: {
  href: string
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 rounded-md px-2 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
    >
      {icon}
      {children}
    </Link>
  )
}

async function ViewerGreeting() {
  const store = await cookies()
  const role = store.get("role")?.value ?? "guest"

  return (
    <p className="text-xs text-muted-foreground">
      Signed in as <span className="font-medium text-foreground">{role}</span>
      {" · "}
      <span className="font-mono">⌘K</span> to search
    </p>
  )
}

async function CommandMenuLoader() {
  const tasks = await getTasks()
  return <CommandMenu tasks={tasks} />
}
