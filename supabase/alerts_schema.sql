-- Run once in your Supabase SQL Editor (Project: US-Career-Solutions)
-- Stores weekly job & scholarship alert subscribers from the Starter Pack opt-in card.

create table if not exists public.alert_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  track text not null default 'GRA/GTA Scholarships',
  created_at timestamptz not null default now(),
  unique (email, track)
);

alter table public.alert_subscribers enable row level security;

create policy "Anyone can subscribe to weekly alerts"
  on public.alert_subscribers for insert
  with check (true);
