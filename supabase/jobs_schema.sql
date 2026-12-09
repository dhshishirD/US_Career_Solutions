-- Persistent Verified Jobs Table for US Career Solutions (/jobs)
-- Run in Supabase SQL Editor to enable persistent daily sync & 30-day auto-expiry.

CREATE TABLE IF NOT EXISTS public.verified_jobs (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  category TEXT NOT NULL,
  location TEXT NOT NULL,
  is_remote BOOLEAN NOT NULL DEFAULT true,
  visa_sponsorship TEXT NOT NULL,
  sponsorship_confidence TEXT NOT NULL DEFAULT 'medium',
  salary_min INTEGER,
  salary_max INTEGER,
  salary_currency TEXT NOT NULL DEFAULT 'USD',
  skills TEXT[] NOT NULL DEFAULT '{}',
  requirements TEXT[] NOT NULL DEFAULT '{}',
  description TEXT NOT NULL,
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  posted_at TIMESTAMPTZ NOT NULL,
  last_verified_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_verified_jobs_active_expires
  ON public.verified_jobs (is_active, expires_at DESC);

CREATE INDEX IF NOT EXISTS idx_verified_jobs_visa_track
  ON public.verified_jobs (visa_sponsorship);

CREATE INDEX IF NOT EXISTS idx_verified_jobs_posted_at
  ON public.verified_jobs (posted_at DESC);

ALTER TABLE public.verified_jobs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read verified jobs" ON public.verified_jobs;
CREATE POLICY "Public read verified jobs"
  ON public.verified_jobs
  FOR SELECT
  TO anon, authenticated
  USING (true);
