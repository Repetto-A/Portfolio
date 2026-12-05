import { contactFiltersSchema } from "@/lib/crm/validation"
import type { ContactFilters, ExportField } from "@/lib/crm/types"
import { EXPORT_FIELD_OPTIONS } from "@/lib/crm/types"

export function parseFiltersFromSearchParams(params: URLSearchParams): ContactFilters {
  const tags = params.get("tags")
  const consent = params.get("consent")
  const parsed = contactFiltersSchema.safeParse({
    q: params.get("q") || undefined,
    event: params.get("event") || undefined,
    dateFrom: params.get("dateFrom") || undefined,
    dateTo: params.get("dateTo") || undefined,
    company: params.get("company") || undefined,
    role: params.get("role") || undefined,
    industry: params.get("industry") || undefined,
    city: params.get("city") || undefined,
    tags: tags
      ? tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean)
      : undefined,
    consent: consent === "true" ? true : consent === "false" ? false : undefined,
  })
  return parsed.success ? parsed.data : {}
}

export function filtersToSearchParams(filters: ContactFilters) {
  const params = new URLSearchParams()
  if (filters.q) params.set("q", filters.q)
  if (filters.event) params.set("event", filters.event)
  if (filters.dateFrom) params.set("dateFrom", filters.dateFrom)
  if (filters.dateTo) params.set("dateTo", filters.dateTo)
  if (filters.company) params.set("company", filters.company)
  if (filters.role) params.set("role", filters.role)
  if (filters.industry) params.set("industry", filters.industry)
  if (filters.city) params.set("city", filters.city)
  if (filters.tags?.length) params.set("tags", filters.tags.join(","))
  if (typeof filters.consent === "boolean") params.set("consent", String(filters.consent))
  return params
}

export function parseExportFields(value: string | null): ExportField[] {
  if (!value) {
    return [
      "name",
      "company",
      "role",
      "email",
      "whatsapp",
      "linkedin_url",
      "city",
      "interest",
      "tags",
      "events",
    ]
  }
  const allowed = new Set<string>(EXPORT_FIELD_OPTIONS)
  const fields = value
    .split(",")
    .map((field) => field.trim())
    .filter((field): field is ExportField => allowed.has(field))
  return fields.length > 0 ? fields : parseExportFields(null)
}

export function hasActiveFilters(filters: ContactFilters) {
  return Object.values(filters).some((value) => {
    if (Array.isArray(value)) return value.length > 0
    return value !== undefined && value !== ""
  })
}
