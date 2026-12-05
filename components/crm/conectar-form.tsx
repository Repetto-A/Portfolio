"use client"

import { useState, type FormEvent, type ReactNode } from "react"
import Link from "next/link"
import { Check, Download, Linkedin } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { eventDisplayName, getKnownEvent } from "@/lib/crm/events"
import { OWNER } from "@/lib/crm/owner"
import { CONTACT_SOURCES, type ContactSource } from "@/lib/crm/types"
import { ThemeToggle } from "@/components/theme-toggle"

type Props = {
  eventSlug?: string
  source?: string
}

const emptyForm = {
  name: "",
  company: "",
  role: "",
  linkedinUrl: "",
  email: "",
  whatsapp: "",
  interest: "",
  consent: false,
  website: "",
}

function parseSource(value: string | undefined): ContactSource {
  if (value && CONTACT_SOURCES.includes(value as ContactSource) && value !== "import") {
    return value as ContactSource
  }
  return "nfc"
}

export function ConectarForm({ eventSlug, source }: Props) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const [done, setDone] = useState(false)

  const eventName = eventDisplayName(eventSlug)
  const eventCity = getKnownEvent(eventSlug)?.city
  const resolvedSource = parseSource(source)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    if (!form.name.trim()) {
      setError("Falta el nombre.")
      return
    }
    if (!form.email.trim() && !form.whatsapp.trim()) {
      setError("Poné un email o un WhatsApp.")
      return
    }
    setPending(true)
    try {
      const response = await fetch("/api/conectar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          eventSlug: eventSlug || undefined,
          source: resolvedSource,
        }),
      })
      const payload = (await response.json()) as { error?: string; ok?: boolean }
      if (!response.ok) {
        setError(payload.error || "No se pudo guardar. Probá de nuevo.")
        return
      }
      setDone(true)
    } catch {
      setError("No hay red. Probá de nuevo.")
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-background">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="pointer-events-none absolute -top-32 -right-24 h-72 w-72 rounded-full bg-foreground/[0.04] blur-[90px]" />

      <header className="relative z-10 flex items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="font-mono text-sm font-semibold text-foreground">
          Alejandro Repetto
        </Link>
        <ThemeToggle />
      </header>

      <main className="relative z-10 mx-auto w-full max-w-md px-4 pb-16 pt-4 sm:px-6">
        {done ? (
          <Thanks eventName={eventName} />
        ) : (
          <>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Conectar
            </p>
            <h1 className="mt-3 font-mono text-3xl font-semibold leading-tight text-foreground">
              Hola.
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {eventName ? (
                <>
                  Nos cruzamos en <span className="text-foreground">{eventName}</span>
                  {eventCity ? ` · ${eventCity}` : ""}. Dejame tus datos y te escribo.
                </>
              ) : (
                <>Dejame tus datos y te escribo.</>
              )}
            </p>

            <form className="mt-8 space-y-5" onSubmit={onSubmit} noValidate>
              <Field label="Nombre" htmlFor="name" required>
                <Input
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                  className="h-12 text-base"
                />
              </Field>
              <Field label="Empresa" htmlFor="company">
                <Input
                  id="company"
                  name="company"
                  autoComplete="organization"
                  value={form.company}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, company: event.target.value }))
                  }
                  className="h-12 text-base"
                />
              </Field>
              <Field label="Rol" htmlFor="role">
                <Input
                  id="role"
                  name="role"
                  autoComplete="organization-title"
                  value={form.role}
                  onChange={(event) => setForm((prev) => ({ ...prev, role: event.target.value }))}
                  className="h-12 text-base"
                />
              </Field>
              <Field label="LinkedIn" htmlFor="linkedinUrl">
                <Input
                  id="linkedinUrl"
                  name="linkedinUrl"
                  inputMode="url"
                  placeholder="linkedin.com/in/..."
                  value={form.linkedinUrl}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, linkedinUrl: event.target.value }))
                  }
                  className="h-12 text-base"
                />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Email" htmlFor="email">
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={form.email}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, email: event.target.value }))
                    }
                    className="h-12 text-base"
                  />
                </Field>
                <Field label="WhatsApp" htmlFor="whatsapp">
                  <Input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+54 9 ..."
                    value={form.whatsapp}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, whatsapp: event.target.value }))
                    }
                    className="h-12 text-base"
                  />
                </Field>
              </div>
              <p className="text-xs text-muted-foreground">Email o WhatsApp, al menos uno.</p>
              <Field label="¿De qué te gustaría hablar?" htmlFor="interest">
                <Textarea
                  id="interest"
                  name="interest"
                  rows={3}
                  value={form.interest}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, interest: event.target.value }))
                  }
                  className="min-h-24 text-base"
                />
              </Field>
              <label className="flex min-h-11 items-center gap-3 text-sm leading-snug text-foreground">
                <input
                  type="checkbox"
                  className="size-4 rounded border-input"
                  checked={form.consent}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, consent: event.target.checked }))
                  }
                />
                Podés escribirme después.
              </label>
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, website: event.target.value }))
                  }
                />
              </div>
              {error ? (
                <p className="text-sm text-destructive" role="alert">
                  {error}
                </p>
              ) : null}
              <Button type="submit" size="lg" className="h-12 w-full text-base" disabled={pending}>
                {pending ? "Guardando..." : "Enviar"}
              </Button>
            </form>
          </>
        )}
      </main>
    </div>
  )
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string
  htmlFor: string
  required?: boolean
  children: ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>
        {label}
        {required ? <span className="text-muted-foreground"> *</span> : null}
      </Label>
      {children}
    </div>
  )
}

