import type { ReactNode } from "react"
import { variantMetadata } from "@/lib/variant-meta"
import "@/components/variants/base.css"
import "@/components/variants/v2.css"

export const metadata = variantMetadata("v2")

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
