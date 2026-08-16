import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function proxy(request: NextRequest) {
  const role = request.cookies.get("role")?.value

  if (request.nextUrl.pathname.startsWith("/tasks/settings") && role !== "admin") {
    const url = new URL("/tasks", request.url)
    url.searchParams.set("denied", "1")
    return NextResponse.redirect(url)
  }

  const response = NextResponse.next()
  response.headers.set("x-request-time", new Date().toISOString())
  return response
}

export const config = {
  matcher: "/tasks/:path*",
}
