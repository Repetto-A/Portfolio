import { NextResponse } from "next/server"

import { ensureEvent, listEvents } from "@/lib/crm/contacts"
import { jsonError, requireAdmin } from "@/lib/crm/guard"
import { getServiceClient } from "@/lib/crm/supabase"
import { normalizeEventSlug } from "@/lib/crm/normalize"

export async function GET() {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized
  try {
    return NextResponse.json({ events: await listEvents(getServiceClient()) })
  } catch (error) {
    return jsonError(error, "No se pudieron listar los eventos.")
  }
}

export async function POST(request: Request) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized
  try {
    const body = (await request.json()) as { slug?: string; name?: string; city?: string }
    const slug = normalizeEventSlug(body.slug)
    if (!slug) {
      return NextResponse.json({ error: "El slug del evento no es válido." }, { status: 400 })
    }
    const client = getServiceClient()
    await ensureEvent(client, slug)
    if (body.name || body.city) {
      const { error } = await client
        .from("events")
        .update({
          ...(body.name ? { name: body.name } : {}),
          ...(body.city ? { city: body.city } : {}),
        })
        .eq("slug", slug)
      if (error) throw error
    }
    const events = await listEvents(client)
    return NextResponse.json({ events, slug })
  } catch (error) {
    return jsonError(error, "No se pudo guardar el evento.")
  }
}
