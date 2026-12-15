import { JobPosting } from './types';
import { getJobsList } from './jobs-data';
import { getAdminSupabase, getIngestSupabase } from './supabase-admin';
import { stripHtml } from './ats-radar';

export function buildJobSlug(title: string, company: string, id: string): string {
  const base = `${title}-${company}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 68);
  const suffix = id
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '')
    .slice(-6);
  return `${base}-${suffix || 'job'}`;
}

function mapDbRowToJob(row: Record<string, unknown>): JobPosting {
  const postedDate = String(row.posted_at || new Date().toISOString());
  const expiresAt = row.expires_at ? String(row.expires_at) : undefined;
  const isExpired = expiresAt ? new Date(expiresAt).getTime() <= Date.now() : false;

  return {
    id: String(row.id),
    slug: String(row.slug || buildJobSlug(String(row.title), String(row.company), String(row.id))),
    title: String(row.title),
    company: String(row.company),
    location: String(row.location || 'Worldwide Remote'),
    isRemote: Boolean(row.is_remote),
    category: (row.category as JobPosting['category']) || 'Software & Tech',
    salaryMin: typeof row.salary_min === 'number' ? row.salary_min : undefined,
    salaryMax: typeof row.salary_max === 'number' ? row.salary_max : undefined,
    salaryCurrency: String(row.salary_currency || 'USD'),
    visaSponsorship:
      (row.visa_sponsorship as JobPosting['visaSponsorship']) ||
      'US Remote (Contractor/W-8BEN)',
    sponsorshipConfidence:
      (row.sponsorship_confidence as JobPosting['sponsorshipConfidence']) || 'medium',
    description: stripHtml(String(row.description || '')),
    requirements: Array.isArray(row.requirements)
      ? (row.requirements as string[])
      : [],
    skills: Array.isArray(row.skills) ? (row.skills as string[]) : [],
    sourceName: row.source_name ? String(row.source_name) : 'Verified Portal',
    sourceUrl: String(row.source_url || 'https://www.uscareersolutions.online/jobs'),
    atsType: (row.ats_type as JobPosting['atsType']) || 'direct',
    postedDate,
    lastVerifiedAt: row.last_verified_at ? String(row.last_verified_at) : postedDate,
    expiresAt,
    isActive: typeof row.is_active === 'boolean' ? row.is_active && !isExpired : !isExpired,
    workMode: (row.work_mode as JobPosting['workMode']) || 'Not stated',
    salaryText: row.salary_text ? String(row.salary_text) : 'Not stated in job posting',
    visaSponsorshipStated: row.visa_sponsorship_stated
      ? String(row.visa_sponsorship_stated)
      : 'Not stated in job posting',
    h1bCapExempt: Boolean(row.h1b_cap_exempt),
    education: row.education ? String(row.education) : 'Not stated in job posting',
    experienceYears: row.experience_years ? String(row.experience_years) : 'Not stated in job posting',
    deadlineText: row.deadline_text ? String(row.deadline_text) : 'Not stated in job posting',
    atsKeywords: Array.isArray(row.ats_keywords) ? (row.ats_keywords as string[]) : [],
    requiredDocuments: Array.isArray(row.required_documents)
      ? (row.required_documents as string[])
      : [],
    aiSummaryHtml: row.ai_summary_html ? String(row.ai_summary_html) : undefined,
    reviewStatus: (row.review_status as JobPosting['reviewStatus']) || 'active',
  };
}

export function normalizeStaticJob(job: JobPosting): JobPosting {
  const postedMs = new Date(job.postedDate).getTime() || Date.now();
  const expiresAt = job.expiresAt || new Date(postedMs + 30 * 24 * 60 * 60 * 1000).toISOString();
  return {
    ...job,
    slug: job.slug || buildJobSlug(job.title, job.company, job.id),
    sourceName: job.sourceName || 'Direct Employer',
    lastVerifiedAt: job.lastVerifiedAt || job.postedDate,
    expiresAt,
    isActive: job.isActive !== false,
  };
}

export async function getActiveJobs(limit = 150): Promise<JobPosting[]> {
  const staticNormalized = getJobsList()
    .map(normalizeStaticJob)
    .sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());

  try {
    const supabase = getIngestSupabase();
    const nowIso = new Date().toISOString();
    const { data, error } = await supabase
      .from('verified_jobs')
      .select('*')
      .eq('is_active', true)
      .gt('expires_at', nowIso)
      .order('posted_at', { ascending: false })
      .limit(limit);

    if (error || !data || data.length === 0) {
      return staticNormalized;
    }

    const dbJobs = data.map((row) => mapDbRowToJob(row as Record<string, unknown>));
    const seenIds = new Set(dbJobs.map((j) => j.id));
    const merged = [...dbJobs, ...staticNormalized.filter((j) => !seenIds.has(j.id))];
    return merged.slice(0, limit);
  } catch {
    return staticNormalized;
  }
}

export async function getClosedJobs(limit = 12): Promise<JobPosting[]> {
  try {
    const supabase = getIngestSupabase();
    const { data, error } = await supabase
      .from('verified_jobs')
      .select('*')
      .or('is_active.eq.false,review_status.eq.closed')
      .order('last_verified_at', { ascending: false })
      .limit(limit);

    if (error || !data) return [];
    return data.map((row) => mapDbRowToJob(row as Record<string, unknown>));
  } catch {
    return [];
  }
}

export async function getJobBySlug(slug: string): Promise<JobPosting | null> {
  try {
    const supabase = getIngestSupabase();
    const { data, error } = await supabase
      .from('verified_jobs')
      .select('*')
      .eq('slug', slug)
      .maybeSingle();

    if (!error && data) {
      return mapDbRowToJob(data as Record<string, unknown>);
    }
  } catch {
    // Fall back to static seed jobs
  }

  const staticNormalized = getJobsList().map(normalizeStaticJob);
  return staticNormalized.find((j) => j.slug === slug || j.id === slug) || null;
}

export async function upsertVerifiedJobs(jobs: JobPosting[]): Promise<{
  persisted: number;
  expiredCount: number;
  mode: 'supabase' | 'memory-fallback';
}> {
  const admin = getAdminSupabase();
  if (!admin) {
    return { persisted: 0, expiredCount: 0, mode: 'memory-fallback' };
  }

  const nowIso = new Date().toISOString();
  let expiredCount = 0;

  try {
    const { data: expiredRows } = await admin
      .from('verified_jobs')
      .update({ is_active: false })
      .eq('is_active', true)
      .lte('expires_at', nowIso)
      .select('id');

    expiredCount = expiredRows?.length || 0;
  } catch {
    // Table may not exist yet before SQL migration is run
  }

  if (jobs.length === 0) {
    return { persisted: 0, expiredCount, mode: 'supabase' };
  }

  const rows = jobs.map((j) => {
    const n = normalizeStaticJob(j);
    return {
      id: n.id,
      slug: n.slug,
      title: n.title,
      company: n.company,
      category: n.category,
      location: n.location,
      is_remote: n.isRemote,
      visa_sponsorship: n.visaSponsorship,
      sponsorship_confidence: n.sponsorshipConfidence,
      salary_min: n.salaryMin ?? null,
      salary_max: n.salaryMax ?? null,
      salary_currency: n.salaryCurrency || 'USD',
      skills: n.skills || [],
      requirements: n.requirements || [],
      description: n.description,
      source_name: n.sourceName || 'Verified Portal',
      source_url: n.sourceUrl,
      posted_at: n.postedDate,
      last_verified_at: n.lastVerifiedAt || nowIso,
      expires_at: n.expiresAt,
      is_active: true,
    };
  });

  const { error } = await admin
    .from('verified_jobs')
    .upsert(rows, { onConflict: 'id' });

  if (error) {
    console.warn('Supabase verified_jobs upsert warning:', error.message);
    return { persisted: 0, expiredCount, mode: 'memory-fallback' };
  }

  return { persisted: rows.length, expiredCount, mode: 'supabase' };
}
