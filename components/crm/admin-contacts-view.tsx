"use client"

import { useCallback, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { Download, LogOut, Plus, Search, Upload } from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"
import { ThemeToggle } from "@/components/theme-toggle"
import { eventDisplayName } from "@/lib/crm/events"
import { filtersToSearchParams } from "@/lib/crm/filters"
import type {
  ContactFilters,
  ContactWithRelations,
  EventRow,
  SegmentRow,
  TagRow,
} from "@/lib/crm/types"

const emptyFilters: ContactFilters = {}

type ContactDraft = {
  name: string
  company: string
  role: string
  industry: string
  city: string
  email: string
  whatsapp: string
  linkedinUrl: string
  interest: string
  notes: string
  consent: boolean
  tagNames: string
  eventSlug: string
}

const emptyDraft: ContactDraft = {
  name: "",
  company: "",
  role: "",
  industry: "",
  city: "",
  email: "",
  whatsapp: "",
  linkedinUrl: "",
  interest: "",
  notes: "",
  consent: false,
  tagNames: "",
  eventSlug: "",
}

function fromContact(contact: ContactWithRelations): ContactDraft {
  return {
    name: contact.name,
    company: contact.company ?? "",
    role: contact.role ?? "",
    industry: contact.industry ?? "",
    city: contact.city ?? "",
    email: contact.email ?? "",
    whatsapp: contact.whatsapp ?? "",
    linkedinUrl: contact.linkedin_url ?? "",
    interest: contact.interest ?? "",
    notes: contact.notes ?? "",
    consent: contact.consent,
    tagNames: contact.tags.map((tag) => tag.name).join(", "),
    eventSlug: "",
  }
}

function parseTagNames(value: string) {
  return value
    .split(/[;,]/)
    .map((tag) => tag.trim())
    .filter(Boolean)
}

export function AdminContactsView() {
  const router = useRouter()
  const [filters, setFilters] = useState<ContactFilters>(emptyFilters)
  const [contacts, setContacts] = useState<ContactWithRelations[]>([])
  const [total, setTotal] = useState(0)
  const [tags, setTags] = useState<TagRow[]>([])
  const [events, setEvents] = useState<EventRow[]>([])
  const [segments, setSegments] = useState<SegmentRow[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<ContactWithRelations | null>(null)
  const [draft, setDraft] = useState<ContactDraft>(emptyDraft)
  const [createOpen, setCreateOpen] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const [segmentOpen, setSegmentOpen] = useState(false)
  const [segmentName, setSegmentName] = useState("")
  const [notionDatabaseId, setNotionDatabaseId] = useState("")
  const [csvFile, setCsvFile] = useState<File | null>(null)
  const [importEvent, setImportEvent] = useState("")

  const queryString = useMemo(() => filtersToSearchParams(filters).toString(), [filters])

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const [contactsRes, tagsRes, eventsRes, segmentsRes] = await Promise.all([
        fetch(`/api/admin/contacts?${queryString}`),
        fetch("/api/admin/tags"),
        fetch("/api/admin/events"),
        fetch("/api/admin/segments"),
      ])
      if (contactsRes.status === 401) {
        router.replace("/admin/login")
        return
      }
      const contactsJson = (await contactsRes.json()) as {
        contacts?: ContactWithRelations[]
        total?: number
        error?: string
      }
      if (!contactsRes.ok) {
        toast.error(contactsJson.error || "No se pudieron cargar los contactos.")
        return
      }
      setContacts(contactsJson.contacts ?? [])
      setTotal(contactsJson.total ?? 0)
      if (tagsRes.ok) {
        const tagsJson = (await tagsRes.json()) as { tags: TagRow[] }
        setTags(tagsJson.tags)
      }
      if (eventsRes.ok) {
        const eventsJson = (await eventsRes.json()) as { events: EventRow[] }
        setEvents(eventsJson.events)
      }
      if (segmentsRes.ok) {
        const segmentsJson = (await segmentsRes.json()) as { segments: SegmentRow[] }
        setSegments(segmentsJson.segments)
      }
    } finally {
      setLoading(false)
    }
  }, [queryString, router])

  useEffect(() => {
    void load()
  }, [load])

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" })
    router.replace("/admin/login")
  }

  function openContact(contact: ContactWithRelations) {
    setSelected(contact)
    setDraft(fromContact(contact))
  }

  async function saveSelected(event: FormEvent) {
    event.preventDefault()
    if (!selected) return
    const response = await fetch(`/api/admin/contacts/${selected.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...draft,
        tagNames: parseTagNames(draft.tagNames),
        eventSlug: draft.eventSlug || undefined,
        source: "manual",
      }),
    })
    const payload = (await response.json()) as { contact?: ContactWithRelations; error?: string }
    if (!response.ok) {
      toast.error(payload.error || "No se pudo guardar.")
      return
    }
    toast.success("Contacto actualizado.")
    setSelected(payload.contact ?? null)
    if (payload.contact) setDraft(fromContact(payload.contact))
    await load()
  }

  async function createContact(event: FormEvent) {
    event.preventDefault()
    const response = await fetch("/api/admin/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...draft,
        tagNames: parseTagNames(draft.tagNames),
        eventSlug: draft.eventSlug || undefined,
        source: "manual",
      }),
    })
    const payload = (await response.json()) as { error?: string }
    if (!response.ok) {
      toast.error(payload.error || "No se pudo crear.")
      return
    }
    toast.success("Contacto agregado.")
    setCreateOpen(false)
    setDraft(emptyDraft)
    await load()
  }

  async function importCsv(event: FormEvent) {
    event.preventDefault()
    if (!csvFile) return
    const form = new FormData()
    form.set("file", csvFile)
    if (importEvent) form.set("eventSlug", importEvent)
    const response = await fetch("/api/admin/contacts/import", { method: "POST", body: form })
    const payload = (await response.json()) as { imported?: number; total?: number; error?: string }
    if (!response.ok) {
      toast.error(payload.error || "No se pudo importar.")
      return
    }
    toast.success(`Importados ${payload.imported} de ${payload.total}.`)
    setImportOpen(false)
    setCsvFile(null)
    await load()
  }

  async function saveSegment(event: FormEvent) {
    event.preventDefault()
    const response = await fetch("/api/admin/segments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: segmentName,
        filters,
        notionDatabaseId: notionDatabaseId || undefined,
      }),
    })
    const payload = (await response.json()) as { error?: string }
    if (!response.ok) {
      toast.error(payload.error || "No se pudo guardar el segmento.")
      return
    }
    toast.success("Segmento guardado.")
    setSegmentOpen(false)
    setSegmentName("")
    await load()
  }

  async function exportNotion(segment: SegmentRow) {
    const response = await fetch(`/api/admin/segments/${segment.id}/export-notion`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    })
    const payload = (await response.json()) as {
      error?: string
      total?: number
      created?: number
      updated?: number
    }
    if (!response.ok) {
      toast.error(payload.error || "No se pudo exportar a Notion.")
      return
    }
    toast.success(
      `Notion: ${payload.created} nuevos, ${payload.updated} actualizados (${payload.total}).`
    )
    await load()
  }

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <div>
            <p className="font-mono text-sm font-semibold">Contactos</p>
            <p className="text-xs text-muted-foreground">{total} en la base</p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="sm" onClick={() => void logout()}>
              <LogOut className="size-4" />
              Salir
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6">
        <Filters
          filters={filters}
          events={events}
          tags={tags}
          onChange={setFilters}
          onClear={() => setFilters(emptyFilters)}
        />

        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            onClick={() => {
              setDraft(emptyDraft)
              setCreateOpen(true)
            }}
          >
            <Plus className="size-4" />
            Nuevo
          </Button>
          <Button size="sm" variant="outline" onClick={() => setImportOpen(true)}>
            <Upload className="size-4" />
            Importar CSV
          </Button>
          <Button size="sm" variant="outline" asChild>
            <a href={`/api/admin/contacts/export?${queryString}`}>
              <Download className="size-4" />
              Exportar CSV
            </a>
          </Button>
          <Button size="sm" variant="outline" onClick={() => setSegmentOpen(true)}>
            Guardar segmento
          </Button>
        </div>

        {segments.length > 0 ? (
          <section className="space-y-2">
            <h2 className="text-sm font-medium">Segmentos</h2>
            <div className="flex flex-wrap gap-2">
              {segments.map((segment) => (
                <div
                  key={segment.id}
                  className="flex items-center gap-2 rounded-md border border-border px-3 py-2"
                >
                  <span className="text-sm">{segment.name}</span>
                  <Button size="sm" variant="ghost" onClick={() => setFilters(segment.filters)}>
                    Ver
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => void exportNotion(segment)}>
                    Notion
                  </Button>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section className="overflow-hidden rounded-lg border border-border">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead className="border-b border-border bg-muted/40 text-left">
                <tr>
                  <th className="px-3 py-2 font-medium">Nombre</th>
                  <th className="px-3 py-2 font-medium">Empresa</th>
                  <th className="px-3 py-2 font-medium">Contacto</th>
                  <th className="px-3 py-2 font-medium">Eventos</th>
                  <th className="px-3 py-2 font-medium">Tags</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td className="px-3 py-8 text-muted-foreground" colSpan={5}>
                      Cargando...
                    </td>
                  </tr>
                ) : contacts.length === 0 ? (
                  <tr>
                    <td className="px-3 py-8 text-muted-foreground" colSpan={5}>
                      No hay contactos con ese filtro.
                    </td>
                  </tr>
                ) : (
                  contacts.map((contact) => (
                    <tr
                      key={contact.id}
                      className="cursor-pointer border-b border-border last:border-0 hover:bg-muted/40"
                      onClick={() => openContact(contact)}
                    >
                      <td className="px-3 py-3">
                        <div className="font-medium">{contact.name}</div>
                        <div className="text-xs text-muted-foreground">{contact.role}</div>
                      </td>
                      <td className="px-3 py-3">
                        {contact.company}
                        {contact.city ? (
                          <div className="text-xs text-muted-foreground">{contact.city}</div>
                        ) : null}
                      </td>
                      <td className="px-3 py-3 text-xs">
                        <div>{contact.email}</div>
                        <div>{contact.whatsapp}</div>
                      </td>
                      <td className="px-3 py-3 text-xs">
                        {Array.from(
                          new Set(contact.touches.map((touch) => touch.event_slug).filter(Boolean))
                        )
                          .map((slug) => eventDisplayName(slug) ?? slug)
                          .join(", ")}
                      </td>
                      <td className="px-3 py-3">
                        <div className="flex flex-wrap gap-1">
                          {contact.tags.map((tag) => (
                            <Badge key={tag.id} variant="secondary">
                              {tag.name}
                            </Badge>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Sheet open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>{selected?.name}</SheetTitle>
            <SheetDescription>Editar datos, notas y etiquetas.</SheetDescription>
          </SheetHeader>
          {selected ? (
            <form className="space-y-4 p-4" onSubmit={(event) => void saveSelected(event)}>
              <ContactFields draft={draft} onChange={setDraft} events={events} />
              <div className="text-xs text-muted-foreground">
                Primera vez: {new Date(selected.first_seen_at).toLocaleString("es-AR")}
                <br />
                Última: {new Date(selected.last_seen_at).toLocaleString("es-AR")}
              </div>
              <ul className="space-y-1 text-xs text-muted-foreground">
                {selected.touches.map((touch) => (
                  <li key={touch.id}>
                    {new Date(touch.created_at).toLocaleString("es-AR")} · {touch.source}
                    {touch.event_slug
                      ? ` · ${eventDisplayName(touch.event_slug) ?? touch.event_slug}`
                      : ""}
                  </li>
                ))}
              </ul>
              <Button type="submit" className="w-full">
                Guardar
              </Button>
            </form>
          ) : null}
        </SheetContent>
      </Sheet>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nuevo contacto</DialogTitle>
            <DialogDescription>Para gente que conociste sin NFC.</DialogDescription>
          </DialogHeader>
          <form className="space-y-4" onSubmit={(event) => void createContact(event)}>
            <ContactFields draft={draft} onChange={setDraft} events={events} />
            <DialogFooter>
              <Button type="submit">Agregar</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={importOpen} onOpenChange={setImportOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Importar CSV</DialogTitle>
            <DialogDescription>
              Acepta export de Google Sheets o cola de LinkedIn. Columnas: nombre, empresa, rol,
              email, whatsapp, linkedin, ciudad, notas, evento, etiquetas.
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-4" onSubmit={(event) => void importCsv(event)}>
            <Input
              type="file"
              accept=".csv,text/csv"
              onChange={(event) => setCsvFile(event.target.files?.[0] ?? null)}
            />
            <div className="space-y-2">
              <Label htmlFor="import-event">Evento (opcional)</Label>
              <Input
                id="import-event"
                value={importEvent}
                onChange={(event) => setImportEvent(event.target.value)}
                placeholder="toyp-2026"
              />
            </div>
            <DialogFooter>
              <Button type="submit" disabled={!csvFile}>
                Importar
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={segmentOpen} onOpenChange={setSegmentOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Guardar segmento</DialogTitle>
            <DialogDescription>
              Queda el filtro actual. Después lo podés mandar a una base de Notion para terceros.
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-4" onSubmit={(event) => void saveSegment(event)}>
            <div className="space-y-2">
              <Label htmlFor="segment-name">Nombre</Label>
              <Input
                id="segment-name"
                value={segmentName}
                onChange={(event) => setSegmentName(event.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notion-db">Notion database ID (opcional)</Label>
              <Input
                id="notion-db"
                value={notionDatabaseId}
                onChange={(event) => setNotionDatabaseId(event.target.value)}
                placeholder="32 caracteres"
              />
            </div>
            <DialogFooter>
              <Button type="submit" disabled={!segmentName.trim()}>
                Guardar
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function Filters({
  filters,
  events,
  tags,
  onChange,
  onClear,
}: {
  filters: ContactFilters
  events: EventRow[]
  tags: TagRow[]
  onChange: (filters: ContactFilters) => void
  onClear: () => void
}) {
  return (
    <section className="grid gap-3 rounded-lg border border-border p-4 md:grid-cols-3 lg:grid-cols-4">
      <label className="relative md:col-span-2">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={filters.q ?? ""}
          placeholder="Buscar"
          className="pl-9"
          onChange={(event) => onChange({ ...filters, q: event.target.value || undefined })}
        />
      </label>
      <select
        className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
        value={filters.event ?? ""}
        onChange={(event) => onChange({ ...filters, event: event.target.value || undefined })}
      >
        <option value="">Todos los eventos</option>
        {events.map((event) => (
          <option key={event.slug} value={event.slug}>
            {event.name}
          </option>
        ))}
      </select>
      <Input
        type="date"
        value={filters.dateFrom ?? ""}
        onChange={(event) => onChange({ ...filters, dateFrom: event.target.value || undefined })}
      />
      <Input
        type="date"
        value={filters.dateTo ?? ""}
        onChange={(event) => onChange({ ...filters, dateTo: event.target.value || undefined })}
      />
      <Input
        placeholder="Empresa"
        value={filters.company ?? ""}
        onChange={(event) => onChange({ ...filters, company: event.target.value || undefined })}
      />
      <Input
        placeholder="Rol / industria"
        value={filters.role ?? ""}
        onChange={(event) => onChange({ ...filters, role: event.target.value || undefined })}
      />
      <Input
        placeholder="Industria"
        value={filters.industry ?? ""}
        onChange={(event) => onChange({ ...filters, industry: event.target.value || undefined })}
      />
      <Input
        placeholder="Ciudad"
        value={filters.city ?? ""}
        onChange={(event) => onChange({ ...filters, city: event.target.value || undefined })}
      />
      <select
        className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
        value={filters.tags?.[0] ?? ""}
        onChange={(event) =>
          onChange({ ...filters, tags: event.target.value ? [event.target.value] : undefined })
        }
      >
        <option value="">Todas las etiquetas</option>
        {tags.map((tag) => (
          <option key={tag.id} value={tag.name}>
            {tag.name}
          </option>
        ))}
      </select>
      <select
        className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
        value={filters.consent === undefined ? "" : String(filters.consent)}
        onChange={(event) =>
          onChange({
            ...filters,
            consent: event.target.value === "" ? undefined : event.target.value === "true",
          })
        }
      >
        <option value="">Consentimiento</option>
        <option value="true">Sí</option>
        <option value="false">No</option>
      </select>
      <Button variant="ghost" size="sm" onClick={onClear}>
        Limpiar
      </Button>
    </section>
  )
}

function ContactFields({
  draft,
  onChange,
  events,
}: {
  draft: ContactDraft
  onChange: (draft: ContactDraft) => void
  events: EventRow[]
}) {
  function set<K extends keyof ContactDraft>(key: K, value: ContactDraft[K]) {
    onChange({ ...draft, [key]: value })
  }
  return (
    <div className="grid gap-3">
      <Field label="Nombre">
        <Input value={draft.name} onChange={(event) => set("name", event.target.value)} required />
      </Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Empresa">
          <Input value={draft.company} onChange={(event) => set("company", event.target.value)} />
        </Field>
        <Field label="Rol">
          <Input value={draft.role} onChange={(event) => set("role", event.target.value)} />
        </Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Industria">
          <Input value={draft.industry} onChange={(event) => set("industry", event.target.value)} />
        </Field>
        <Field label="Ciudad">
          <Input value={draft.city} onChange={(event) => set("city", event.target.value)} />
        </Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Email">
          <Input value={draft.email} onChange={(event) => set("email", event.target.value)} />
        </Field>
        <Field label="WhatsApp">
          <Input value={draft.whatsapp} onChange={(event) => set("whatsapp", event.target.value)} />
        </Field>
      </div>
      <Field label="LinkedIn">
        <Input
          value={draft.linkedinUrl}
          onChange={(event) => set("linkedinUrl", event.target.value)}
        />
      </Field>
      <Field label="Interés">
        <Textarea
          value={draft.interest}
          onChange={(event) => set("interest", event.target.value)}
        />
      </Field>
      <Field label="Notas">
        <Textarea value={draft.notes} onChange={(event) => set("notes", event.target.value)} />
      </Field>
      <Field label="Etiquetas (separadas por coma)">
        <Input value={draft.tagNames} onChange={(event) => set("tagNames", event.target.value)} />
      </Field>
      <Field label="Sumar evento">
        <select
          className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
          value={draft.eventSlug}
          onChange={(event) => set("eventSlug", event.target.value)}
        >
          <option value="">Ninguno</option>
          {events.map((event) => (
            <option key={event.slug} value={event.slug}>
              {event.name}
            </option>
          ))}
        </select>
      </Field>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={draft.consent}
          onChange={(event) => set("consent", event.target.checked)}
        />
        Consentimiento para contactar
      </label>
    </div>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="space-y-1 text-sm">
      <span className="text-muted-foreground">{label}</span>
      {children}
    </label>
  )
}
