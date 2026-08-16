import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getTaskStats } from "@/lib/data"

export async function TaskStatsPanel() {
  const stats = await getTaskStats()

  const rows = [
    { label: "To do", value: stats.todo },
    { label: "In progress", value: stats.doing },
    { label: "Done", value: stats.done },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">Overview</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <p className="text-2xl font-semibold">{stats.total}</p>
        <p className="-mt-2 text-xs text-muted-foreground">total tasks</p>
        <div className="flex flex-col gap-1.5 text-sm">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between">
              <span className="text-muted-foreground">{row.label}</span>
              <span className="font-medium">{row.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
