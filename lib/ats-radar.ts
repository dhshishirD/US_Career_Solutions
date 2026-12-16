import crypto from 'crypto';
import { getAdminSupabase } from './supabase-admin';
import { TARGET_COMPANIES_SEED, AtsPlatform, CompanySector } from './target-companies-seed';
import { JobCategory, VisaSponsorshipType } from './types';

export interface TargetCompanyRow {
  id: string;
  slug: string;
  name: string;
  sector: CompanySector;
  hq_location: string;
  career_url: string;
  official_domain: string;
  ats_type: AtsPlatform;
  ats_board_url: string;
  median_salary_band: string;
  h1b_cap_exempt: boolean;
  visa_sponsorship_history: string;
  remote_friendly: boolean;
  logo_url: string | null;
  last_checked_at: string | null;
  last_error: string | null;
  active_jobs_count: number;
  status: 'active' | 'paused' | 'error';
}

export interface RawAtsPosting {
  ats_job_id: string;
  title: string;
  location: string;
  official_apply_url: string;
  posted_at: string;
  description_text: string;
}

export interface AiExtractedJob {
  employer: string;
  title: string;
  location: string;
  work_mode: 'Remote' | 'Hybrid' | 'Onsite' | 'Not stated';
  salary_text: string;
  salary_min: number | null;
  salary_max: number | null;
  visa_sponsorship_stated: string;
  visa_type: VisaSponsorshipType;
  h1b_cap_exempt: boolean;
  education: string;
  experience_years: string;
  deadline: string;
  official_apply_url: string;
  ats_keywords: string[];
  required_documents: string[];
  category: JobCategory;
  ai_summary_html: string;
}

const TRUSTED_ATS_HOSTS = [
  'greenhouse.io',
  'lever.co',
  'ashbyhq.com',
  'myworkdayjobs.com',
  'myworkdaysite.com',
  'icims.com',
  'taleo.net',
  'oraclecloud.com',
  'eightfold.ai',
  'avature.net',
  'workable.com',
];

const SCAM_RED_FLAGS = [
  'registration fee',
  'processing fee',
  'visa fee required from candidate',
  'pay to apply',
  'bkash',
  'nagad',
  'whatsapp only',
  'telegram only',
];

export function stripHtml(html: string): string {
  const decoded = html
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&#x27;/gi, "'")
    .replace(/&amp;/gi, '&')
    .replace(/&nbsp;/gi, ' ');

  return decoded
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<\/(p|div|li|h[1-6]|br|tr)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n\n')
    .trim();
}

export function isTrustedApplyUrl(urlStr: string, officialDomain: string): boolean {
  try {
    const parsed = new URL(urlStr);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    const domain = officialDomain.toLowerCase().replace(/^www\./, '');
    if (host === domain || host.endsWith(`.${domain}`)) return true;
    return TRUSTED_ATS_HOSTS.some((atsHost) => host === atsHost || host.endsWith(`.${atsHost}`));
  } catch {
    return false;
  }
}

export function hasScamRedFlag(text: string): boolean {
  const lower = text.toLowerCase();
  return SCAM_RED_FLAGS.some((flag) => lower.includes(flag));
}

const US_STATE_CODES =
  'AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY|DC';

const NON_US_LOCATIONS_RX =
  /\b(australia|sydney|melbourne|united kingdom|uk|london|manchester|canada|toronto|vancouver|montreal|germany|berlin|munich|france|paris|india|bengaluru|bangalore|mumbai|hyderabad|singapore|japan|tokyo|brazil|sao paulo|mexico|ireland|dublin|netherlands|amsterdam|poland|warsaw|krakow|spain|madrid|barcelona|israel|tel aviv|korea|seoul|china|beijing|shanghai|taiwan|apac|emea|latam|europe)\b/i;

