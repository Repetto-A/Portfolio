import type { ReactNode } from "react"
import { Archivo } from "next/font/google"
import { variantMetadata } from "@/lib/variant-meta"
import "@/components/variants/base.css"
import "@/components/variants/v4.css"

const display = Archivo({
  subsets: ["latin"],
  weight: ["500", "800"],
  variable: "--font-v4-display",
  display: "swap",
})

export const metadata = variantMetadata("v4")

export default function Layout({ children }: { children: ReactNode }) {
  return <div className={display.variable}>{children}</div>
}
