import { Training } from "@/components/variants/training"
import { variantMetadata } from "@/lib/variant-meta"

export const metadata = variantMetadata("v8")

export default function Page() {
  return <Training id="v8" />
}
