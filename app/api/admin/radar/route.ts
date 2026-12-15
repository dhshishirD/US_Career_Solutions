import { NextRequest, NextResponse } from 'next/server';
import { isServerAdminAuthenticated } from '@/lib/admin-server-auth';
import { getAdminSupabase } from '@/lib/supabase-admin';
import { ensureTargetCompaniesSeeded, runAtsRadarBatch } from '@/lib/ats-radar';

export const runtime = 'nodejs';

export async function GET() {
  if (!(await isServerAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ missingServiceRole: true }, { status: 200 });
  }

  const [companiesRes, jobsRes, countersRes] = await Promise.all([
    supabase
      .from('target_companies')
      .select('*')
      .order('sector', { ascending: true })
      .order('name', { ascending: true }),
    supabase
      .from('verified_jobs')
      .select(
        'id, slug, title, company, location, ats_type, salary_text, visa_sponsorship, visa_sponsorship_stated, work_mode, education, experience_years, deadline_text, ats_keywords, source_url, review_status, is_active, posted_at, last_verified_at'
      )
      .order('posted_at', { ascending: false })
      .limit(200),
    supabase
      .from('site_counters')
      .select('kind, key, count, updated_at')
      .order('count', { ascending: false })
      .limit(100),
  ]);

  return NextResponse.json({
    companies: companiesRes.data || [],
    jobs: jobsRes.data || [],
    counters: countersRes.data || [],
    errors: {
      companies: companiesRes.error?.message || null,
      jobs: jobsRes.error?.message || null,
      counters: countersRes.error?.message || null,
    },
  });
}

export async function POST(req: NextRequest) {
  if (!(await isServerAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ error: 'Missing SUPABASE_SERVICE_ROLE_KEY' }, { status: 500 });
  }

  const body = (await req.json().catch(() => null)) as {
    action?: 'seed' | 'scan_batch' | 'update_job_status';
    batchSize?: number;
    autoPublish?: boolean;
    companySlug?: string;
    jobId?: string;
    reviewStatus?: 'pending' | 'active' | 'closed' | 'rejected';
    salaryText?: string;
  } | null;

  if (!body?.action) {
    return NextResponse.json({ error: 'Missing action' }, { status: 400 });
  }

  try {
    if (body.action === 'seed') {
      const res = await ensureTargetCompaniesSeeded();
      return NextResponse.json({ success: true, ...res });
    }

    if (body.action === 'scan_batch') {
      const res = await runAtsRadarBatch({
        batchSize: body.batchSize ?? 12,
        maxJobsPerCompany: 6,
        autoPublish: body.autoPublish ?? true,
        companySlug: body.companySlug,
      });
      return NextResponse.json({ success: true, ...res });
    }

    if (body.action === 'update_job_status' && body.jobId && body.reviewStatus) {
      const updates: Record<string, unknown> = {
        review_status: body.reviewStatus,
        is_active: body.reviewStatus === 'active',
      };
      if (typeof body.salaryText === 'string' && body.salaryText.trim()) {
        updates.salary_text = body.salaryText.trim();
      }
      const { error } = await supabase
        .from('verified_jobs')
        .update(updates)
        .eq('id', body.jobId);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Unsupported action' }, { status: 400 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Action failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
