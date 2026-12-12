import type { ReactNode } from "react"
import { generateMetadata as genMetadata } from "@/lib/seo"
import "@/components/variants/base.css"
import "@/components/variants/index.css"

export const metadata = genMetadata({
  title: "Variantes de rediseño",
  description:
    "Seis variantes de rediseño del portfolio de Alejandro Repetto, lado a lado, con el mismo contenido.",
  noindex: true,
})

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
