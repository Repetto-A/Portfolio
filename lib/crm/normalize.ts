const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function trimToNull(value: string | null | undefined): string | null {
  if (value == null) return null
  const trimmed = value.replace(/\s+/g, " ").trim()
  return trimmed.length > 0 ? trimmed : null
}

export function normalizeEmail(value: string | null | undefined): string | null {
  const trimmed = trimToNull(value)?.toLowerCase() ?? null
  if (!trimmed) return null
  return EMAIL_RE.test(trimmed) ? trimmed : null
}

export function isValidEmail(value: string | null | undefined): boolean {
  return normalizeEmail(value) != null
}

export function normalizeWhatsapp(value: string | null | undefined): string | null {
  if (value == null) return null
  const digits = value.replace(/[^\d]/g, "")
  if (digits.length < 8 || digits.length > 15) return null
  return digits
}

export function normalizeLinkedin(value: string | null | undefined): string | null {
  const trimmed = trimToNull(value)
  if (!trimmed) return null

  let url = trimmed
  if (!/^https?:\/\//i.test(url)) {
    url = `https://${url}`
  }

  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return null
  }

  const host = parsed.hostname.replace(/^www\./i, "").toLowerCase()
  if (host !== "linkedin.com" && !host.endsWith(".linkedin.com")) {
    return null
  }

  const parts = parsed.pathname.split("/").filter(Boolean)
  const inIndex = parts.findIndex((part) => part.toLowerCase() === "in")
  if (inIndex === -1 || !parts[inIndex + 1]) {
    return null
  }

  const slug = parts[inIndex + 1].replace(/\/+$/, "").toLowerCase()
  if (!slug) return null
  return `https://www.linkedin.com/in/${slug}`
}

export function normalizeEventSlug(value: string | null | undefined): string | null {
  const trimmed = trimToNull(value)?.toLowerCase() ?? null
  if (!trimmed) return null
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(trimmed) || trimmed.length > 64) {
    return null
  }
  return trimmed
}

export function normalizeTagName(value: string | null | undefined): string | null {
  const trimmed = trimToNull(value)
  if (!trimmed) return null
  return trimmed.slice(0, 40)
}

export function normalizeTagKey(value: string | null | undefined): string | null {
  const name = normalizeTagName(value)
  return name ? name.toLowerCase() : null
}

export function mergeText(
  existing: string | null | undefined,
  incoming: string | null | undefined
) {
  const current = trimToNull(existing)
  const next = trimToNull(incoming)
  if (!current) return next
  if (!next) return current
  if (current.toLowerCase().includes(next.toLowerCase())) return current
  if (next.toLowerCase().includes(current.toLowerCase())) return next
  return `${current}\n${next}`
}

export function preferIncoming(
  existing: string | null | undefined,
  incoming: string | null | undefined
) {
  return trimToNull(incoming) ?? trimToNull(existing)
}

export function preferExisting(
  existing: string | null | undefined,
  incoming: string | null | undefined
) {
  return trimToNull(existing) ?? trimToNull(incoming)
}
