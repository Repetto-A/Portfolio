import { cookies } from "next/headers"
import { NextResponse } from "next/server"

import { CRM_SESSION_COOKIE, isValidSessionToken } from "@/lib/crm/auth"
import { CrmConfigError } from "@/lib/crm/env"

export async function requireAdmin() {
  const token = cookies().get(CRM_SESSION_COOKIE)?.value
  if (!(await isValidSessionToken(token))) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 })
  }
  return null
}

export function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown"
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown"
}

export function jsonError(error: unknown, fallback = "No se pudo completar.") {
  if (error instanceof CrmConfigError) {
    return NextResponse.json({ error: error.message }, { status: 503 })
  }
  console.error(error)
  const message = error instanceof Error ? error.message : fallback
  return NextResponse.json({ error: fallback, detail: message }, { status: 500 })
}

export function isSecureRequest(request: Request) {
  const proto = request.headers.get("x-forwarded-proto")
  if (proto) return proto === "https"
  try {
    return new URL(request.url).protocol === "https:"
  } catch {
    return false
  }
}
