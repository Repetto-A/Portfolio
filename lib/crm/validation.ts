import { z } from "zod"

import { CONTACT_SOURCES, EXPORT_FIELD_OPTIONS } from "@/lib/crm/types"
import {
  isValidEmail,
  normalizeEmail,
  normalizeEventSlug,
  normalizeLinkedin,
  normalizeWhatsapp,
  trimToNull,
} from "@/lib/crm/normalize"

const optionalText = (max: number) =>
  z
    .string()
    .max(max)
    .optional()
    .transform((value) => trimToNull(value) ?? undefined)

export const captureSchema = z
  .object({
    name: z.string().trim().min(1, "Falta el nombre.").max(120, "El nombre es demasiado largo."),
    company: optionalText(160),
    role: optionalText(160),
    linkedinUrl: z.string().max(300).optional(),
    email: z.string().max(254).optional(),
    whatsapp: z.string().max(40).optional(),
    interest: optionalText(1000),
    consent: z.boolean().optional(),
    eventSlug: z.string().max(64).optional(),
    source: z.enum(CONTACT_SOURCES).optional(),
    website: z.string().max(200).optional(),
  })
  .superRefine((value, ctx) => {
    const email = normalizeEmail(value.email)
    const whatsapp = normalizeWhatsapp(value.whatsapp)
    const linkedin = value.linkedinUrl ? normalizeLinkedin(value.linkedinUrl) : null

    if (value.email && trimToNull(value.email) && !email) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "El email no es válido.",
        path: ["email"],
      })
    }
    if (value.whatsapp && trimToNull(value.whatsapp) && !whatsapp) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "El WhatsApp no es válido.",
        path: ["whatsapp"],
      })
    }
    if (value.linkedinUrl && trimToNull(value.linkedinUrl) && !linkedin) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "El LinkedIn no es válido.",
        path: ["linkedinUrl"],
      })
    }
    if (value.eventSlug && trimToNull(value.eventSlug) && !normalizeEventSlug(value.eventSlug)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "El evento no es válido.",
        path: ["eventSlug"],
      })
    }
    if (!email && !whatsapp) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Poné un email o un WhatsApp.",
        path: ["email"],
      })
    }
  })

export const contactWriteSchema = z
  .object({
    name: z.string().trim().min(1, "Falta el nombre.").max(120),
    company: optionalText(160),
    role: optionalText(160),
    industry: optionalText(120),
    city: optionalText(120),
    email: z.string().max(254).optional().nullable(),
    whatsapp: z.string().max(40).optional().nullable(),
    linkedinUrl: z.string().max(300).optional().nullable(),
    interest: optionalText(2000),
    consent: z.boolean().optional(),
    notes: optionalText(4000),
    tagNames: z.array(z.string().min(1).max(40)).max(30).optional(),
    eventSlug: z.string().max(64).optional().nullable(),
    source: z.enum(CONTACT_SOURCES).optional(),
  })
  .superRefine((value, ctx) => {
    const email = value.email ? normalizeEmail(value.email) : null
    const whatsapp = value.whatsapp ? normalizeWhatsapp(value.whatsapp) : null
    const linkedin = value.linkedinUrl ? normalizeLinkedin(value.linkedinUrl) : null

    if (value.email && trimToNull(value.email) && !email) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "El email no es válido.",
        path: ["email"],
      })
    }
    if (value.whatsapp && trimToNull(value.whatsapp) && !whatsapp) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "El WhatsApp no es válido.",
        path: ["whatsapp"],
      })
    }
    if (value.linkedinUrl && trimToNull(value.linkedinUrl) && !linkedin) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "El LinkedIn no es válido.",
        path: ["linkedinUrl"],
      })
    }
    if (value.eventSlug && trimToNull(value.eventSlug) && !normalizeEventSlug(value.eventSlug)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "El evento no es válido.",
        path: ["eventSlug"],
      })
    }
    if (!email && !whatsapp && !linkedin) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Hace falta email, WhatsApp o LinkedIn.",
        path: ["email"],
      })
    }
  })

export const contactFiltersSchema = z.object({
  q: optionalText(200),
  event: z
    .string()
    .max(64)
    .optional()
    .transform((value) => normalizeEventSlug(value) ?? undefined),
  dateFrom: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha inválida.")
    .optional(),
  dateTo: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha inválida.")
    .optional(),
  company: optionalText(160),
  role: optionalText(160),
  industry: optionalText(120),
  city: optionalText(120),
  tags: z.array(z.string().min(1).max(40)).max(20).optional(),
  consent: z.boolean().optional(),
})

export const segmentSchema = z.object({
  name: z.string().trim().min(1).max(80),
  filters: contactFiltersSchema.default({}),
  exportFields: z.array(z.enum(EXPORT_FIELD_OPTIONS)).min(1).max(20).optional(),
  notionDatabaseId: z
    .string()
    .max(64)
    .optional()
    .transform((value) => trimToNull(value) ?? undefined),
})

export function firstZodError(error: z.ZodError): string {
  return error.issues[0]?.message ?? "Datos inválidos."
}

export { isValidEmail }
