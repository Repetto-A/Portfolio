import { NextResponse } from "next/server"

import { isAdminConfigured, isNotionConfigured, isSupabaseConfigured } from "@/lib/crm/env"
import { requireAdmin } from "@/lib/crm/guard"

export async function GET() {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized
  return NextResponse.json({
    ok: true,
    supabase: isSupabaseConfigured(),
    notion: isNotionConfigured(),
    admin: isAdminConfigured(),
  })
}
