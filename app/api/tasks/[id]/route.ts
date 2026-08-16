import { revalidateTag } from "next/cache"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

import { deleteTaskRaw, delay, getTaskRaw, updateTaskRaw } from "@/lib/store"

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  await delay(100)
  const task = getTaskRaw((await params).id)
  if (!task) {
    return NextResponse.json({ error: "not found" }, { status: 404 })
  }
  return NextResponse.json(task)
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json().catch(() => ({}))
  const task = updateTaskRaw(id, body)

  if (!task) {
    return NextResponse.json({ error: "not found" }, { status: 404 })
  }

  revalidateTag("tasks", "max")
  revalidateTag(`task-${id}`, "max")
  return NextResponse.json(task)
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const removed = deleteTaskRaw(id)

  if (!removed) {
    return NextResponse.json({ error: "not found" }, { status: 404 })
  }

  revalidateTag("tasks", "max")
  revalidateTag(`task-${id}`, "max")
  return new NextResponse(null, { status: 204 })
}