export function isUsOrGlobalRemoteLocation(location: string, title = ''): boolean {
  const loc = location.trim();
  const combined = `${loc} ${title}`;
  if (/\b(worldwide|anywhere|global)\b/i.test(combined)) return true;

  const hasUsSignal =
    /\b(united states|usa|u\.s\.|u\.s\.a\.|us remote|remote - us|san francisco|new york|seattle|austin|boston|chicago|los angeles|atlanta|houston|denver|miami|san jose|palo alto|cambridge|baltimore|philadelphia|cleveland|rochester|ann arbor)\b/i.test(
      loc
    ) || new RegExp(`(?:,\\s*|\\s+)(?:${US_STATE_CODES})(?:\\b|\\s|\\)|$)`).test(loc);

  if (hasUsSignal) return true;
  if (NON_US_LOCATIONS_RX.test(combined)) return false;
  if (/\bremote\b/i.test(loc)) return true;
  return false;
}

function buildSlug(title: string, company: string, atsJobId: string): string {
  const base = `${title}-${company}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  const hash = crypto.createHash('sha1').update(`${company}:${atsJobId}`).digest('hex').slice(0, 6);
  return `${base}-${hash}`;
}

async function fetchJsonWithTimeout(url: string, timeoutMs = 8000): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'USCareerSolutions-ATS-Radar/2.0 (+https://www.uscareersolutions.online)',
        Accept: 'application/json',
      },
      cache: 'no-store',
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchTextWithTimeout(url: string, timeoutMs = 8000): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'USCareerSolutions-ATS-Radar/2.0 (+https://www.uscareersolutions.online)',
        Accept: 'text/html,application/xhtml+xml',
      },
      cache: 'no-store',
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchCompanyAtsPostings(company: TargetCompanyRow): Promise<RawAtsPosting[]> {
  if (company.ats_type === 'greenhouse') {
    const data = (await fetchJsonWithTimeout(company.ats_board_url)) as {
      jobs?: Array<{
        id?: string | number;
        title?: string;
        location?: { name?: string };
        absolute_url?: string;
        updated_at?: string;
        content?: string;
      }>;
    };
    const jobs = Array.isArray(data?.jobs) ? data.jobs : [];
    return jobs
      .filter((j) => j.id && j.title && j.absolute_url)
      .map((j) => ({
        ats_job_id: String(j.id),
        title: String(j.title).trim(),
        location: j.location?.name?.trim() || company.hq_location,
        official_apply_url: String(j.absolute_url),
        posted_at: j.updated_at ? new Date(j.updated_at).toISOString() : new Date().toISOString(),
        description_text: stripHtml(String(j.content || '')).slice(0, 8000),
      }));
  }

  if (company.ats_type === 'lever') {
    const data = (await fetchJsonWithTimeout(company.ats_board_url)) as Array<{
      id?: string;
      text?: string;
      categories?: { location?: string };
      hostedUrl?: string;
      createdAt?: number;
      descriptionPlain?: string;
      lists?: Array<{ text?: string; content?: string }>;
    }>;
    const jobs = Array.isArray(data) ? data : [];
    return jobs
      .filter((j) => j.id && j.text && j.hostedUrl)
      .map((j) => {
        const listText = (j.lists || [])
          .map((l) => `${l.text || ''}: ${stripHtml(l.content || '')}`)
          .join(' ');
        return {
          ats_job_id: String(j.id),
          title: String(j.text).trim(),
          location: j.categories?.location?.trim() || company.hq_location,
          official_apply_url: String(j.hostedUrl),
          posted_at: j.createdAt ? new Date(j.createdAt).toISOString() : new Date().toISOString(),
          description_text: `${j.descriptionPlain || ''} ${listText}`.trim().slice(0, 8000),
        };
      });
  }

  if (company.ats_type === 'ashby') {
    const data = (await fetchJsonWithTimeout(company.ats_board_url)) as {
      jobs?: Array<{
        id?: string;
        title?: string;
        location?: string;
        jobUrl?: string;
        publishedAt?: string;
        descriptionPlain?: string;
      }>;
    };
    const jobs = Array.isArray(data?.jobs) ? data.jobs : [];
    return jobs
      .filter((j) => j.id && j.title && j.jobUrl)
      .map((j) => ({
        ats_job_id: String(j.id),
        title: String(j.title).trim(),
        location: j.location?.trim() || company.hq_location,
        official_apply_url: String(j.jobUrl),
        posted_at: j.publishedAt ? new Date(j.publishedAt).toISOString() : new Date().toISOString(),
        description_text: String(j.descriptionPlain || '').trim().slice(0, 8000),
      }));
  }

  // Workday / iCIMS / custom_html: extract embedded JobPosting JSON-LD if present
  const html = await fetchTextWithTimeout(company.ats_board_url);
  const ldMatches = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const results: RawAtsPosting[] = [];
  for (const m of ldMatches) {
    try {
      const parsed = JSON.parse(m[1]);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      for (const item of items) {
        if (item && item['@type'] === 'JobPosting' && item.title && item.url) {
          results.push({
            ats_job_id: crypto.createHash('sha1').update(String(item.url)).digest('hex').slice(0, 12),
            title: String(item.title).trim(),
            location:
              item.jobLocation?.address?.addressLocality ||
              company.hq_location,
            official_apply_url: String(item.url),
            posted_at: item.datePosted ? new Date(item.datePosted).toISOString() : new Date().toISOString(),
            description_text: stripHtml(String(item.description || '')).slice(0, 8000),
          });
        }
      }
    } catch {
      // Ignore malformed JSON-LD blocks
    }
  }
  return results;
}

const TECH_KEYWORDS = [
  'TypeScript', 'JavaScript', 'React', 'Next.js', 'Python', 'Golang', 'Java', 'C++', 'Rust',
  'AWS', 'GCP', 'Azure', 'Kubernetes', 'Docker', 'Terraform', 'PostgreSQL', 'SQL', 'Snowflake',
  'Databricks', 'PyTorch', 'TensorFlow', 'LLM', 'Machine Learning', 'Distributed Systems',
  'REST API', 'GraphQL', 'CI/CD', 'Data Engineering',
];

const GENERAL_KEYWORDS = [
  'Enterprise Sales', 'Account Management', 'B2B SaaS', 'CRM', 'Pipeline Management',
  'Stakeholder Management', 'Cross-Functional Leadership', 'Clinical Research', 'Epic EHR',
  'HIPAA', 'Biostatistics', 'Financial Modeling', 'Quantitative Research', 'Risk Management',
  'Product Management', 'Security', 'Compliance', 'Project Management',
];

function inferCategory(sector: CompanySector, title: string): JobCategory {
  const t = title.toLowerCase();
  if (sector === 'cap_exempt_hospital_uni' || /\bnurse\b|\brn\b|\bclinical\b|\bphysician\b|\bmedical\b|\bpatient\b/.test(t)) {
    return 'Healthcare & Nursing';
  }
  if (sector === 'finance_quant_consulting' || /\bfinance\b|\bquant\b|\banalyst\b|\bconsult|\baccounting\b/.test(t)) {
    return 'Business & Finance';
  }
  if (/\bdata\b|\bai\b|\bml\b|\bmachine learning\b|\bscientist\b/.test(t)) {
    return 'Data, AI Training & Annotation';
  }
  if (/\bsupport\b|\bcustomer\b|\bsuccess\b/.test(t)) {
    return 'Customer Support & Helpdesk';
  }
  if (/\bsales\b|\bmarketing\b|\bgrowth\b|\baccount\b/.test(t)) {
    return 'Marketing & Sales';
  }
  if (/\bmechanical\b|\belectrical\b|\bhardware\b|\bmanufacturing\b/.test(t)) {
    return 'Engineering';
  }
  return 'Software & Tech';
}

function deterministicExtract(company: TargetCompanyRow, raw: RawAtsPosting): AiExtractedJob {
  const combined = `${raw.title} ${raw.location} ${raw.description_text}`;
  const lower = combined.toLowerCase();

  let work_mode: AiExtractedJob['work_mode'] = 'Not stated';
  if (/\bremote\b|\banywhere\b|\bdistributed\b/.test(lower)) work_mode = 'Remote';
  else if (/\bhybrid\b/.test(lower)) work_mode = 'Hybrid';
  else if (/\bonsite\b|\bon-site\b|\bin-office\b/.test(lower)) work_mode = 'Onsite';

  // Salary extraction (only if explicitly printed in posting)
  let salary_text = 'Not stated in job posting';
  let salary_min: number | null = null;
  let salary_max: number | null = null;
  const salaryRangeMatch = combined.match(/\$(\d{2,3}),(\d{3})\s*[-–to]+\s*\$(\d{2,3}),(\d{3})/);
  if (salaryRangeMatch) {
    salary_min = Number(`${salaryRangeMatch[1]}${salaryRangeMatch[2]}`);
    salary_max = Number(`${salaryRangeMatch[3]}${salaryRangeMatch[4]}`);
    salary_text = `$${salary_min.toLocaleString()} – $${salary_max.toLocaleString()} / year`;
  } else {
    const hourlyMatch = combined.match(/\$(\d{2,3}(?:\.\d{2})?)\s*[-–to]+\s*\$(\d{2,3}(?:\.\d{2})?)\s*(?:\/hr|per hour|an hour)/i);
    if (hourlyMatch) {
      salary_text = `$${hourlyMatch[1]} – $${hourlyMatch[2]} / hour`;
    }
  }

  let visa_sponsorship_stated = 'Not stated in job posting';
  const isUsPersonOnly =
    /\b(itar|export control|u\.s\. person|us person|u\.s\. citizen|us citizen|lawful permanent resident|security clearance)\b/i.test(
      lower
    );
  const isUsOnlyRemote =
    /\b(remote\s*[-–—]\s*us|remote\s*[-–—]\s*usa|us remote only|u\.s\. only|us only|must reside in the u\.?s\.?)\b/i.test(
      lower
    );
  const isGlobalW8ben =
    /\b(worldwide|anywhere in the world|global remote|work from anywhere|w-8ben|w8ben|international contractor)\b/i.test(
      lower
    );

  let visa_type: VisaSponsorshipType = company.h1b_cap_exempt
    ? 'Cap-Exempt H-1B'
    : work_mode === 'Remote' && isGlobalW8ben && !isUsOnlyRemote
      ? 'US Remote (Contractor/W-8BEN)'
      : 'H-1B Sponsor';

  if (isUsPersonOnly) {
    visa_sponsorship_stated = 'U.S. Person / Citizen or Permanent Resident required (ITAR / Export Control)';
    visa_type = 'U.S. Citizen / GC (Direct Hire)';
  } else if (/will not sponsor|unable to sponsor|no sponsorship|must be authorized to work in the u\.?s\.? without sponsorship/i.test(lower)) {
    visa_sponsorship_stated = 'No visa sponsorship stated in posting';
    visa_type = 'Requires US Auth';
  } else if (isUsOnlyRemote && work_mode === 'Remote') {
    visa_sponsorship_stated = 'US-based remote only (requires US work authorization)';
    visa_type = 'Requires US Auth';
  } else if (/visa sponsorship|h-1b|h1b|sponsor work authorization/i.test(lower)) {
    visa_sponsorship_stated = 'Visa sponsorship mentioned in posting';
  } else if (company.h1b_cap_exempt) {
    visa_sponsorship_stated = 'Cap-Exempt H-1B eligible employer (not explicitly detailed in posting)';
  }

  let education = 'Not stated in job posting';
  if (/\bph\.?d\b|\bdoctorate\b/i.test(lower)) education = "PhD / Doctorate (or equivalent experience)";
  else if (/\bmaster'?s\b|\bm\.?s\.?\b|\bmba\b/i.test(lower)) education = "Master's degree or equivalent";
  else if (/\bbachelor'?s\b|\bb\.?s\.?\b|\bb\.?a\.?\b|\bbsn\b/i.test(lower)) education = "Bachelor's degree or equivalent";

  const expMatch = combined.match(/(\d+\+?\s*(?:to|-|–)?\s*\d*\s*years? of (?:relevant |professional )?experience)/i);
  const experience_years = expMatch ? expMatch[1] : 'Not stated in job posting';

  const deadlineMatch = combined.match(/(?:apply by|deadline|closing date)[:\s]+([A-Za-z]+\s+\d{1,2},?\s+\d{4})/i);
  const deadline = deadlineMatch ? deadlineMatch[1] : 'Not stated in job posting';

  const category = inferCategory(company.sector, raw.title);
  const isTechRole =
    category === 'Software & Tech' ||
    category === 'Engineering' ||
    category === 'Data, AI Training & Annotation';

  const catalog = isTechRole ? [...TECH_KEYWORDS, ...GENERAL_KEYWORDS] : GENERAL_KEYWORDS;
  const ats_keywords = catalog
    .filter((kw) => new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(combined))
    .slice(0, 10);

  const required_documents = ['ATS-Compliant US Resume (PDF or DOCX)'];
  if (/cover letter/i.test(lower)) required_documents.push('Tailored Cover Letter');
  if (/portfolio|github/i.test(lower)) required_documents.push('Portfolio / GitHub Links');

  const ai_summary_html = `<p>Official role posted directly on <strong>${company.name}</strong>'s ${company.ats_type.toUpperCase()} careers portal (${raw.location}). ${
    salary_text !== 'Not stated in job posting'
      ? `Compensation listed in posting: <strong>${salary_text}</strong>.`
      : `Compensation is not stated in the official posting.`
  }</p>`;

  return {
    employer: company.name,
    title: raw.title,
    location: raw.location,
    work_mode,
    salary_text,
    salary_min,
    salary_max,
    visa_sponsorship_stated,
    visa_type,
    h1b_cap_exempt: company.h1b_cap_exempt,
    education,
    experience_years,
    deadline,
    official_apply_url: raw.official_apply_url,
    ats_keywords,
    required_documents,
    category,
    ai_summary_html,
  };
}

export async function extractJobWithAI(
  company: TargetCompanyRow,
  raw: RawAtsPosting
): Promise<AiExtractedJob> {
  const base = deterministicExtract(company, raw);

  const prompt = `Extract structured job facts strictly from this official job posting.
