-- Personal contacts CRM for repetto-a.com
-- Apply in the Supabase SQL editor or: supabase db push
-- Public never reads. Inserts go through the Next.js server using the service role.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table if not exists public.events (
  slug text primary key,
  name text not null,
  city text,
  starts_on date,
  ends_on date,
  created_at timestamptz not null default now()
);

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  role text,
  industry text,
  city text,
  email text,
  email_normalized text,
  whatsapp text,
  whatsapp_normalized text,
  linkedin_url text,
  linkedin_normalized text,
  interest text,
  consent boolean not null default false,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  first_seen_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  constraint contacts_email_or_whatsapp_chk check (
    email_normalized is not null or whatsapp_normalized is not null or linkedin_normalized is not null
  )
);

create unique index if not exists contacts_email_normalized_uidx
  on public.contacts (email_normalized)
  where email_normalized is not null;

create unique index if not exists contacts_linkedin_normalized_uidx
  on public.contacts (linkedin_normalized)
  where linkedin_normalized is not null;

create index if not exists contacts_last_seen_idx on public.contacts (last_seen_at desc);
create index if not exists contacts_company_idx on public.contacts (lower(company));
create index if not exists contacts_city_idx on public.contacts (lower(city));
create index if not exists contacts_role_idx on public.contacts (lower(role));
create index if not exists contacts_name_idx on public.contacts (lower(name));

create table if not exists public.contact_touches (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid not null references public.contacts (id) on delete cascade,
  event_slug text,
  source text not null check (source in ('nfc', 'qr', 'manual', 'import')),
  user_agent text,
  ip_hash text,
  created_at timestamptz not null default now()
);

create index if not exists contact_touches_contact_idx on public.contact_touches (contact_id, created_at desc);
create index if not exists contact_touches_event_idx on public.contact_touches (event_slug, created_at desc);
create index if not exists contact_touches_ip_idx on public.contact_touches (ip_hash, created_at desc);

alter table public.contact_touches
  add constraint contact_touches_event_fk
  foreign key (event_slug) references public.events (slug)
  on delete set null;

create table if not exists public.tags (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  name_normalized text not null,
  created_at timestamptz not null default now()
);

create unique index if not exists tags_name_normalized_uidx on public.tags (name_normalized);

create table if not exists public.contact_tags (
  contact_id uuid not null references public.contacts (id) on delete cascade,
  tag_id uuid not null references public.tags (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (contact_id, tag_id)
);

create table if not exists public.segments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  filters jsonb not null default '{}'::jsonb,
  export_fields text[] not null default array[
    'name',
    'company',
    'role',
    'email',
    'whatsapp',
    'linkedin_url'
  ]::text[],
  notion_database_id text,
  last_exported_at timestamptz,
  last_export_count int,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.segment_exports (
  id uuid primary key default gen_random_uuid(),
  segment_id uuid not null references public.segments (id) on delete cascade,
  contact_id uuid not null references public.contacts (id) on delete cascade,
  notion_database_id text not null,
  notion_page_id text not null,
  exported_at timestamptz not null default now(),
  unique (segment_id, contact_id, notion_database_id)
);

create table if not exists public.capture_rate_limits (
  ip_hash text primary key,
  window_started_at timestamptz not null default now(),
  hit_count int not null default 0
);

-- ---------------------------------------------------------------------------
-- Triggers
-- ---------------------------------------------------------------------------

create or replace function public.crm_set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists contacts_set_updated_at on public.contacts;
create trigger contacts_set_updated_at
  before update on public.contacts
  for each row execute procedure public.crm_set_updated_at();

drop trigger if exists segments_set_updated_at on public.segments;
create trigger segments_set_updated_at
  before update on public.segments
  for each row execute procedure public.crm_set_updated_at();

-- ---------------------------------------------------------------------------
-- Seed known events (NFC slugs)
-- ---------------------------------------------------------------------------

insert into public.events (slug, name, city)
values
  ('toyp-2026', 'TOYP Santa Fe 2026', 'Santa Fe'),
  ('aleph-rosario', 'Aleph Rosario', 'Rosario'),
  ('nasa-space-apps-rosario', 'NASA Space Apps Rosario', 'Rosario'),
  ('argentina-capital-week', 'Argentina Capital Week', 'Buenos Aires')
on conflict (slug) do update
  set name = excluded.name,
      city = excluded.city;

-- ---------------------------------------------------------------------------
-- RLS: nobody on the anon/authenticated keys can read or write.
-- The Next.js server uses SUPABASE_SERVICE_ROLE_KEY (bypasses RLS).
-- ---------------------------------------------------------------------------

alter table public.events enable row level security;
alter table public.contacts enable row level security;
alter table public.contact_touches enable row level security;
alter table public.tags enable row level security;
alter table public.contact_tags enable row level security;
alter table public.segments enable row level security;
alter table public.segment_exports enable row level security;
alter table public.capture_rate_limits enable row level security;

revoke all on table public.events from anon, authenticated;
revoke all on table public.contacts from anon, authenticated;
revoke all on table public.contact_touches from anon, authenticated;
revoke all on table public.tags from anon, authenticated;
revoke all on table public.contact_tags from anon, authenticated;
revoke all on table public.segments from anon, authenticated;
revoke all on table public.segment_exports from anon, authenticated;
revoke all on table public.capture_rate_limits from anon, authenticated;

grant all on table public.events to service_role;
grant all on table public.contacts to service_role;
grant all on table public.contact_touches to service_role;
grant all on table public.tags to service_role;
grant all on table public.contact_tags to service_role;
grant all on table public.segments to service_role;
grant all on table public.segment_exports to service_role;
grant all on table public.capture_rate_limits to service_role;
