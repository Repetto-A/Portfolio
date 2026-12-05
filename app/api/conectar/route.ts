import { NextResponse } from "next/server"

import { hashIp } from "@/lib/crm/auth"
import { upsertContact } from "@/lib/crm/contacts"
import { CONTACT_SOURCES, type ContactSource } from "@/lib/crm/types"
import { clientIp, jsonError } from "@/lib/crm/guard"
import { trimToNull } from "@/lib/crm/normalize"
import { hitCaptureRateLimit } from "@/lib/crm/rate-limit"
import { getServiceClient } from "@/lib/crm/supabase"
import { CrmConfigError } from "@/lib/crm/env"
import { captureSchema, firstZodError } from "@/lib/crm/validation"

function parseSource(value: unknown): ContactSource {
  if (
    typeof value === "string" &&
    CONTACT_SOURCES.includes(value as ContactSource) &&
    value !== "import"
  ) {
    return value as ContactSource
  }
  return "nfc"
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>
    if (trimToNull(typeof body.website === "string" ? body.website : "")) {
      return NextResponse.json({ ok: true })
    }

    const parsed = captureSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: firstZodError(parsed.error) }, { status: 400 })
    }

    const ip = clientIp(request)
    const ipHash = await hashIp(ip)
    const client = getServiceClient()
    const limit = await hitCaptureRateLimit(client, ipHash)
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Demasiados envíos. Esperá un rato." },
        {
          status: 429,
          headers: limit.retryAfter ? { "Retry-After": String(limit.retryAfter) } : undefined,
        }
      )
    }

    const data = parsed.data
    await upsertContact(
      client,
      {
        name: data.name,
        company: data.company,
        role: data.role,
        linkedinUrl: data.linkedinUrl,
        email: data.email,
        whatsapp: data.whatsapp,
        interest: data.interest,
        consent: data.consent,
        eventSlug: data.eventSlug,
        source: parseSource(data.source),
      },
      {
        source: parseSource(data.source),
        userAgent: request.headers.get("user-agent"),
        ipHash,
        replaceTags: false,
      }
    )

    return NextResponse.json({ ok: true })
  } catch (error) {
    if (error instanceof CrmConfigError) {
      console.error(error)
      return NextResponse.json({ error: "No se pudo guardar. Probá en un rato." }, { status: 503 })
    }
    return jsonError(error, "No se pudo guardar. Probá en un rato.")
  }
}
