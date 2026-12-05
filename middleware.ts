import { type NextRequest, NextResponse } from "next/server"

import { CRM_SESSION_COOKIE, isValidSessionToken } from "@/lib/crm/auth"

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (pathname === "/admin/login" || pathname.startsWith("/admin/login/")) {
    return NextResponse.next()
  }

  const token = request.cookies.get(CRM_SESSION_COOKIE)?.value
  if (await isValidSessionToken(token)) {
    return NextResponse.next()
  }

  const login = request.nextUrl.clone()
  login.pathname = "/admin/login"
  login.search = ""
  if (pathname !== "/admin") {
    login.searchParams.set("next", pathname)
  }
  return NextResponse.redirect(login)
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
}
