import { NextResponse } from "next/server"

import { listContacts, upsertContact } from "@/lib/crm/contacts"
import { parseFiltersFromSearchParams } from "@/lib/crm/filters"
import { jsonError, requireAdmin } from "@/lib/crm/guard"
import { getServiceClient } from "@/lib/crm/supabase"
import { contactWriteSchema, firstZodError } from "@/lib/crm/validation"

export async function GET(request: Request) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized
  try {
    const url = new URL(request.url)
    const filters = parseFiltersFromSearchParams(url.searchParams)
    const page = Math.max(0, Number(url.searchParams.get("page") ?? "0") || 0)
    const pageSize = Math.min(
      100,
      Math.max(1, Number(url.searchParams.get("pageSize") ?? "50") || 50)
    )
    const result = await listContacts(getServiceClient(), filters, { page, pageSize })
    return NextResponse.json(result)
  } catch (error) {
    return jsonError(error, "No se pudieron listar los contactos.")
  }
}

export async function POST(request: Request) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized
  try {
    const body = await request.json()
    const parsed = contactWriteSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: firstZodError(parsed.error) }, { status: 400 })
    }
    const contact = await upsertContact(getServiceClient(), parsed.data, {
      source: parsed.data.source ?? "manual",
      replaceTags: Boolean(parsed.data.tagNames),
    })
    return NextResponse.json({ contact })
  } catch (error) {
    return jsonError(error, "No se pudo guardar el contacto.")
  }
}
