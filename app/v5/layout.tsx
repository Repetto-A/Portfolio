import type { ReactNode } from "react"
import { Space_Grotesk } from "next/font/google"
import { variantMetadata } from "@/lib/variant-meta"
import "@/components/variants/base.css"
import "@/components/variants/v5.css"

const sans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-v5-sans",
  display: "swap",
})

export const metadata = variantMetadata("v5")

export default function Layout({ children }: { children: ReactNode }) {
  return <div className={sans.variable}>{children}</div>
}
