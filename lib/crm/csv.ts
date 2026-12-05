import type { ContactWithRelations, ExportField } from "@/lib/crm/types"
import { eventDisplayName } from "@/lib/crm/events"
import {
  normalizeEmail,
  normalizeLinkedin,
  normalizeWhatsapp,
  trimToNull,
} from "@/lib/crm/normalize"

const HEADER_ALIASES: Record<string, string> = {
  nombre: "name",
  name: "name",
  "full name": "name",
  "nombre completo": "name",
  "first name": "firstName",
  "last name": "lastName",
  apellido: "lastName",
  empresa: "company",
  company: "company",
  organization: "company",
  organizacion: "company",
  organización: "company",
  rol: "role",
  role: "role",
  title: "role",
  position: "role",
  cargo: "role",
  industry: "industry",
  industria: "industry",
  sector: "industry",
  ciudad: "city",
  city: "city",
  localidad: "city",
  email: "email",
  mail: "email",
  "e-mail": "email",
  "email address": "email",
  correo: "email",
  whatsapp: "whatsapp",
  telefono: "whatsapp",
  teléfono: "whatsapp",
  phone: "whatsapp",
  celular: "whatsapp",
  linkedin: "linkedinUrl",
  "linkedin url": "linkedinUrl",
  url: "linkedinUrl",
  perfil: "linkedinUrl",
  interes: "interest",
  interés: "interest",
  interest: "interest",
  notes: "notes",
  notas: "notes",
  note: "notes",
  tags: "tags",
  etiquetas: "tags",
  event: "eventSlug",
  evento: "eventSlug",
  "event slug": "eventSlug",
}

export type ImportedContact = {
  name: string
  company?: string
  role?: string
  industry?: string
  city?: string
  email?: string
  whatsapp?: string
  linkedinUrl?: string
  interest?: string
  notes?: string
  tagNames?: string[]
  eventSlug?: string
}

export function parseCsv(text: string): string[][] {
  const input = text
    .replace(/^\uFEFF/, "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
  const rows: string[][] = []
  let row: string[] = []
  let cell = ""
  let inQuotes = false

  for (let i = 0; i < input.length; i++) {
    const char = input[i]
    const next = input[i + 1]
    if (inQuotes) {
      if (char === '"' && next === '"') {
        cell += '"'
        i += 1
      } else if (char === '"') {
        inQuotes = false
      } else {
        cell += char
      }
      continue
    }
    if (char === '"') {
      inQuotes = true
      continue
    }
    if (char === ",") {
      row.push(cell)
      cell = ""
      continue
    }
    if (char === "\n") {
      row.push(cell)
      if (row.some((value) => value.trim() !== "")) {
        rows.push(row)
      }
      row = []
      cell = ""
      continue
    }
    cell += char
  }

  row.push(cell)
  if (row.some((value) => value.trim() !== "")) {
    rows.push(row)
  }
  return rows
}

function canonicalHeader(raw: string) {
  const key = raw.trim().toLowerCase()
  return HEADER_ALIASES[key] ?? null
}

export function csvToContacts(text: string): ImportedContact[] {
  const rows = parseCsv(text)
  if (rows.length < 2) return []
  const headers = rows[0].map(canonicalHeader)
  const contacts: ImportedContact[] = []

  for (const values of rows.slice(1)) {
    const record: Record<string, string> = {}
    headers.forEach((header, index) => {
      if (!header) return
      const value = trimToNull(values[index] ?? "")
      if (value) record[header] = value
    })

    const firstName = record.firstName
    const lastName = record.lastName
    const name =
      trimToNull(record.name) ?? [firstName, lastName].filter(Boolean).join(" ").trim() ?? null
    if (!name) continue

    const email = normalizeEmail(record.email) ? record.email : undefined
    const whatsapp = normalizeWhatsapp(record.whatsapp) ? record.whatsapp : undefined
    const linkedinUrl = record.linkedinUrl
      ? (normalizeLinkedin(record.linkedinUrl) ?? undefined)
      : undefined
    if (!email && !whatsapp && !linkedinUrl) continue

    contacts.push({
      name,
      company: record.company,
      role: record.role,
      industry: record.industry,
      city: record.city,
      email,
      whatsapp,
      linkedinUrl,
      interest: record.interest,
      notes: record.notes,
      tagNames: record.tags
        ? record.tags
            .split(/[;,]/)
            .map((tag) => tag.trim())
            .filter(Boolean)
        : undefined,
      eventSlug: record.eventSlug,
    })
  }

  return contacts
}

export function escapeCsvCell(value: string | null | undefined) {
  const text = value ?? ""
  if (/[",\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`
  }
  return text
}

const EXPORT_LABELS: Record<ExportField, string> = {
  name: "nombre",
  company: "empresa",
  role: "rol",
  industry: "industria",
  city: "ciudad",
  email: "email",
  whatsapp: "whatsapp",
  linkedin_url: "linkedin",
  interest: "interes",
  consent: "consentimiento",
  tags: "etiquetas",
  events: "eventos",
}

export function contactsToCsv(contacts: ContactWithRelations[], fields: ExportField[]) {
  const header = fields.map((field) => EXPORT_LABELS[field]).join(",")
  const lines = contacts.map((contact) =>
    fields
      .map((field) => {
        switch (field) {
          case "name":
            return escapeCsvCell(contact.name)
          case "company":
            return escapeCsvCell(contact.company)
          case "role":
            return escapeCsvCell(contact.role)
          case "industry":
            return escapeCsvCell(contact.industry)
          case "city":
            return escapeCsvCell(contact.city)
          case "email":
            return escapeCsvCell(contact.email)
          case "whatsapp":
            return escapeCsvCell(contact.whatsapp)
          case "linkedin_url":
            return escapeCsvCell(contact.linkedin_url)
          case "interest":
            return escapeCsvCell(contact.interest)
          case "consent":
            return contact.consent ? "si" : "no"
          case "tags":
            return escapeCsvCell(contact.tags.map((tag) => tag.name).join("; "))
          case "events":
            return escapeCsvCell(
              Array.from(new Set(contact.touches.map((touch) => touch.event_slug).filter(Boolean)))
                .map((slug) => eventDisplayName(slug) ?? slug)
                .join("; ")
            )
          default:
            return ""
        }
      })
      .join(",")
  )
  return [header, ...lines].join("\n")
}
