# Contacts CRM (Supabase)

Operator notes for applying the schema. This is not a public page.

## Apply the migration

1. Create a dedicated Supabase project (do not reuse unrelated products).
2. SQL Editor → paste `supabase/migrations/20261205000000_crm_contacts.sql` → Run.
3. Confirm Table Editor shows: `contacts`, `contact_touches`, `events`, `tags`, `contact_tags`, `segments`, `segment_exports`, `capture_rate_limits`.
4. Settings → API: copy Project URL and `service_role` key into Vercel env vars (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`). Never put the service role in `NEXT_PUBLIC_*`.

RLS is on. `anon` / `authenticated` cannot read or write. Only the Next.js server with the service role can.

## NFC URL

```
https://repetto-a.com/conectar?evento=toyp-2026&src=nfc
```

Known slugs: `toyp-2026`, `aleph-rosario`, `nasa-space-apps-rosario`, `argentina-capital-week`. Any kebab-case slug works; unknown ones are stored too.

`src` can be `nfc`, `qr`, or `manual`.
