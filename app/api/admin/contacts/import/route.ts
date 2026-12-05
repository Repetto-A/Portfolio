import { NextResponse } from "next/server"

import { upsertContact } from "@/lib/crm/contacts"
import { csvToContacts } from "@/lib/crm/csv"
import { jsonError, requireAdmin } from "@/lib/crm/guard"
import { getServiceClient } from "@/lib/crm/supabase"

export async function POST(request: Request) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized
  try {
    const contentType = request.headers.get("content-type") ?? ""
    let csv = ""
    let eventSlug: string | undefined
    let defaultTags: string[] = []

    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData()
      const file = form.get("file")
      if (file instanceof File) {
        csv = await file.text()
      } else if (typeof form.get("csv") === "string") {
        csv = String(form.get("csv"))
      }
      eventSlug =
        typeof form.get("eventSlug") === "string" ? String(form.get("eventSlug")) : undefined
      const tags = form.get("tags")
      if (typeof tags === "string" && tags.trim()) {
        defaultTags = tags
          .split(/[;,]/)
          .map((tag) => tag.trim())
          .filter(Boolean)
      }
    } else {
      const body = (await request.json()) as { csv?: string; eventSlug?: string; tags?: string[] }
      csv = body.csv ?? ""
      eventSlug = body.eventSlug
      defaultTags = body.tags ?? []
    }

    const rows = csvToContacts(csv)
    if (rows.length === 0) {
      return NextResponse.json({ error: "El CSV no tiene filas válidas." }, { status: 400 })
    }

    const client = getServiceClient()
    let imported = 0
    const errors: string[] = []
    for (const row of rows) {
      try {
        await upsertContact(
          client,
          {
            ...row,
            eventSlug: row.eventSlug || eventSlug,
            tagNames: [...(row.tagNames ?? []), ...defaultTags],
            source: "import",
          },
          { source: "import", replaceTags: false }
        )
        imported += 1
      } catch (error) {
        errors.push(error instanceof Error ? error.message : "Fila inválida")
      }
    }

    return NextResponse.json({ imported, total: rows.length, errors: errors.slice(0, 20) })
  } catch (error) {
    return jsonError(error, "No se pudo importar el CSV.")
  }
}
