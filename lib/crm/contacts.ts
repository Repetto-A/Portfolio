import type { SupabaseClient } from "@supabase/supabase-js"

import { getKnownEvent } from "@/lib/crm/events"
import {
  mergeText,
  normalizeEmail,
  normalizeEventSlug,
  normalizeLinkedin,
  normalizeTagKey,
  normalizeTagName,
  normalizeWhatsapp,
  preferExisting,
  preferIncoming,
  trimToNull,
} from "@/lib/crm/normalize"
import type {
  ContactFilters,
  ContactRow,
  ContactSource,
  ContactTouchRow,
  ContactWithRelations,
  ContactWriteInput,
  TagRow,
} from "@/lib/crm/types"

type ContactInsert = {
  name: string
  company: string | null
  role: string | null
  industry: string | null
  city: string | null
  email: string | null
  email_normalized: string | null
  whatsapp: string | null
  whatsapp_normalized: string | null
  linkedin_url: string | null
  linkedin_normalized: string | null
  interest: string | null
  consent: boolean
  notes: string | null
}

function toWriteFields(input: ContactWriteInput, existingCity?: string | null): ContactInsert {
  const email = normalizeEmail(input.email)
  const whatsapp = normalizeWhatsapp(input.whatsapp)
  const linkedin = normalizeLinkedin(input.linkedinUrl)
  const event = getKnownEvent(input.eventSlug)
  return {
    name: input.name.trim(),
    company: trimToNull(input.company),
    role: trimToNull(input.role),
    industry: trimToNull(input.industry),
    city: trimToNull(input.city) ?? event?.city ?? trimToNull(existingCity),
    email: email ? email : trimToNull(input.email),
    email_normalized: email,
    whatsapp: trimToNull(input.whatsapp),
    whatsapp_normalized: whatsapp,
    linkedin_url: linkedin,
    linkedin_normalized: linkedin,
    interest: trimToNull(input.interest),
    consent: Boolean(input.consent),
    notes: trimToNull(input.notes),
  }
}

export async function ensureEvent(client: SupabaseClient, slug: string | null | undefined) {
  const normalized = normalizeEventSlug(slug)
  if (!normalized) return null
  const known = getKnownEvent(normalized)
  const { error } = await client.from("events").upsert(
    {
      slug: normalized,
      name: known?.name ?? normalized,
      city: known?.city ?? null,
    },
    { onConflict: "slug" }
  )
  if (error) throw error
  return normalized
}

async function findExisting(
  client: SupabaseClient,
  fields: Pick<ContactInsert, "email_normalized" | "linkedin_normalized">
) {
  if (fields.email_normalized) {
    const { data, error } = await client
      .from("contacts")
      .select("*")
      .eq("email_normalized", fields.email_normalized)
      .maybeSingle()
    if (error) throw error
    if (data) return data as ContactRow
  }
  if (fields.linkedin_normalized) {
    const { data, error } = await client
      .from("contacts")
      .select("*")
      .eq("linkedin_normalized", fields.linkedin_normalized)
      .maybeSingle()
    if (error) throw error
    if (data) return data as ContactRow
  }
  return null
}

function mergeContact(existing: ContactRow, incoming: ContactInsert): ContactInsert {
  return {
    name: preferIncoming(existing.name, incoming.name) ?? existing.name,
    company: preferExisting(existing.company, incoming.company),
    role: preferExisting(existing.role, incoming.role),
    industry: preferExisting(existing.industry, incoming.industry),
    city: preferExisting(existing.city, incoming.city),
    email: preferExisting(existing.email, incoming.email),
    email_normalized: existing.email_normalized ?? incoming.email_normalized,
    whatsapp: preferExisting(existing.whatsapp, incoming.whatsapp),
    whatsapp_normalized: existing.whatsapp_normalized ?? incoming.whatsapp_normalized,
    linkedin_url: preferExisting(existing.linkedin_url, incoming.linkedin_url),
    linkedin_normalized: existing.linkedin_normalized ?? incoming.linkedin_normalized,
    interest: mergeText(existing.interest, incoming.interest),
    consent: existing.consent || incoming.consent,
    notes: mergeText(existing.notes, incoming.notes),
  }
}

