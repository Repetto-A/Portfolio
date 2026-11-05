"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Linkedin, Send, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useTranslations, getTranslation } from "@/lib/i18n-context"
import { SectionHeader } from "@/components/layout/section-header"
import { Section } from "@/components/layout/section"
import { Container } from "@/components/layout/container"
import { SprintCalendlyButton } from "@/components/sprint/sprint-calendly-button"
import { WhatsAppIcon } from "@/components/sprint/whatsapp-icon"
import { CONTACT_EMAIL, CONTACT_MAILTO, LINKEDIN_URL, WHATSAPP_URL } from "@/lib/sprint/constants"
import { captureCTA } from "@/lib/sprint/analytics"
import { interestSubject, postContactMessage } from "@/lib/contact-client"
import {
  CONTACT_INTEREST_ENUM,
  CONTACT_INTEREST_LABELS,
  CONTACT_INTEREST_VALUES,
  type ContactInterest,
} from "@/lib/sprint/offer"

const contactSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email().max(254),
  interest: z.enum(CONTACT_INTEREST_ENUM),
  message: z.string().min(1).max(5000),
  honeypot: z.string().max(0),
})

type ContactFormValues = z.infer<typeof contactSchema>

const selectClassName =
  "border-input bg-background text-foreground dark:bg-input/30 flex min-h-11 w-full rounded-md border px-3 py-2 text-sm shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:border-destructive"

export function ContactSection() {
  const [translations, locale] = useTranslations()
  const copyLocale = locale === "es" ? "es" : "en"

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [serverError, setServerError] = useState<string | null>(null)
  const [csrfToken, setCsrfToken] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      interest: undefined,
      message: "",
      honeypot: "",
    },
  })

  useEffect(() => {
    fetch("/api/csrf", { credentials: "same-origin" })
      .then((res) => res.json())
      .then((data) => setCsrfToken(data.token))
      .catch(() => setCsrfToken("fallback"))
  }, [])

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true)
    setSubmitStatus("idle")
    setServerError(null)

    try {
      const result = await postContactMessage(
        {
          name: data.name,
          email: data.email,
          subject: interestSubject(data.interest, copyLocale),
          message: data.message,
          interest: data.interest,
        },
        csrfToken
      )

      if (result.ok) {
        setSubmitStatus("success")
        reset()
      } else {
        setSubmitStatus("error")
        setServerError(result.error)
      }
    } catch {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Section id="contact" variant="muted" spacing="relaxed">
      <Container maxWidth="7xl">
        <SectionHeader
          title={getTranslation(translations, "navigation.contact")}
          eyebrow={getTranslation(translations, "contact.eyebrow")}
        />
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="space-y-6">
            <div>
              <h3 className="sprint-display text-[1.5rem] tracking-tight text-foreground sm:text-[1.75rem]">
                {getTranslation(translations, "contact.info.title")}
              </h3>
              <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
                {getTranslation(translations, "contact.info.description")}
              </p>
            </div>

            <SprintCalendlyButton location="home-contact">
              {getTranslation(translations, "contact.talk")}
            </SprintCalendlyButton>

            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {getTranslation(translations, "contact.companies")}{" "}
              <Link href="/sprint" className="text-foreground underline underline-offset-4">
                {getTranslation(translations, "contact.companiesCta")}
              </Link>
            </p>

            <p className="sprint-kicker text-muted-foreground">
              {getTranslation(translations, "contact.quiet.also")}
            </p>
            <ul className="-mt-3 flex flex-col gap-1 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-5">
              <li>
                <a
                  href={CONTACT_MAILTO}
                  onClick={() => captureCTA("cta_email_click", { location: "home-contact" })}
                  className="inline-flex min-h-11 items-center gap-1.5 underline-offset-4 hover:text-foreground hover:underline"
                >
                  <Mail className="size-3.5" aria-hidden />
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <Link
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 underline-offset-4 hover:text-foreground hover:underline"
                >
                  <Linkedin className="size-3.5" aria-hidden />
                  LinkedIn
                </Link>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => captureCTA("cta_whatsapp_click", { location: "home-contact" })}
                  className="inline-flex min-h-11 items-center gap-1.5 underline-offset-4 hover:text-foreground hover:underline"
                >
                  <WhatsAppIcon className="size-3.5" />
                  {getTranslation(translations, "contact.whatsapp")}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-medium tracking-tight text-foreground">
              {getTranslation(translations, "contact.form.title")}
            </h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <div className="hidden" hidden>
                <Label htmlFor="honeypot">Leave empty</Label>
                <Input id="honeypot" {...register("honeypot")} tabIndex={-1} autoComplete="off" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    {getTranslation(translations, "contact.form.name")} *
                  </Label>
                  <Input
                    id="name"
                    autoComplete="name"
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    {...register("name")}
                    placeholder={getTranslation(translations, "contact.form.namePlaceholder")}
                  />
                  {errors.name ? (
                    <p id="contact-name-error" className="text-xs text-destructive" role="alert">
                      {errors.name.message}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">
                    {getTranslation(translations, "contact.form.email")} *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    inputMode="email"
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    {...register("email")}
                    placeholder={getTranslation(translations, "contact.form.emailPlaceholder")}
                  />
                  {errors.email ? (
                    <p id="contact-email-error" className="text-xs text-destructive" role="alert">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="interest">
                  {getTranslation(translations, "contact.form.interest")} *
                </Label>
                <select
                  id="interest"
                  className={selectClassName}
                  aria-invalid={errors.interest ? true : undefined}
                  aria-describedby={errors.interest ? "contact-interest-error" : undefined}
                  defaultValue=""
                  {...register("interest")}
                >
                  <option value="" disabled>
                    {getTranslation(translations, "contact.form.interestPlaceholder")}
                  </option>
                  {CONTACT_INTEREST_VALUES.map((value) => (
                    <option key={value} value={value}>
                      {CONTACT_INTEREST_LABELS[value as ContactInterest][copyLocale]}
                    </option>
                  ))}
                </select>
                {errors.interest ? (
                  <p id="contact-interest-error" className="text-xs text-destructive" role="alert">
                    {getTranslation(translations, "contact.form.interestRequired")}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">
                  {getTranslation(translations, "contact.form.message")} *
                </Label>
                <Textarea
                  id="message"
                  autoComplete="off"
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  {...register("message")}
                  rows={5}
                  placeholder={getTranslation(translations, "contact.form.messagePlaceholder")}
                />
                {errors.message ? (
                  <p id="contact-message-error" className="text-xs text-destructive" role="alert">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              {submitStatus === "success" ? (
                <div
                  className="flex items-center gap-2 rounded-md bg-green-50 p-3 text-sm text-green-800 dark:bg-green-950/30 dark:text-green-400"
                  aria-live="polite"
                >
                  <CheckCircle className="h-4 w-4 shrink-0" aria-hidden />
                  <span>{getTranslation(translations, "contact.successMessage")}</span>
                </div>
              ) : null}

              {submitStatus === "error" ? (
                <div
                  className="flex items-center gap-2 rounded-md bg-red-50 p-3 text-sm text-red-800 dark:bg-red-950/30 dark:text-red-400"
                  aria-live="polite"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden />
                  <span>{serverError || getTranslation(translations, "contact.errorMessage")}</span>
                </div>
              ) : null}

              <Button type="submit" className="min-h-11 w-full sm:w-auto" disabled={isSubmitting}>
                {isSubmitting ? (
                  <span className="animate-pulse">
                    {getTranslation(translations, "contact.form.sending")}
                  </span>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" aria-hidden />
                    {getTranslation(translations, "contact.form.send")}
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  )
}
