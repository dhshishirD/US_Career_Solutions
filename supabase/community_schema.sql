-- Run this once in your Supabase SQL Editor (Project: US-Career-Solutions)
-- to store /community posts, polls, admit cards, likes, and replies globally.

create table if not exists public.community_posts (
  id text primary key,
  type text not null check (type in ('discussion', 'poll', 'admit')),
  cohort text not null,
  author text not null,
  author_role text not null default 'Community Member',
  title text not null,
  body text not null default '',
  likes integer not null default 0,
  poll_options jsonb,
  admit_details jsonb,
  replies jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.community_posts enable row level security;

create policy "Anyone can read community posts"
  on public.community_posts for select
  using (true);

create policy "Anyone can create community posts"
  on public.community_posts for insert
  with check (true);

create policy "Anyone can update likes, votes, and replies"
  on public.community_posts for update
  using (true);
