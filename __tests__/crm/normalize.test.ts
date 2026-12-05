import {
  mergeText,
  normalizeEmail,
  normalizeEventSlug,
  normalizeLinkedin,
  normalizeWhatsapp,
} from "@/lib/crm/normalize"
import { captureSchema } from "@/lib/crm/validation"
import { csvToContacts, parseCsv } from "@/lib/crm/csv"
import { buildOwnerVcard } from "@/lib/crm/vcard"
import { timingSafeEqual } from "@/lib/crm/auth"

describe("normalize", () => {
  it("normalizes email", () => {
    expect(normalizeEmail("  Ada@Example.COM ")).toBe("ada@example.com")
    expect(normalizeEmail("nope")).toBeNull()
  })

  it("normalizes whatsapp digits", () => {
    expect(normalizeWhatsapp("+54 9 341 555-1234")).toBe("5493415551234")
    expect(normalizeWhatsapp("123")).toBeNull()
  })

  it("normalizes linkedin profile urls", () => {
    expect(normalizeLinkedin("linkedin.com/in/Ada-Lovelace/")).toBe(
      "https://www.linkedin.com/in/ada-lovelace"
    )
    expect(normalizeLinkedin("https://www.linkedin.com/company/foo")).toBeNull()
  })

  it("normalizes event slugs", () => {
    expect(normalizeEventSlug("TOYP-2026")).toBe("toyp-2026")
    expect(normalizeEventSlug("toyp 2026")).toBeNull()
  })

  it("merges interest text without duplicating", () => {
    expect(mergeText("IA aplicada", "IA aplicada a agro")).toBe("IA aplicada a agro")
  })
})

describe("capture schema", () => {
  it("requires a contact method", () => {
    const parsed = captureSchema.safeParse({ name: "Ada" })
    expect(parsed.success).toBe(false)
  })

  it("accepts email only", () => {
    const parsed = captureSchema.safeParse({ name: "Ada", email: "ada@example.com" })
    expect(parsed.success).toBe(true)
  })
})

describe("csv", () => {
  it("parses quoted commas", () => {
    expect(parseCsv('nombre,empresa\n"Lovelace, Ada","Analytical Engine"')).toEqual([
      ["nombre", "empresa"],
      ["Lovelace, Ada", "Analytical Engine"],
    ])
  })

  it("maps linkedin queue headers", () => {
    const csv = [
      "First Name,Last Name,URL,Company,Position,Email Address",
      "Ada,Lovelace,https://www.linkedin.com/in/ada,Royal Mint,Analyst,ada@example.com",
    ].join("\n")
    const rows = csvToContacts(csv)
    expect(rows).toHaveLength(1)
    expect(rows[0].name).toBe("Ada Lovelace")
    expect(rows[0].linkedinUrl).toBe("https://www.linkedin.com/in/ada")
  })
})

describe("vcard and auth helpers", () => {
  it("includes Alejandro in the vCard", () => {
    expect(buildOwnerVcard()).toContain("Alejandro Repetto")
    expect(buildOwnerVcard()).toContain("AleRepetto5")
  })

  it("compares strings in a length-safe way", () => {
    expect(timingSafeEqual("secret", "secret")).toBe(true)
    expect(timingSafeEqual("secret", "secrets")).toBe(false)
  })
})
