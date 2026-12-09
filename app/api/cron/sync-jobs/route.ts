import { NextRequest, NextResponse } from 'next/server';
import { fetchLiveRemoteAndUSJobs } from '@/lib/ingestion';
import { addOrUpdateJobs, getJobsList } from '@/lib/jobs-data';
import { upsertVerifiedJobs } from '@/lib/jobs-repository';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  // Check authorization header if CRON_SECRET is configured in environment
  const authHeader = request.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET;

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Unauthorized cron trigger' }, { status: 401 });
  }

  try {
    const fetched = await fetchLiveRemoteAndUSJobs();
    if (fetched.length > 0) {
      addOrUpdateJobs(fetched);
    }

    const dbResult = await upsertVerifiedJobs(fetched);
    const currentTotal = getJobsList().length;

    return NextResponse.json({
      success: true,
      message: `Sync completed. Ingested ${fetched.length} fresh jobs (${dbResult.mode}: persisted ${dbResult.persisted}, auto-expired ${dbResult.expiredCount}).`,
      newlyIngested: fetched.length,
      persistedToSupabase: dbResult.persisted,
      autoExpired: dbResult.expiredCount,
      persistenceMode: dbResult.mode,
      totalActiveJobs: currentTotal,
      executedAt: new Date().toISOString()
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Sync failed';
    return NextResponse.json({
      success: false,
      error: msg
    }, { status: 500 });
  }
}
