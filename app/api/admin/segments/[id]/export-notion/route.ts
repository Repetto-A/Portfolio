import { NextResponse } from "next/server"

import { listAllMatching } from "@/lib/crm/contacts"
import { isNotionConfigured } from "@/lib/crm/env"
import { jsonError, requireAdmin } from "@/lib/crm/guard"
import {
  buildNotionProperties,
  findNotionPageByCrmId,
  getNotionDatabase,
  resolveSegmentDatabaseId,
  upsertNotionPage,
} from "@/lib/crm/notion"
import {
  getSegment,
  getSegmentExportMap,
  recordSegmentExport,
  updateSegment,
} from "@/lib/crm/segments"
import { getServiceClient } from "@/lib/crm/supabase"

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized
  try {
    if (!isNotionConfigured()) {
      return NextResponse.json({ error: "Falta NOTION_TOKEN." }, { status: 503 })
    }

    const body = (await request.json().catch(() => ({}))) as { notionDatabaseId?: string }
    const client = getServiceClient()
    const segment = await getSegment(client, params.id)
    if (!segment) return NextResponse.json({ error: "No está." }, { status: 404 })

    const databaseId = body.notionDatabaseId?.trim() || resolveSegmentDatabaseId(segment)
    if (!databaseId) {
      return NextResponse.json(
        { error: "Falta el ID de la base de Notion (en el segmento o NOTION_DATABASE_ID)." },
        { status: 400 }
      )
    }

    const contacts = await listAllMatching(client, segment.filters)
    const database = await getNotionDatabase(databaseId)
    const existing = await getSegmentExportMap(client, segment.id, databaseId)
    let created = 0
    let updated = 0

    for (const contact of contacts) {
      const { properties, crmIdPropertyName } = buildNotionProperties(
        database,
        contact,
        segment.export_fields
      )
      let pageId = existing.get(contact.id) ?? null
      if (!pageId && crmIdPropertyName) {
        pageId = await findNotionPageByCrmId(databaseId, crmIdPropertyName, contact.id)
      }
      const wasNew = !pageId
      const notionPageId = await upsertNotionPage({ databaseId, pageId, properties })
      await recordSegmentExport(client, {
        segmentId: segment.id,
        contactId: contact.id,
        notionDatabaseId: databaseId,
        notionPageId,
      })
      if (wasNew) created += 1
      else updated += 1
    }

    await updateSegment(client, segment.id, {
      notionDatabaseId: databaseId,
      lastExportedAt: new Date().toISOString(),
      lastExportCount: contacts.length,
    })

    return NextResponse.json({
      ok: true,
      total: contacts.length,
      created,
      updated,
      databaseId,
    })
  } catch (error) {
    return jsonError(error, "No se pudo exportar a Notion.")
  }
}
