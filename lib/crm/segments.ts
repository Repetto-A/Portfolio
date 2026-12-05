import type { SupabaseClient } from "@supabase/supabase-js"

import type { ContactFilters, ExportField, SegmentRow } from "@/lib/crm/types"
import { EXPORT_FIELD_OPTIONS } from "@/lib/crm/types"

type SegmentRecord = Omit<SegmentRow, "filters" | "export_fields"> & {
  filters: ContactFilters
  export_fields: string[]
}

function mapSegment(row: SegmentRecord): SegmentRow {
  const allowed = new Set<string>(EXPORT_FIELD_OPTIONS)
  return {
    ...row,
    filters: row.filters ?? {},
    export_fields: row.export_fields.filter((field): field is ExportField => allowed.has(field)),
  }
}

export async function listSegments(client: SupabaseClient) {
  const { data, error } = await client
    .from("segments")
    .select("*")
    .order("updated_at", { ascending: false })
  if (error) throw error
  return ((data ?? []) as SegmentRecord[]).map(mapSegment)
}

export async function getSegment(client: SupabaseClient, id: string) {
  const { data, error } = await client.from("segments").select("*").eq("id", id).maybeSingle()
  if (error) throw error
  return data ? mapSegment(data as SegmentRecord) : null
}

export async function createSegment(
  client: SupabaseClient,
  input: {
    name: string
    filters: ContactFilters
    exportFields?: ExportField[]
    notionDatabaseId?: string | null
  }
) {
  const { data, error } = await client
    .from("segments")
    .insert({
      name: input.name,
      filters: input.filters,
      export_fields: input.exportFields,
      notion_database_id: input.notionDatabaseId ?? null,
    })
    .select("*")
    .single()
  if (error) throw error
  return mapSegment(data as SegmentRecord)
}

export async function updateSegment(
  client: SupabaseClient,
  id: string,
  input: {
    name?: string
    filters?: ContactFilters
    exportFields?: ExportField[]
    notionDatabaseId?: string | null
    lastExportedAt?: string
    lastExportCount?: number
  }
) {
  const patch: Record<string, unknown> = {}
  if (input.name !== undefined) patch.name = input.name
  if (input.filters !== undefined) patch.filters = input.filters
  if (input.exportFields !== undefined) patch.export_fields = input.exportFields
  if (input.notionDatabaseId !== undefined) patch.notion_database_id = input.notionDatabaseId
  if (input.lastExportedAt !== undefined) patch.last_exported_at = input.lastExportedAt
  if (input.lastExportCount !== undefined) patch.last_export_count = input.lastExportCount
  const { data, error } = await client
    .from("segments")
    .update(patch)
    .eq("id", id)
    .select("*")
    .single()
  if (error) throw error
  return mapSegment(data as SegmentRecord)
}

export async function deleteSegment(client: SupabaseClient, id: string) {
  const { error } = await client.from("segments").delete().eq("id", id)
  if (error) throw error
}

export async function recordSegmentExport(
  client: SupabaseClient,
  input: { segmentId: string; contactId: string; notionDatabaseId: string; notionPageId: string }
) {
  const { error } = await client.from("segment_exports").upsert(
    {
      segment_id: input.segmentId,
      contact_id: input.contactId,
      notion_database_id: input.notionDatabaseId,
      notion_page_id: input.notionPageId,
      exported_at: new Date().toISOString(),
    },
    { onConflict: "segment_id,contact_id,notion_database_id" }
  )
  if (error) throw error
}

export async function getSegmentExportMap(
  client: SupabaseClient,
  segmentId: string,
  notionDatabaseId: string
) {
  const { data, error } = await client
    .from("segment_exports")
    .select("contact_id, notion_page_id")
    .eq("segment_id", segmentId)
    .eq("notion_database_id", notionDatabaseId)
  if (error) throw error
  return new Map(
    (data ?? []).map((row) => [row.contact_id as string, row.notion_page_id as string])
  )
}
