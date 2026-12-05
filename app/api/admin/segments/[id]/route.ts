import { NextResponse } from "next/server"

import { jsonError, requireAdmin } from "@/lib/crm/guard"
import { deleteSegment, getSegment, updateSegment } from "@/lib/crm/segments"
import { getServiceClient } from "@/lib/crm/supabase"
import { firstZodError, segmentSchema } from "@/lib/crm/validation"

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized
  try {
    const segment = await getSegment(getServiceClient(), params.id)
    if (!segment) return NextResponse.json({ error: "No está." }, { status: 404 })
    return NextResponse.json({ segment })
  } catch (error) {
    return jsonError(error, "No se pudo leer el segmento.")
  }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized
  try {
    const parsed = segmentSchema.partial().safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json({ error: firstZodError(parsed.error) }, { status: 400 })
    }
    const segment = await updateSegment(getServiceClient(), params.id, {
      name: parsed.data.name,
      filters: parsed.data.filters,
      exportFields: parsed.data.exportFields,
      notionDatabaseId: parsed.data.notionDatabaseId,
    })
    return NextResponse.json({ segment })
  } catch (error) {
    return jsonError(error, "No se pudo actualizar el segmento.")
  }
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized
  try {
    await deleteSegment(getServiceClient(), params.id)
    return NextResponse.json({ ok: true })
  } catch (error) {
    return jsonError(error, "No se pudo borrar el segmento.")
  }
}
