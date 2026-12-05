import { NextResponse } from "next/server"

import { listAllMatching } from "@/lib/crm/contacts"
import { contactsToCsv } from "@/lib/crm/csv"
import { parseExportFields, parseFiltersFromSearchParams } from "@/lib/crm/filters"
import { jsonError, requireAdmin } from "@/lib/crm/guard"
import { getServiceClient } from "@/lib/crm/supabase"

export async function GET(request: Request) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized
  try {
    const url = new URL(request.url)
    const filters = parseFiltersFromSearchParams(url.searchParams)
    const fields = parseExportFields(url.searchParams.get("fields"))
    const contacts = await listAllMatching(getServiceClient(), filters)
    const csv = contactsToCsv(contacts, fields)
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="contactos.csv"`,
      },
    })
  } catch (error) {
    return jsonError(error, "No se pudo exportar.")
  }
}
