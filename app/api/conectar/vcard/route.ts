import { NextResponse } from "next/server"

import { buildOwnerVcard } from "@/lib/crm/vcard"

export function GET() {
  return new NextResponse(buildOwnerVcard(), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="alejandro-repetto.vcf"',
      "Cache-Control": "public, max-age=86400",
    },
  })
}