RULES:
- NEVER invent salaries, visa sponsorship, deadlines, education, or experience.
- If a field is not explicitly present in the text, return "Not stated in job posting".
- Return ONLY valid JSON with keys: work_mode ("Remote"|"Hybrid"|"Onsite"|"Not stated"), salary_text, visa_sponsorship_stated, education, experience_years, deadline, ats_keywords (array of up to 10 exact skill keywords from the posting), required_documents (array), ai_summary_html (2 concise grounded sentences in <p>...</p>).

Company: ${company.name}
Role: ${raw.title}
Location: ${raw.location}
Posting Text:
${raw.description_text.slice(0, 4500)}`;

  // 1. Try Google Gemini Free Tier if GEMINI_API_KEY is configured
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json', temperature: 0.1 },
          }),
        }
      );
      if (res.ok) {
        const json = (await res.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          const parsed = JSON.parse(text) as Partial<AiExtractedJob>;
          return {
            ...base,
            work_mode: parsed.work_mode || base.work_mode,
            salary_text: parsed.salary_text || base.salary_text,
            visa_sponsorship_stated: parsed.visa_sponsorship_stated || base.visa_sponsorship_stated,
            education: parsed.education || base.education,
            experience_years: parsed.experience_years || base.experience_years,
            deadline: parsed.deadline || base.deadline,
            ats_keywords: Array.isArray(parsed.ats_keywords) && parsed.ats_keywords.length > 0
              ? parsed.ats_keywords.slice(0, 10)
              : base.ats_keywords,
            required_documents: Array.isArray(parsed.required_documents) && parsed.required_documents.length > 0
              ? parsed.required_documents
              : base.required_documents,
            ai_summary_html: parsed.ai_summary_html || base.ai_summary_html,
          };
        }
      }
    } catch {
      // Fall through to Cloudflare Workers AI / deterministic fallback
    }
  }

  // 2. Optional Cloudflare Workers AI REST API (free tier) if configured
  const cfAccount = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const cfToken = process.env.CLOUDFLARE_API_TOKEN?.trim();
  if (cfAccount && cfToken) {
    try {
      const res = await fetch(
        `https://api.cloudflare.com/client/v4/accounts/${cfAccount}/ai/run/@cf/meta/llama-3.1-8b-instruct`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${cfToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messages: [{ role: 'user', content: prompt }],
            response_format: { type: 'json_object' },
          }),
        }
      );
      if (res.ok) {
        const json = (await res.json()) as { result?: { response?: string } };
        const rawResp = json.result?.response;
        if (rawResp) {
          const parsed = JSON.parse(rawResp) as Partial<AiExtractedJob>;
          return {
            ...base,
            work_mode: parsed.work_mode || base.work_mode,
            salary_text: parsed.salary_text || base.salary_text,
            visa_sponsorship_stated: parsed.visa_sponsorship_stated || base.visa_sponsorship_stated,
            education: parsed.education || base.education,
            experience_years: parsed.experience_years || base.experience_years,
            deadline: parsed.deadline || base.deadline,
            ats_keywords: Array.isArray(parsed.ats_keywords) && parsed.ats_keywords.length > 0
              ? parsed.ats_keywords.slice(0, 10)
              : base.ats_keywords,
            required_documents: Array.isArray(parsed.required_documents) && parsed.required_documents.length > 0
              ? parsed.required_documents
              : base.required_documents,
            ai_summary_html: parsed.ai_summary_html || base.ai_summary_html,
          };
        }
      }
    } catch {
      // Fall through to deterministic fallback
    }
  }

  return base;
}

