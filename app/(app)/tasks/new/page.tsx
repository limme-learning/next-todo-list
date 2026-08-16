"use client"

import { useRouter } from "next/navigation"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TaskForm } from "@/components/tasks/task-form"

export default function NewTaskPage() {
  const router = useRouter()

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>New task</CardTitle>
        </CardHeader>
        <CardContent>
          <TaskForm
            onSuccess={(task) => {
              router.push(`/tasks/${task.id}`)
            }}
          />
        </CardContent>
      </Card>
    </div>
  )
}
