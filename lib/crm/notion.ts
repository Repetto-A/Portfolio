import type { ContactWithRelations, ExportField, SegmentRow } from "@/lib/crm/types"
import { getNotionConfig } from "@/lib/crm/env"
import { eventDisplayName } from "@/lib/crm/events"

const NOTION_VERSION = "2022-06-28"

type NotionProperty =
  | { type: "title"; title: { text: { content: string } }[] }
  | { type: "rich_text"; rich_text: { text: { content: string } }[] }
  | { type: "email"; email: string | null }
  | { type: "url"; url: string | null }
  | { type: "phone_number"; phone_number: string | null }
  | { type: "checkbox"; checkbox: boolean }
  | { type: "multi_select"; multi_select: { name: string }[] }

type NotionDatabase = {
  id: string
  properties: Record<string, { id: string; name: string; type: string }>
}

function textContent(value: string) {
  return [{ text: { content: value.slice(0, 1900) } }]
}

async function notionFetch(path: string, init: RequestInit) {
  const { token } = getNotionConfig()
  const response = await fetch(`https://api.notion.com/v1${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  })
  const body = (await response.json()) as { message?: string; results?: { id: string }[] }
  if (!response.ok) {
    throw new Error(body.message || `Notion ${response.status}`)
  }
  return body
}

export async function getNotionDatabase(databaseId: string) {
  return (await notionFetch(`/databases/${databaseId}`, { method: "GET" })) as NotionDatabase
}

function findProperty(database: NotionDatabase, names: string[], types: string[]) {
  const entries = Object.values(database.properties)
  const lowered = names.map((name) => name.toLowerCase())
  return (
    entries.find(
      (property) => lowered.includes(property.name.toLowerCase()) && types.includes(property.type)
    ) ??
    entries.find(
      (property) => types.includes(property.type) && lowered.includes(property.name.toLowerCase())
    )
  )
}

function fieldValue(
  contact: ContactWithRelations,
  field: ExportField
): string | boolean | string[] {
  switch (field) {
    case "name":
      return contact.name
    case "company":
      return contact.company ?? ""
    case "role":
      return contact.role ?? ""
    case "industry":
      return contact.industry ?? ""
    case "city":
      return contact.city ?? ""
    case "email":
      return contact.email ?? ""
    case "whatsapp":
      return contact.whatsapp ?? ""
    case "linkedin_url":
      return contact.linkedin_url ?? ""
    case "interest":
      return contact.interest ?? ""
    case "consent":
      return contact.consent
    case "tags":
      return contact.tags.map((tag) => tag.name)
    case "events":
      return Array.from(
        new Set(
          contact.touches
            .map((touch) => eventDisplayName(touch.event_slug) ?? touch.event_slug)
            .filter(Boolean)
        )
      ) as string[]
    default:
      return ""
  }
}

function writeProperty(type: string, value: string | boolean | string[]): NotionProperty | null {
  if (type === "title") {
    const text = Array.isArray(value) ? value.join(", ") : String(value)
    return { type: "title", title: textContent(text) }
  }
  if (type === "rich_text") {
    const text = Array.isArray(value) ? value.join(", ") : String(value)
    return { type: "rich_text", rich_text: textContent(text) }
  }
  if (type === "email") {
    const email = Array.isArray(value) ? value[0] : String(value)
    return { type: "email", email: email || null }
  }
  if (type === "url") {
    const url = Array.isArray(value) ? value[0] : String(value)
    return { type: "url", url: url || null }
  }
  if (type === "phone_number") {
    const phone = Array.isArray(value) ? value[0] : String(value)
    return { type: "phone_number", phone_number: phone || null }
  }
  if (type === "checkbox") {
    return { type: "checkbox", checkbox: Boolean(value) }
  }
  if (type === "multi_select") {
    const names = Array.isArray(value)
      ? value
      : String(value)
          .split(/[;,]/)
          .map((item) => item.trim())
          .filter(Boolean)
    return {
      type: "multi_select",
      multi_select: names.slice(0, 20).map((name) => ({ name: name.slice(0, 100) })),
    }
  }
  return null
}

const FIELD_NAMES: Record<ExportField, string[]> = {
  name: ["Nombre", "Name", "Título", "Title"],
  company: ["Empresa", "Company", "Organización"],
  role: ["Rol", "Role", "Cargo", "Position"],
  industry: ["Industria", "Industry", "Sector"],
  city: ["Ciudad", "City"],
  email: ["Email", "Mail", "Correo"],
  whatsapp: ["WhatsApp", "Teléfono", "Phone", "Celular"],
  linkedin_url: ["LinkedIn", "Linkedin"],
  interest: ["Interés", "Interes", "Interest"],
  consent: ["Consentimiento", "Consent"],
  tags: ["Etiquetas", "Tags"],
  events: ["Eventos", "Events"],
}

export function buildNotionProperties(
  database: NotionDatabase,
  contact: ContactWithRelations,
  fields: ExportField[]
) {
  const properties: Record<string, NotionProperty> = {}
  const titleProperty = Object.values(database.properties).find(
    (property) => property.type === "title"
  )
  if (titleProperty) {
    properties[titleProperty.name] = {
      type: "title",
      title: textContent(contact.name),
    }
  }

  const crmIdProperty = findProperty(database, ["CRM ID", "Crm Id", "crm_id"], ["rich_text"])
  if (crmIdProperty) {
    properties[crmIdProperty.name] = {
      type: "rich_text",
      rich_text: textContent(contact.id),
    }
  }

  for (const field of fields) {
    if (field === "name" && titleProperty) continue
    const property = findProperty(
      database,
      FIELD_NAMES[field],
      field === "email"
        ? ["email", "rich_text"]
        : field === "linkedin_url"
          ? ["url", "rich_text"]
          : field === "whatsapp"
            ? ["phone_number", "rich_text"]
            : field === "consent"
              ? ["checkbox", "rich_text"]
              : field === "tags" || field === "events"
                ? ["multi_select", "rich_text"]
                : ["rich_text"]
    )
    if (!property) continue
    const value = writeProperty(property.type, fieldValue(contact, field))
    if (value) properties[property.name] = value
  }

  return { properties, crmIdPropertyName: crmIdProperty?.name ?? null }
}

export async function findNotionPageByCrmId(
  databaseId: string,
  propertyName: string,
  contactId: string
) {
  const body = (await notionFetch(`/databases/${databaseId}/query`, {
    method: "POST",
    body: JSON.stringify({
      filter: {
        property: propertyName,
        rich_text: { equals: contactId },
      },
      page_size: 1,
    }),
  })) as { results?: { id: string }[] }
  return body.results?.[0]?.id ?? null
}

export async function upsertNotionPage(args: {
  databaseId: string
  pageId?: string | null
  properties: Record<string, NotionProperty>
}) {
  if (args.pageId) {
    await notionFetch(`/pages/${args.pageId}`, {
      method: "PATCH",
      body: JSON.stringify({ properties: args.properties }),
    })
    return args.pageId
  }
  const created = (await notionFetch("/pages", {
    method: "POST",
    body: JSON.stringify({
      parent: { database_id: args.databaseId },
      properties: args.properties,
    }),
  })) as { id: string }
  return created.id
}

export function resolveSegmentDatabaseId(segment: Pick<SegmentRow, "notion_database_id">) {
  return segment.notion_database_id || getNotionConfig().defaultDatabaseId
}
