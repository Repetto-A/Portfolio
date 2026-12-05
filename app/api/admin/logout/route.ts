import { cookies } from "next/headers"
import { NextResponse } from "next/server"

import { CRM_SESSION_COOKIE } from "@/lib/crm/auth"

export async function POST() {
  cookies().delete(CRM_SESSION_COOKIE)
  return NextResponse.json({ ok: true })
}
