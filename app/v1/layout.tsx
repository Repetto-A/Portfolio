import type { ReactNode } from "react"
import { Newsreader } from "next/font/google"
import { variantMetadata } from "@/lib/variant-meta"
import "@/components/variants/base.css"
import "@/components/variants/v1.css"

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-v1-serif",
  adjustFontFallback: false,
  display: "swap",
})

export const metadata = variantMetadata("v1")

export default function Layout({ children }: { children: ReactNode }) {
  return <div className={serif.variable}>{children}</div>
}
