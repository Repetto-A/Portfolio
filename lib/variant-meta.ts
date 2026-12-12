import type { Metadata } from "next"
import { generateMetadata as genMetadata } from "@/lib/seo"
import { profile, variantsMeta, type VariantId } from "@/content/curated"

/** Metadata for a redesign variant: own title and Open Graph, noindex, canonical stays the home. */
export function variantMetadata(id: VariantId): Metadata {
  const meta = variantsMeta.find((variant) => variant.id === id)
  const title = `${meta?.name.es ?? id} (${id})`
  return genMetadata({
    title,
    description: `${profile.role.es}. ${profile.headline.es}. Variante de rediseño ${id}: ${meta?.idea.es ?? ""}`,
    noindex: true,
  })
}
