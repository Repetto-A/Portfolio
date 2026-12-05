import { OWNER } from "@/lib/crm/owner"

function escapeVcard(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;")
}

export function buildOwnerVcard() {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Repetto;Alejandro;;;",
    `FN:${escapeVcard(OWNER.name)}`,
    "ORG:repetto-a.com",
    "TITLE:Systems Engineer",
    `EMAIL;TYPE=INTERNET:${OWNER.email}`,
    `URL:${OWNER.website}`,
    `X-SOCIALPROFILE;TYPE=linkedin:${OWNER.linkedin}`,
    `X-SOCIALPROFILE;TYPE=x:${OWNER.x}`,
    `X-SOCIALPROFILE;TYPE=instagram:${OWNER.instagram}`,
    "END:VCARD",
  ].join("\r\n")
}
