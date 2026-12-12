import type { ReactNode } from "react"
import { generateMetadata as genMetadata } from "@/lib/seo"
import "@/components/variants/base.css"
import "@/components/variants/index.css"

export const metadata = genMetadata({
  title: "Variantes de rediseño",
  description:
    "Nueve variantes del portfolio de Alejandro Repetto: capacitaciones, roadmap de IA y proyectos.",
  noindex: true,
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
