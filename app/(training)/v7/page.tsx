import { Instrument_Serif } from "next/font/google"
import { Training } from "@/components/variants/training"
import { variantMetadata } from "@/lib/variant-meta"

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--workshop-serif",
  display: "swap",
})

export const metadata = variantMetadata("v7")

export default function Page() {
  return (
    <div className={display.variable}>
      <Training id="v7" />
    </div>
  )
}
