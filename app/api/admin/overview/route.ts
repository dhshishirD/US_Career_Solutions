import { NextRequest, NextResponse } from 'next/server';
import { isServerAdminAuthenticated } from '@/lib/admin-server-auth';
import { getAdminSupabase } from '@/lib/supabase-admin';

export const runtime = 'nodejs';

type SiteEventRow = {
  session_id: string;
  visitor_id: string;
  event_type: 'pageview' | 'action';
  action_name: string | null;
  path: string;
  referrer_host: string;
  device: string;
  country: string;
  is_new_visitor: boolean;
  created_at: string;
};

function getRangeBounds(range: string): { start: Date; end: Date } {
  const now = new Date();
  const startOfToday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));

  if (range === 'yesterday') {
    const start = new Date(startOfToday.getTime() - 24 * 60 * 60 * 1000);
    return { start, end: startOfToday };
  }
  if (range === '7d') {
    const start = new Date(startOfToday.getTime() - 6 * 24 * 60 * 60 * 1000);
    return { start, end: now };
  }
  if (range === '30d') {
    const start = new Date(startOfToday.getTime() - 29 * 24 * 60 * 60 * 1000);
    return { start, end: now };
  }
  return { start: startOfToday, end: now };
}

export async function GET(req: NextRequest) {
  if (!(await isServerAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ missingServiceRole: true }, { status: 200 });
  }

  const range = req.nextUrl.searchParams.get('range') || 'today';
  const { start, end } = getRangeBounds(range);
  const fiveMinsAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();

  const [eventsRes, liveRes, subsRes, postsRes, countersRes] = await Promise.all([
    supabase
      .from('site_events')
      .select(
        'session_id, visitor_id, event_type, action_name, path, referrer_host, device, country, is_new_visitor, created_at'
      )
      .gte('created_at', start.toISOString())
      .lte('created_at', end.toISOString())
      .order('created_at', { ascending: false })
      .limit(10000),
    supabase
      .from('site_events')
      .select('session_id, path, created_at')
      .gte('created_at', fiveMinsAgo)
      .order('created_at', { ascending: false })
      .limit(50),
    supabase
      .from('alert_subscribers')
      .select('id, email, track, created_at')
      .order('created_at', { ascending: false })
      .limit(1000),
    supabase
      .from('community_posts')
      .select('id, type, author_name, title, likes_count, created_at')
      .order('created_at', { ascending: false })
      .limit(100),
    supabase
      .from('site_counters')
      .select('kind, key, count')
      .order('count', { ascending: false })
      .limit(150),
  ]);

  const missingAnalyticsTable = Boolean(
    eventsRes.error && eventsRes.error.message.toLowerCase().includes('site_events')
  );

  const events: SiteEventRow[] = (eventsRes.data as SiteEventRow[]) || [];
  const liveRows = (liveRes.data as { session_id: string; path: string; created_at: string }[]) || [];
  const subscribers = (subsRes.data as { id: string; email: string; track: string; created_at: string }[]) || [];
  const communityPosts =
    (postsRes.data as {
      id: string;
      type: string;
      author_name: string;
      title: string;
      likes_count: number;
      created_at: string;
    }[]) || [];

  // Live right now
  const liveSessions = new Set(liveRows.map((r) => r.session_id));
  const seenLivePaths = new Map<string, number>();
  for (const r of liveRows) {
    if (!seenLivePaths.has(r.path)) {
      const ago = Math.max(1, Math.round((Date.now() - new Date(r.created_at).getTime()) / 1000));
      seenLivePaths.set(r.path, ago);
    }
  }
  const recentPaths = Array.from(seenLivePaths.entries())
    .slice(0, 6)
    .map(([path, agoSeconds]) => ({ path, agoSeconds }));

  // Core analytics aggregations
  const pageviews = events.filter((e) => e.event_type === 'pageview');
  const actions = events.filter((e) => e.event_type === 'action');

  const visitorSet = new Set(pageviews.map((e) => e.visitor_id));
  const sessionPageCounts = new Map<string, number>();
  const sessionEntry = new Map<string, { path: string; ts: string; source: string }>();
  const pageMap = new Map<string, { views: number; visitors: Set<string> }>();
  const dailyMap = new Map<string, number>();
  const deviceVisitors = new Map<string, Set<string>>();
  const countryVisitors = new Map<string, Set<string>>();
  const newVisitorIds = new Set<string>();
  const returningVisitorIds = new Set<string>();

  // Chronological pass for entry pages
  const chronological = [...pageviews].reverse();
  for (const ev of chronological) {
    sessionPageCounts.set(ev.session_id, (sessionPageCounts.get(ev.session_id) || 0) + 1);
    if (!sessionEntry.has(ev.session_id)) {
      sessionEntry.set(ev.session_id, {
        path: ev.path,
        ts: ev.created_at,
        source: ev.referrer_host || 'direct',
      });
    }

    const p = pageMap.get(ev.path) || { views: 0, visitors: new Set<string>() };
    p.views += 1;
    p.visitors.add(ev.visitor_id);
    pageMap.set(ev.path, p);

    const day = ev.created_at.slice(0, 10);
    dailyMap.set(day, (dailyMap.get(day) || 0) + 1);

    const dv = deviceVisitors.get(ev.device || 'desktop') || new Set<string>();
    dv.add(ev.visitor_id);
    deviceVisitors.set(ev.device || 'desktop', dv);

    const cv = countryVisitors.get(ev.country || 'Unknown') || new Set<string>();
    cv.add(ev.visitor_id);
    countryVisitors.set(ev.country || 'Unknown', cv);

    if (ev.is_new_visitor) newVisitorIds.add(ev.visitor_id);
    else returningVisitorIds.add(ev.visitor_id);
  }

  const sessionsCount = sessionPageCounts.size;
  const bouncedSessions = Array.from(sessionPageCounts.values()).filter((c) => c === 1).length;
  const bounceRate = sessionsCount > 0 ? Math.round((bouncedSessions / sessionsCount) * 100) : 0;
  const pagesPerSession =
    sessionsCount > 0 ? Number((pageviews.length / sessionsCount).toFixed(1)) : 0;

  // Entry pages & sources
  const entryMap = new Map<string, number>();
  const sourceMap = new Map<string, Set<string>>();
  for (const [sid, info] of sessionEntry.entries()) {
    entryMap.set(info.path, (entryMap.get(info.path) || 0) + 1);
    const sSet = sourceMap.get(info.source) || new Set<string>();
    sSet.add(sid);
    sourceMap.set(info.source, sSet);
  }

  // Actions
  const actionMap = new Map<string, { count: number; visitors: Set<string> }>();
  for (const act of actions) {
    const key = act.action_name || 'unknown';
    const cur = actionMap.get(key) || { count: 0, visitors: new Set<string>() };
    cur.count += 1;
    cur.visitors.add(act.visitor_id);
    actionMap.set(key, cur);
  }

  const starterPackDownloads = actionMap.get('starter_pack_download')?.count || 0;
  const whatsappClicks = actionMap.get('whatsapp_click')?.count || 0;

  // Funnel
  const highIntentVisitors = new Set(
    pageviews
      .filter(
        (e) =>
          e.path.startsWith('/scholarships') ||
          e.path.startsWith('/jobs') ||
          e.path.startsWith('/tools') ||
          e.path.startsWith('/services')
      )
      .map((e) => e.visitor_id)
  ).size;
  const starterVisitors = actionMap.get('starter_pack_download')?.visitors.size || 0;
  const advisorVisitors = new Set([
    ...(actionMap.get('whatsapp_click')?.visitors || []),
    ...(actionMap.get('services_click')?.visitors || []),
  ]).size;

  const baseVisited = Math.max(visitorSet.size, 1);
  const funnel = [
    { label: 'Visited site', count: visitorSet.size, pct: visitorSet.size > 0 ? 100 : 0 },
    {
      label: 'Explored Jobs, Scholarships or Tools',
      count: highIntentVisitors,
      pct: Math.round((highIntentVisitors / baseVisited) * 100),
    },
    {
      label: 'Downloaded Starter Pack / Subscribed',
      count: starterVisitors,
      pct: Math.round((starterVisitors / baseVisited) * 100),
    },
    {
      label: 'Clicked Services or WhatsApp',
      count: advisorVisitors,
      pct: Math.round((advisorVisitors / baseVisited) * 100),
    },
  ];

  // Subscriber stats
  const periodSubscribers = subscribers.filter(
    (s) => s.created_at >= start.toISOString() && s.created_at <= end.toISOString()
  ).length;
  const trackMap = new Map<string, number>();
  for (const sub of subscribers) {
    trackMap.set(sub.track, (trackMap.get(sub.track) || 0) + 1);
  }

  return NextResponse.json({
    missingServiceRole: false,
    missingAnalyticsTable,
    liveNow: {
      activeSessions: liveSessions.size,
      recentPaths,
    },
    kpis: {
      visitors: visitorSet.size,
      sessions: sessionsCount,
      pageViews: pageviews.length,
      bounceRate,
      pagesPerSession,
      totalSubscribers: subscribers.length,
      periodSubscribers,
      starterPackDownloads,
      whatsappClicks,
      communityPostsCount: communityPosts.length,
    },
    viewsPerDay: Array.from(dailyMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([date, views]) => ({ date, views })),
    funnel,
    topPages: Array.from(pageMap.entries())
      .map(([path, v]) => ({ path, views: v.views, visitors: v.visitors.size }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 12),
    entryPages: Array.from(entryMap.entries())
      .map(([path, sessions]) => ({ path, sessions }))
      .sort((a, b) => b.sessions - a.sessions)
      .slice(0, 10),
    sources: Array.from(sourceMap.entries())
      .map(([source, sSet]) => ({ source, sessions: sSet.size }))
      .sort((a, b) => b.sessions - a.sessions)
      .slice(0, 10),
    actions: Array.from(actionMap.entries())
      .map(([action, v]) => ({ action, count: v.count, visitors: v.visitors.size }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 12),
    devices: Array.from(deviceVisitors.entries())
      .map(([device, v]) => ({ device, visitors: v.size }))
      .sort((a, b) => b.visitors - a.visitors),
    countries: Array.from(countryVisitors.entries())
      .map(([country, v]) => ({ country, visitors: v.size }))
      .sort((a, b) => b.visitors - a.visitors)
      .slice(0, 10),
    newVsReturning: {
      newVisitors: newVisitorIds.size,
      returningVisitors: returningVisitorIds.size,
    },
    trackCounts: Array.from(trackMap.entries())
      .map(([track, count]) => ({ track, count }))
      .sort((a, b) => b.count - a.count),
    countersBreakdown: (() => {
      const rows = (countersRes.data || []) as { kind: string; key: string; count: number }[];
      return {
        views: rows.filter((r) => r.kind === 'view').slice(0, 12),
        downloads: rows.filter((r) => r.kind === 'download').slice(0, 12),
        tools: rows.filter((r) => r.kind === 'tool').slice(0, 12),
      };
    })(),
    subscribers,
    communityPosts,
  });
}
