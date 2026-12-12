import type { ReactNode } from "react"
import { Instrument_Serif } from "next/font/google"
import { variantMetadata } from "@/lib/variant-meta"
import "@/components/variants/base.css"
import "@/components/variants/v6.css"

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-v6-serif",
  display: "swap",
})

export const metadata = variantMetadata("v6")

export default function Layout({ children }: { children: ReactNode }) {
  return <div className={serif.variable}>{children}</div>
}
