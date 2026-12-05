import { NextResponse } from "next/server"
import { z } from "zod"

import { getContactById, updateContact } from "@/lib/crm/contacts"
import { CONTACT_SOURCES } from "@/lib/crm/types"
import { jsonError, requireAdmin } from "@/lib/crm/guard"
import { trimToNull } from "@/lib/crm/normalize"
import { getServiceClient } from "@/lib/crm/supabase"

const patchSchema = z.object({
  name: z.string().trim().min(1).max(120).optional(),
  company: z.string().max(160).nullable().optional(),
  role: z.string().max(160).nullable().optional(),
  industry: z.string().max(120).nullable().optional(),
  city: z.string().max(120).nullable().optional(),
  email: z.string().max(254).nullable().optional(),
  whatsapp: z.string().max(40).nullable().optional(),
  linkedinUrl: z.string().max(300).nullable().optional(),
  interest: z.string().max(2000).nullable().optional(),
  consent: z.boolean().optional(),
  notes: z.string().max(4000).nullable().optional(),
  tagNames: z.array(z.string().min(1).max(40)).max(30).optional(),
  eventSlug: z.string().max(64).nullable().optional(),
  source: z.enum(CONTACT_SOURCES).optional(),
})

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized
  try {
    const contact = await getContactById(getServiceClient(), params.id)
    if (!contact) return NextResponse.json({ error: "No está." }, { status: 404 })
    return NextResponse.json({ contact })
  } catch (error) {
    return jsonError(error, "No se pudo leer el contacto.")
  }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized
  try {
    const parsed = patchSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Datos inválidos." },
        { status: 400 }
      )
    }
    const contact = await updateContact(getServiceClient(), params.id, {
      ...parsed.data,
      company: parsed.data.company === undefined ? undefined : trimToNull(parsed.data.company),
      role: parsed.data.role === undefined ? undefined : trimToNull(parsed.data.role),
      industry: parsed.data.industry === undefined ? undefined : trimToNull(parsed.data.industry),
      city: parsed.data.city === undefined ? undefined : trimToNull(parsed.data.city),
      email: parsed.data.email === undefined ? undefined : trimToNull(parsed.data.email),
      whatsapp: parsed.data.whatsapp === undefined ? undefined : trimToNull(parsed.data.whatsapp),
      linkedinUrl:
        parsed.data.linkedinUrl === undefined ? undefined : trimToNull(parsed.data.linkedinUrl),
      interest: parsed.data.interest === undefined ? undefined : trimToNull(parsed.data.interest),
      notes: parsed.data.notes === undefined ? undefined : trimToNull(parsed.data.notes),
      eventSlug:
        parsed.data.eventSlug === undefined ? undefined : trimToNull(parsed.data.eventSlug),
    })
    if (!contact) return NextResponse.json({ error: "No está." }, { status: 404 })
    return NextResponse.json({ contact })
  } catch (error) {
    return jsonError(error, "No se pudo actualizar el contacto.")
  }
}