export async function ensureTargetCompaniesSeeded(): Promise<{ seeded: number }> {
  const supabase = getAdminSupabase();
  if (!supabase) return { seeded: 0 };

  const { count } = await supabase
    .from('target_companies')
    .select('id', { count: 'exact', head: true });

  if ((count || 0) >= 200) {
    return { seeded: 0 };
  }

  const { error } = await supabase
    .from('target_companies')
    .upsert(TARGET_COMPANIES_SEED, { onConflict: 'slug', ignoreDuplicates: false });

  if (error) {
    throw new Error(`Failed seeding target_companies: ${error.message}`);
  }
  return { seeded: TARGET_COMPANIES_SEED.length };
}

export async function runAtsRadarBatch(options?: {
  batchSize?: number;
  maxJobsPerCompany?: number;
  autoPublish?: boolean;
  companySlug?: string;
}): Promise<{
  scannedCompanies: number;
  ingestedJobs: number;
  closedJobs: number;
  errors: Array<{ company: string; error: string }>;
}> {
  const supabase = getAdminSupabase();
  if (!supabase) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is required for ATS Radar');
  }

  await ensureTargetCompaniesSeeded();

  const batchSize = Math.min(25, Math.max(1, options?.batchSize ?? 12));
  const maxJobsPerCompany = Math.min(15, Math.max(1, options?.maxJobsPerCompany ?? 6));
  const autoPublish = options?.autoPublish ?? true;

  let query = supabase
    .from('target_companies')
    .select('*')
    .eq('status', 'active');

  if (options?.companySlug) {
    query = query.eq('slug', options.companySlug);
  } else {
    query = query
      .order('last_checked_at', { ascending: true, nullsFirst: true })
      .limit(batchSize);
  }

  const { data: companies, error: fetchErr } = await query;
  if (fetchErr) {
    throw new Error(fetchErr.message);
  }

  const list = (companies || []) as TargetCompanyRow[];
  let ingestedJobs = 0;
  let closedJobs = 0;
  const errors: Array<{ company: string; error: string }> = [];

  for (const company of list) {
    const nowIso = new Date().toISOString();
    try {
      const postings = await fetchCompanyAtsPostings(company);
      const validPostings = postings
        .filter((p) => isTrustedApplyUrl(p.official_apply_url, company.official_domain))
        .filter((p) => !hasScamRedFlag(`${p.title} ${p.description_text}`))
        .filter((p) => isUsOrGlobalRemoteLocation(p.location, p.title));

      const currentIds = new Set(validPostings.map((p) => p.ats_job_id));
      const topPostings = validPostings.slice(0, maxJobsPerCompany);

      for (const raw of topPostings) {
        const extracted = await extractJobWithAI(company, raw);
        const slug = buildSlug(raw.title, company.name, raw.ats_job_id);
        const rawHash = crypto
          .createHash('sha1')
          .update(`${raw.title}|${raw.location}|${raw.description_text.slice(0, 500)}`)
          .digest('hex');

        const reviewStatus = autoPublish ? 'active' : 'pending';
        const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

        const { error: upsertErr } = await supabase.from('verified_jobs').upsert(
          {
            id: `${company.slug}-${raw.ats_job_id}`.slice(0, 120),
            slug,
            company_id: company.id,
            ats_type: company.ats_type,
            ats_job_id: raw.ats_job_id,
            title: extracted.title,
            company: company.name,
            category: extracted.category,
            location: extracted.location,
            is_remote: extracted.work_mode === 'Remote' || company.remote_friendly,
            work_mode: extracted.work_mode,
            visa_sponsorship: extracted.visa_type,
            sponsorship_confidence: company.h1b_cap_exempt ? 'high' : 'medium',
            salary_min: extracted.salary_min,
            salary_max: extracted.salary_max,
            salary_currency: 'USD',
            salary_text: extracted.salary_text,
            visa_sponsorship_stated: extracted.visa_sponsorship_stated,
            h1b_cap_exempt: extracted.h1b_cap_exempt,
            education: extracted.education,
            experience_years: extracted.experience_years,
            deadline_text: extracted.deadline,
            ats_keywords: extracted.ats_keywords,
            required_documents: extracted.required_documents,
            ai_summary_html: extracted.ai_summary_html,
            skills: extracted.ats_keywords.slice(0, 6),
            requirements: [
              `Education: ${extracted.education}`,
              `Experience: ${extracted.experience_years}`,
              `Work Mode: ${extracted.work_mode}`,
            ],
            description: raw.description_text || `${extracted.title} at ${company.name}`,
            source_name: `${company.name} Official ${company.ats_type.toUpperCase()}`,
            source_url: raw.official_apply_url,
            posted_at: raw.posted_at,
            last_verified_at: nowIso,
            expires_at: expiresAt,
            is_active: reviewStatus === 'active',
            review_status: reviewStatus,
            raw_hash: rawHash,
          },
          { onConflict: 'id' }
        );

        if (!upsertErr) {
          ingestedJobs += 1;
        }
      }

      // Close stale roles no longer present on the official ATS feed (only when feed returned jobs)
      if (validPostings.length > 0) {
        const { data: existingRows } = await supabase
          .from('verified_jobs')
          .select('id, ats_job_id')
          .eq('company_id', company.id)
          .eq('is_active', true);

        const toClose = (existingRows || [])
          .filter((r) => r.ats_job_id && !currentIds.has(String(r.ats_job_id)))
          .map((r) => String(r.id));

        if (toClose.length > 0) {
          await supabase
            .from('verified_jobs')
            .update({ is_active: false, review_status: 'closed' })
            .in('id', toClose);
          closedJobs += toClose.length;
        }
      }

      await supabase
        .from('target_companies')
        .update({
          last_checked_at: nowIso,
          last_error: null,
          active_jobs_count: validPostings.length,
        })
        .eq('id', company.id);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Scan failed';
      errors.push({ company: company.name, error: message });
      await supabase
        .from('target_companies')
        .update({
          last_checked_at: nowIso,
          last_error: message.slice(0, 240),
        })
        .eq('id', company.id);
    }
  }

  return {
    scannedCompanies: list.length,
    ingestedJobs,
    closedJobs,
    errors,
  };
}