export async function upsertContact(
  client: SupabaseClient,
  input: ContactWriteInput,
  meta: {
    source: ContactSource
    userAgent?: string | null
    ipHash?: string | null
    replaceTags?: boolean
  }
) {
  const eventSlug = await ensureEvent(client, input.eventSlug)
  const incoming = toWriteFields({ ...input, eventSlug })
  const existing = await findExisting(client, incoming)
  const now = new Date().toISOString()

  let contact: ContactRow
  if (existing) {
    const merged = mergeContact(existing, incoming)
    if (merged.linkedin_normalized && merged.linkedin_normalized !== existing.linkedin_normalized) {
      const { data: other } = await client
        .from("contacts")
        .select("id")
        .eq("linkedin_normalized", merged.linkedin_normalized)
        .neq("id", existing.id)
        .maybeSingle()
      if (other) {
        merged.linkedin_normalized = existing.linkedin_normalized
        merged.linkedin_url = existing.linkedin_url
      }
    }
    const { data, error } = await client
      .from("contacts")
      .update({ ...merged, last_seen_at: now })
      .eq("id", existing.id)
      .select("*")
      .single()
    if (error) throw error
    contact = data as ContactRow
  } else {
    const { data, error } = await client
      .from("contacts")
      .insert({ ...incoming, first_seen_at: now, last_seen_at: now })
      .select("*")
      .single()
    if (error) throw error
    contact = data as ContactRow
  }

  const { error: touchError } = await client.from("contact_touches").insert({
    contact_id: contact.id,
    event_slug: eventSlug,
    source: meta.source,
    user_agent: trimToNull(meta.userAgent),
    ip_hash: meta.ipHash ?? null,
  })
  if (touchError) throw touchError

  if (input.tagNames) {
    await setContactTags(client, contact.id, input.tagNames, Boolean(meta.replaceTags))
  }

  return getContactById(client, contact.id)
}

export async function updateContact(
  client: SupabaseClient,
  id: string,
  input: Partial<ContactWriteInput> & { name?: string }
) {
  const current = await getContactById(client, id)
  if (!current) return null

  const incoming = toWriteFields({
    name: input.name ?? current.name,
    company: input.company === undefined ? current.company : input.company,
    role: input.role === undefined ? current.role : input.role,
    industry: input.industry === undefined ? current.industry : input.industry,
    city: input.city === undefined ? current.city : input.city,
    email: input.email === undefined ? current.email : input.email,
    whatsapp: input.whatsapp === undefined ? current.whatsapp : input.whatsapp,
    linkedinUrl: input.linkedinUrl === undefined ? current.linkedin_url : input.linkedinUrl,
    interest: input.interest === undefined ? current.interest : input.interest,
    consent: input.consent === undefined ? current.consent : input.consent,
    notes: input.notes === undefined ? current.notes : input.notes,
  })

  const { data, error } = await client
    .from("contacts")
    .update(incoming)
    .eq("id", id)
    .select("*")
    .single()
  if (error) throw error

  if (input.eventSlug) {
    const eventSlug = await ensureEvent(client, input.eventSlug)
    await client.from("contact_touches").insert({
      contact_id: id,
      event_slug: eventSlug,
      source: input.source ?? "manual",
    })
  }

  if (input.tagNames) {
    await setContactTags(client, id, input.tagNames, true)
  }

  return getContactById(client, (data as ContactRow).id)
}

export async function setContactTags(
  client: SupabaseClient,
  contactId: string,
  tagNames: string[],
  replace: boolean
) {
  const unique = Array.from(
    new Map(
      tagNames
        .map((name) => {
          const normalized = normalizeTagKey(name)
          const label = normalizeTagName(name)
          return normalized && label ? ([normalized, label] as const) : null
        })
        .filter((value): value is readonly [string, string] => value != null)
    )
  )

  const tagRows: TagRow[] = []
  for (const [nameNormalized, name] of unique) {
    const { data: existing, error: findError } = await client
      .from("tags")
      .select("*")
      .eq("name_normalized", nameNormalized)
      .maybeSingle()
    if (findError) throw findError
    if (existing) {
      tagRows.push(existing as TagRow)
      continue
    }
    const { data: created, error: createError } = await client
      .from("tags")
      .insert({ name, name_normalized: nameNormalized })
      .select("*")
      .single()
    if (createError) {
      if (createError.code === "23505") {
        const { data: raced } = await client
          .from("tags")
          .select("*")
          .eq("name_normalized", nameNormalized)
          .single()
        if (raced) tagRows.push(raced as TagRow)
        continue
      }
      throw createError
    }
    tagRows.push(created as TagRow)
  }

  if (replace) {
    const { error: deleteError } = await client
      .from("contact_tags")
      .delete()
      .eq("contact_id", contactId)
    if (deleteError) throw deleteError
  }

  if (tagRows.length > 0) {
    const { error } = await client.from("contact_tags").upsert(
      tagRows.map((tag) => ({ contact_id: contactId, tag_id: tag.id })),
      { onConflict: "contact_id,tag_id", ignoreDuplicates: true }
    )
    if (error) throw error
  }
}

function mapContact(
  row: ContactRow & {
    contact_tags?: { tags: TagRow | null }[]
    contact_touches?: ContactTouchRow[]
  }
) {
  const tags = (row.contact_tags ?? [])
    .map((item) => item.tags)
    .filter((tag): tag is TagRow => Boolean(tag))
  const { contact_tags: _tags, contact_touches: _touches, ...contact } = row
  return {
    ...contact,
    tags,
    touches: (row.contact_touches ?? []).toSorted(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    ),
  } satisfies ContactWithRelations
}

