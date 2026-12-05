import { NextResponse } from "next/server"

import { jsonError, requireAdmin } from "@/lib/crm/guard"
import { createSegment, listSegments } from "@/lib/crm/segments"
import { getServiceClient } from "@/lib/crm/supabase"
import { firstZodError, segmentSchema } from "@/lib/crm/validation"

export async function GET() {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized
  try {
    return NextResponse.json({ segments: await listSegments(getServiceClient()) })
  } catch (error) {
    return jsonError(error, "No se pudieron listar los segmentos.")
  }
}

export async function POST(request: Request) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized
  try {
    const parsed = segmentSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json({ error: firstZodError(parsed.error) }, { status: 400 })
    }
    const segment = await createSegment(getServiceClient(), {
      name: parsed.data.name,
      filters: parsed.data.filters,
      exportFields: parsed.data.exportFields,
      notionDatabaseId: parsed.data.notionDatabaseId,
    })
    return NextResponse.json({ segment })
  } catch (error) {
    return jsonError(error, "No se pudo guardar el segmento.")
  }
}