function Thanks({ eventName }: { eventName?: string }) {
  return (
    <div className="pt-6">
      <div className="flex size-12 items-center justify-center rounded-full border border-border bg-card">
        <Check className="size-5" />
      </div>
      <h1 className="mt-6 font-mono text-3xl font-semibold leading-tight text-foreground">
        Listo. Gracias.
      </h1>
      <p className="mt-3 text-base leading-relaxed text-muted-foreground">
        {eventName ? `Quedó registrado lo de ${eventName}. ` : null}
        Si querés, guardame a vos también.
      </p>
      <div className="mt-8 grid gap-3">
        <Button asChild variant="outline" size="lg" className="h-12 justify-start">
          <a href={OWNER.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin className="size-4" />
            LinkedIn
          </a>
        </Button>
        <Button asChild variant="outline" size="lg" className="h-12 justify-start">
          <a href={OWNER.x} target="_blank" rel="noopener noreferrer">
            <XMark />
            {OWNER.xHandle}
          </a>
        </Button>
        <Button asChild variant="outline" size="lg" className="h-12 justify-start">
          <a href={OWNER.instagram} target="_blank" rel="noopener noreferrer">
            <IgMark />
            {OWNER.igHandle}
          </a>
        </Button>
        <Button asChild size="lg" className="h-12 justify-start">
          <a href="/api/conectar/vcard">
            <Download className="size-4" />
            Descargar vCard
          </a>
        </Button>
      </div>
      <p className="mt-10 text-sm text-muted-foreground">
        <Link href="/" className="underline-offset-4 hover:underline">
          repetto-a.com
        </Link>
      </p>
    </div>
  )
}

function XMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path
        fill="currentColor"
        d="M18.9 3H21l-6.5 7.43L22 21h-5.7l-4.46-5.83L6.7 21H3.58l6.96-7.95L2 3h5.85l4.03 5.33L18.9 3Zm-1 16.2h1.58L7.17 4.7H5.48l12.42 14.5Z"
      />
    </svg>
  )
}

function IgMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm9.2 1.3a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4ZM12 8.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2Zm0 2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Z"
      />
    </svg>
  )
}