const CONTACT_SELECT = "*, contact_tags(tags(*)), contact_touches(*)"

export async function getContactById(client: SupabaseClient, id: string) {
  const { data, error } = await client
    .from("contacts")
    .select(CONTACT_SELECT)
    .eq("id", id)
    .maybeSingle()
  if (error) throw error
  if (!data) return null
  return mapContact(data as Parameters<typeof mapContact>[0])
}

async function contactIdsForFilters(client: SupabaseClient, filters: ContactFilters) {
  const needsTouchFilter = Boolean(filters.event || filters.dateFrom || filters.dateTo)
  let touchIds: string[] | null = null

  if (needsTouchFilter) {
    let query = client.from("contact_touches").select("contact_id")
    if (filters.event) query = query.eq("event_slug", filters.event)
    if (filters.dateFrom) query = query.gte("created_at", `${filters.dateFrom}T00:00:00.000Z`)
    if (filters.dateTo) query = query.lte("created_at", `${filters.dateTo}T23:59:59.999Z`)
    const { data, error } = await query
    if (error) throw error
    touchIds = Array.from(new Set((data ?? []).map((row) => row.contact_id as string)))
    if (touchIds.length === 0) return []
  }

  if (filters.tags?.length) {
    const keys = filters.tags
      .map((tag) => normalizeTagKey(tag))
      .filter((tag): tag is string => Boolean(tag))
    const { data: tagRows, error: tagError } = await client
      .from("tags")
      .select("id")
      .in("name_normalized", keys)
    if (tagError) throw tagError
    const tagIds = (tagRows ?? []).map((row) => row.id as string)
    if (tagIds.length === 0) return []
    const { data: links, error: linkError } = await client
      .from("contact_tags")
      .select("contact_id")
      .in("tag_id", tagIds)
    if (linkError) throw linkError
    const tagged = Array.from(new Set((links ?? []).map((row) => row.contact_id as string)))
    if (touchIds) {
      const allowed = new Set(touchIds)
      return tagged.filter((id) => allowed.has(id))
    }
    return tagged
  }

  return touchIds
}

export async function listContacts(
  client: SupabaseClient,
  filters: ContactFilters,
  paging: { page: number; pageSize: number }
) {
  const ids = await contactIdsForFilters(client, filters)
  if (ids && ids.length === 0) {
    return { contacts: [] as ContactWithRelations[], total: 0 }
  }

  let query = client
    .from("contacts")
    .select(CONTACT_SELECT, { count: "exact" })
    .order("last_seen_at", { ascending: false })

  if (ids) {
    query = query.in("id", ids)
  }
  if (filters.company) query = query.ilike("company", `%${filters.company}%`)
  if (filters.role) query = query.ilike("role", `%${filters.role}%`)
  if (filters.industry) query = query.ilike("industry", `%${filters.industry}%`)
  if (filters.city) query = query.ilike("city", `%${filters.city}%`)
  if (typeof filters.consent === "boolean") query = query.eq("consent", filters.consent)
  if (filters.q) {
    const q = filters.q.replace(/[%_,()]/g, " ").trim()
    if (q) {
      query = query.or(
        [
          `name.ilike.%${q}%`,
          `company.ilike.%${q}%`,
          `role.ilike.%${q}%`,
          `email.ilike.%${q}%`,
          `whatsapp.ilike.%${q}%`,
          `linkedin_url.ilike.%${q}%`,
          `interest.ilike.%${q}%`,
          `notes.ilike.%${q}%`,
          `city.ilike.%${q}%`,
          `industry.ilike.%${q}%`,
        ].join(",")
      )
    }
  }

  const from = paging.page * paging.pageSize
  const to = from + paging.pageSize - 1
  const { data, error, count } = await query.range(from, to)
  if (error) throw error

  return {
    contacts: (data ?? []).map((row) => mapContact(row as Parameters<typeof mapContact>[0])),
    total: count ?? 0,
  }
}

export async function listAllMatching(client: SupabaseClient, filters: ContactFilters) {
  const pageSize = 200
  let page = 0
  const all: ContactWithRelations[] = []
  for (;;) {
    const { contacts, total } = await listContacts(client, filters, { page, pageSize })
    all.push(...contacts)
    if (all.length >= total || contacts.length === 0) break
    page += 1
    if (page > 50) break
  }
  return all
}

export async function listTags(client: SupabaseClient) {
  const { data, error } = await client.from("tags").select("*").order("name")
  if (error) throw error
  return (data ?? []) as TagRow[]
}

export async function listEvents(client: SupabaseClient) {
  const { data, error } = await client.from("events").select("*").order("name")
  if (error) throw error
  return data ?? []
}
