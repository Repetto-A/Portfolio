export const CONTACT_SOURCES = ["nfc", "qr", "manual", "import"] as const
export type ContactSource = (typeof CONTACT_SOURCES)[number]

export const EXPORT_FIELD_OPTIONS = [
  "name",
  "company",
  "role",
  "industry",
  "city",
  "email",
  "whatsapp",
  "linkedin_url",
  "interest",
  "consent",
  "tags",
  "events",
] as const

export type ExportField = (typeof EXPORT_FIELD_OPTIONS)[number]

export type ContactFilters = {
  q?: string
  event?: string
  dateFrom?: string
  dateTo?: string
  company?: string
  role?: string
  industry?: string
  city?: string
  tags?: string[]
  consent?: boolean
}

export type EventRow = {
  slug: string
  name: string
  city: string | null
  starts_on: string | null
  ends_on: string | null
  created_at: string
}

export type TagRow = {
  id: string
  name: string
  name_normalized: string
  created_at: string
}

export type ContactTouchRow = {
  id: string
  contact_id: string
  event_slug: string | null
  source: ContactSource
  user_agent: string | null
  ip_hash: string | null
  created_at: string
}

export type ContactRow = {
  id: string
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
  created_at: string
  updated_at: string
  first_seen_at: string
  last_seen_at: string
}

export type ContactWithRelations = ContactRow & {
  tags: TagRow[]
  touches: ContactTouchRow[]
}

export type SegmentRow = {
  id: string
  name: string
  filters: ContactFilters
  export_fields: ExportField[]
  notion_database_id: string | null
  last_exported_at: string | null
  last_export_count: number | null
  created_at: string
  updated_at: string
}

export type CaptureInput = {
  name: string
  company?: string
  role?: string
  linkedinUrl?: string
  email?: string
  whatsapp?: string
  interest?: string
  consent?: boolean
  eventSlug?: string
  source?: ContactSource
  website?: string
}

export type ContactWriteInput = {
  name: string
  company?: string | null
  role?: string | null
  industry?: string | null
  city?: string | null
  email?: string | null
  whatsapp?: string | null
  linkedinUrl?: string | null
  interest?: string | null
  consent?: boolean
  notes?: string | null
  tagNames?: string[]
  eventSlug?: string | null
  source?: ContactSource
}
