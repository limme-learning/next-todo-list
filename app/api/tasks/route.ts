import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

import { createTaskRaw, delay, listTasksRaw } from "@/lib/store"
import { revalidateTag } from "next/cache"

export async function GET(request: NextRequest) {
  await delay(150)
  const status = request.nextUrl.searchParams.get("status")
  const sort = request.nextUrl.searchParams.get("sort")
  const tasks = listTasksRaw({
    status: status === "todo" || status === "doing" || status === "done" ? status : "all",
    sort: sort === "priority" ? "priority" : "created",
  })
  return NextResponse.json(tasks)
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const title = typeof body?.title === "string" ? body.title.trim() : ""

  if (!title) {
    return NextResponse.json({ error: "title is required" }, { status: 400 })
  }

  const priority =
    body.priority === "low" || body.priority === "high" ? body.priority : "medium"

  const task = createTaskRaw({ title, notes: String(body.notes ?? ""), priority })
  revalidateTag("tasks", "max")

  return NextResponse.json(task, { status: 201 })
}
