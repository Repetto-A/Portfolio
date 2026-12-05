import { cookies } from "next/headers"
import { NextResponse } from "next/server"

import {
  CRM_SESSION_COOKIE,
  createSessionToken,
  sessionCookieOptions,
  verifyAdminPassword,
} from "@/lib/crm/auth"
import { isAdminConfigured } from "@/lib/crm/env"
import { isSecureRequest, jsonError } from "@/lib/crm/guard"

export async function POST(request: Request) {
  try {
    if (!isAdminConfigured()) {
      return NextResponse.json(
        { error: "Falta CRM_ADMIN_PASSWORD en las variables de entorno." },
        { status: 503 }
      )
    }
    const body = (await request.json()) as { password?: string }
    const password = typeof body.password === "string" ? body.password : ""
    if (!(await verifyAdminPassword(password))) {
      return NextResponse.json({ error: "Contraseña incorrecta." }, { status: 401 })
    }
    const token = await createSessionToken()
    cookies().set(CRM_SESSION_COOKIE, token, sessionCookieOptions(isSecureRequest(request)))
    return NextResponse.json({ ok: true })
  } catch (error) {
    return jsonError(error, "No se pudo iniciar sesión.")
  }
}
