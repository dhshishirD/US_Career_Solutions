import { NextRequest, NextResponse } from 'next/server';
import { runAtsRadarBatch } from '@/lib/ats-radar';
import { hasServiceRoleKey } from '@/lib/supabase-admin';
import { getJobsList } from '@/lib/jobs-data';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET;

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Unauthorized cron trigger' }, { status: 401 });
  }

  try {
    if (!hasServiceRoleKey()) {
      return NextResponse.json({
        success: false,
        error: 'SUPABASE_SERVICE_ROLE_KEY is missing; cannot run ATS Radar.',
        fallbackStaticJobs: getJobsList().length,
      }, { status: 500 });
    }

    const result = await runAtsRadarBatch({
      batchSize: 15,
      maxJobsPerCompany: 6,
      autoPublish: true,
    });

    return NextResponse.json({
      success: true,
      message: `ATS Radar scanned ${result.scannedCompanies} companies, ingested ${result.ingestedJobs} verified jobs, closed ${result.closedJobs} stale jobs.`,
      ...result,
      executedAt: new Date().toISOString(),
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Sync failed';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
