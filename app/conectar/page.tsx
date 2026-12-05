import type { Metadata } from "next"

import { ConectarForm } from "@/components/crm/conectar-form"
import { generateMetadata } from "@/lib/seo"
import { normalizeEventSlug } from "@/lib/crm/normalize"

export const metadata: Metadata = generateMetadata({
  title: "Conectar",
  description: "Dejale tus datos a Alejandro Repetto.",
  canonical: "https://www.repetto-a.com/conectar",
  noindex: true,
})

type SearchParams = {
  evento?: string
  event?: string
  src?: string
  source?: string
}

export default function ConectarPage({ searchParams }: { searchParams: SearchParams }) {
  const eventSlug = normalizeEventSlug(searchParams.evento || searchParams.event) ?? undefined
  const source = searchParams.src || searchParams.source || "nfc"
  return <ConectarForm eventSlug={eventSlug} source={source} />
}
