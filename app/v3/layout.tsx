import type { ReactNode } from "react"
import { Plus_Jakarta_Sans } from "next/font/google"
import { variantMetadata } from "@/lib/variant-meta"
import "@/components/variants/base.css"
import "@/components/variants/v3.css"

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-v3-sans",
  display: "swap",
})

export const metadata = variantMetadata("v3")

export default function Layout({ children }: { children: ReactNode }) {
  return <div className={sans.variable}>{children}</div>
}
