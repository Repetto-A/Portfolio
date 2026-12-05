import { NextResponse } from "next/server"

import { listTags } from "@/lib/crm/contacts"
import { jsonError, requireAdmin } from "@/lib/crm/guard"
import { normalizeTagKey, normalizeTagName } from "@/lib/crm/normalize"
import { getServiceClient } from "@/lib/crm/supabase"

export async function GET() {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized
  try {
    return NextResponse.json({ tags: await listTags(getServiceClient()) })
  } catch (error) {
    return jsonError(error, "No se pudieron listar las etiquetas.")
  }
}

export async function POST(request: Request) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized
  try {
    const body = (await request.json()) as { name?: string }
    const name = normalizeTagName(body.name)
    const key = normalizeTagKey(body.name)
    if (!name || !key) {
      return NextResponse.json({ error: "Falta el nombre de la etiqueta." }, { status: 400 })
    }
    const client = getServiceClient()
    const { data, error } = await client
      .from("tags")
      .upsert({ name, name_normalized: key }, { onConflict: "name_normalized" })
      .select("*")
      .single()
    if (error) throw error
    return NextResponse.json({ tag: data })
  } catch (error) {
    return jsonError(error, "No se pudo crear la etiqueta.")
  }
}
