import { connection } from "next/server"

import { Badge } from "@/components/ui/badge"

export async function RequestId() {
  await connection()
  const id = crypto.randomUUID().slice(0, 8)

  return (
    <Badge variant="outline" className="font-mono">
      req_{id}
    </Badge>
  )
}
