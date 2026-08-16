import { cookies } from "next/headers"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BulkDeleteDone } from "@/components/tasks/bulk-delete-done"

export const metadata = {
  title: "Settings · TaskFlow",
}

export default async function TasksSettingsPage() {
  const role = (await cookies()).get("role")?.value ?? "guest"

  return (
    <div className="mx-auto flex max-w-md flex-col gap-4">
      <div>
        <h1 className="font-heading text-lg font-semibold">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Admin-only actions, guarded by <code className="font-mono">proxy.ts</code>.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Signed in as {role}</CardTitle>
          <CardDescription>
            Set a cookie named <code className="font-mono">role</code> to{" "}
            <code className="font-mono">admin</code> in devtools and reload to unlock this page
            without the redirect.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <BulkDeleteDone />
        </CardContent>
      </Card>
    </div>
  )
}
