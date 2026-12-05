import type { Metadata } from "next"
import type { ReactNode } from "react"

import { Toaster } from "@/components/ui/sonner"
import { generateMetadata } from "@/lib/seo"

export const metadata: Metadata = generateMetadata({
  title: "Contactos",
  description: "Agenda privada",
  noindex: true,
})

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      {children}
      <Toaster />
    </div>
  )
}
