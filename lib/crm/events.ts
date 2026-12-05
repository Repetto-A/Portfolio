export type KnownEvent = {
  slug: string
  name: string
  city: string
}

export const KNOWN_EVENTS: KnownEvent[] = [
  { slug: "toyp-2026", name: "TOYP Santa Fe 2026", city: "Santa Fe" },
  { slug: "aleph-rosario", name: "Aleph Rosario", city: "Rosario" },
  { slug: "nasa-space-apps-rosario", name: "NASA Space Apps Rosario", city: "Rosario" },
  { slug: "argentina-capital-week", name: "Argentina Capital Week", city: "Buenos Aires" },
]

const bySlug = new Map(KNOWN_EVENTS.map((event) => [event.slug, event]))

export function getKnownEvent(slug: string | undefined | null): KnownEvent | undefined {
  if (!slug) return undefined
  return bySlug.get(slug.trim().toLowerCase())
}

export function eventDisplayName(slug: string | undefined | null): string | undefined {
  if (!slug) return undefined
  return getKnownEvent(slug)?.name ?? slug
}
