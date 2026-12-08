-- Run once in your Supabase SQL Editor (Project: US-Career-Solutions)
-- Lightweight privacy-friendly analytics events for the /admin Command Center.

create table if not exists public.site_events (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  visitor_id text not null,
  event_type text not null check (event_type in ('pageview', 'action')),
  action_name text,
  path text not null,
  referrer_host text not null default 'direct',
  device text not null default 'desktop',
  country text not null default 'Unknown',
  is_new_visitor boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists site_events_created_at_idx on public.site_events (created_at desc);
create index if not exists site_events_type_created_idx on public.site_events (event_type, created_at desc);

alter table public.site_events enable row level security;

-- Public browsers may insert events; only service_role (server-side /admin) can read or delete.
create policy "Allow public event inserts"
  on public.site_events for insert
  with check (true);
