-- US Career Solutions: Top-200 ATS Radar + AI Verification Queue + Atomic Live Counters
-- Run once in Supabase SQL Editor (Project: US-Career-Solutions)

-- 1. Top 200 Target Companies Registry
CREATE TABLE IF NOT EXISTS public.target_companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  sector TEXT NOT NULL CHECK (sector IN (
    'big_tech_ai',
    'cap_exempt_hospital_uni',
    'finance_quant_consulting',
    'biotech_pharma_health',
    'remote_w8ben_saas'
  )),
  hq_location TEXT NOT NULL,
  career_url TEXT NOT NULL,
  official_domain TEXT NOT NULL,
  ats_type TEXT NOT NULL CHECK (ats_type IN (
    'greenhouse', 'lever', 'ashby', 'workday', 'icims', 'custom_html'
  )),
  ats_board_url TEXT NOT NULL,
  median_salary_band TEXT NOT NULL DEFAULT 'Not stated',
  h1b_cap_exempt BOOLEAN NOT NULL DEFAULT false,
  visa_sponsorship_history TEXT NOT NULL DEFAULT 'Not stated',
  remote_friendly BOOLEAN NOT NULL DEFAULT false,
  logo_url TEXT,
  last_checked_at TIMESTAMPTZ,
  last_error TEXT,
  active_jobs_count INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused', 'error')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_target_companies_sector ON public.target_companies (sector);
CREATE INDEX IF NOT EXISTS idx_target_companies_ats_type ON public.target_companies (ats_type);
CREATE INDEX IF NOT EXISTS idx_target_companies_last_checked ON public.target_companies (last_checked_at ASC NULLS FIRST);

ALTER TABLE public.target_companies ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read target companies" ON public.target_companies;
CREATE POLICY "Public read target companies"
  ON public.target_companies
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- 2. Extend verified_jobs for ATS Radar + AI Verification Queue
ALTER TABLE public.verified_jobs
  ADD COLUMN IF NOT EXISTS company_id UUID REFERENCES public.target_companies(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS ats_type TEXT,
  ADD COLUMN IF NOT EXISTS ats_job_id TEXT,
  ADD COLUMN IF NOT EXISTS work_mode TEXT DEFAULT 'Not stated' CHECK (work_mode IN ('Remote', 'Hybrid', 'Onsite', 'Not stated')),
  ADD COLUMN IF NOT EXISTS salary_text TEXT NOT NULL DEFAULT 'Not stated in job posting',
  ADD COLUMN IF NOT EXISTS visa_sponsorship_stated TEXT NOT NULL DEFAULT 'Not stated in job posting',
  ADD COLUMN IF NOT EXISTS h1b_cap_exempt BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS education TEXT NOT NULL DEFAULT 'Not stated in job posting',
  ADD COLUMN IF NOT EXISTS experience_years TEXT NOT NULL DEFAULT 'Not stated in job posting',
  ADD COLUMN IF NOT EXISTS deadline_text TEXT NOT NULL DEFAULT 'Not stated in job posting',
  ADD COLUMN IF NOT EXISTS ats_keywords TEXT[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS required_documents TEXT[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS ai_summary_html TEXT,
  ADD COLUMN IF NOT EXISTS review_status TEXT NOT NULL DEFAULT 'active'
    CHECK (review_status IN ('pending', 'active', 'closed', 'rejected')),
  ADD COLUMN IF NOT EXISTS raw_hash TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_verified_jobs_company_ats_id
  ON public.verified_jobs (company_id, ats_job_id)
  WHERE ats_job_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_verified_jobs_review_status
  ON public.verified_jobs (review_status, posted_at DESC);

CREATE INDEX IF NOT EXISTS idx_verified_jobs_company_id
  ON public.verified_jobs (company_id);

-- 3. Atomic Live Counters (page/guide views, .docx downloads, tool usage)
CREATE TABLE IF NOT EXISTS public.site_counters (
  kind TEXT NOT NULL CHECK (kind IN ('view', 'download', 'tool')),
  key TEXT NOT NULL,
  count BIGINT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (kind, key)
);

ALTER TABLE public.site_counters ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read site counters" ON public.site_counters;
CREATE POLICY "Public read site counters"
  ON public.site_counters
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE OR REPLACE FUNCTION public.increment_site_counter(
  p_kind TEXT,
  p_key TEXT,
  p_delta BIGINT DEFAULT 1
)
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_new_count BIGINT;
BEGIN
  INSERT INTO public.site_counters (kind, key, count, updated_at)
  VALUES (p_kind, p_key, GREATEST(0, p_delta), NOW())
  ON CONFLICT (kind, key)
  DO UPDATE SET
    count = public.site_counters.count + GREATEST(0, p_delta),
    updated_at = NOW()
  RETURNING count INTO v_new_count;

  RETURN v_new_count;
END;
$$;

-- 4. Historical Backfill from site_events (safe to re-run)
INSERT INTO public.site_counters (kind, key, count, updated_at)
SELECT
  'view' AS kind,
  path AS key,
  COUNT(*)::BIGINT AS count,
  MAX(created_at) AS updated_at
FROM public.site_events
WHERE event_type = 'pageview'
  AND path IS NOT NULL
  AND path NOT LIKE '/admin%'
GROUP BY path
ON CONFLICT (kind, key) DO UPDATE
SET count = GREATEST(public.site_counters.count, EXCLUDED.count);

INSERT INTO public.site_counters (kind, key, count, updated_at)
SELECT
  CASE
    WHEN action_name ILIKE '%download%' OR action_name ILIKE '%docx%' OR action_name ILIKE '%starter_pack%' THEN 'download'
    ELSE 'tool'
  END AS kind,
  COALESCE(NULLIF(action_name, ''), path) AS key,
  COUNT(*)::BIGINT AS count,
  MAX(created_at) AS updated_at
FROM public.site_events
WHERE event_type = 'action'
  AND (action_name IS NOT NULL OR path LIKE '/tools%')
GROUP BY 1, 2
ON CONFLICT (kind, key) DO UPDATE
SET count = GREATEST(public.site_counters.count, EXCLUDED.count);
