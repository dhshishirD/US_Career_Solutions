import { NextRequest, NextResponse } from 'next/server';
import { getIngestSupabase } from '@/lib/supabase-admin';

export const runtime = 'nodejs';

function detectDevice(ua: string): 'mobile' | 'tablet' | 'desktop' {
  const lower = ua.toLowerCase();
  if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/.test(lower)) return 'tablet';
  if (/mobile|iphone|ipod|android.*mobile|blackberry|opera mini|iemobile/.test(lower)) return 'mobile';
  return 'desktop';
}

function normalizeReferrer(raw?: string): string {
  if (!raw || typeof raw !== 'string') return 'direct';
  try {
    const host = new URL(raw).hostname.replace(/^www\./, '').toLowerCase();
    if (!host || host.includes('uscareersolutions.online') || host.includes('localhost')) {
      return 'direct';
    }
    return host.slice(0, 80);
  } catch {
    return 'direct';
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return new NextResponse(null, { status: 204 });
    }

    const path = typeof body.path === 'string' ? body.path.slice(0, 200) : '/';
    if (path.startsWith('/admin')) {
      return new NextResponse(null, { status: 204 });
    }

    const eventType = body.event_type === 'action' ? 'action' : 'pageview';
    const actionName =
      eventType === 'action' && typeof body.action_name === 'string'
        ? body.action_name.slice(0, 80)
        : null;
    const sessionId =
      typeof body.session_id === 'string' && body.session_id.length > 0
        ? body.session_id.slice(0, 64)
        : 'anon-session';
    const visitorId =
      typeof body.visitor_id === 'string' && body.visitor_id.length > 0
        ? body.visitor_id.slice(0, 64)
        : sessionId;
    const isNewVisitor = Boolean(body.is_new_visitor);

    const ua = req.headers.get('user-agent') || '';
    const country = req.headers.get('x-vercel-ip-country') || 'Unknown';
    const device = detectDevice(ua);
    const referrerHost = normalizeReferrer(body.referrer);

    const supabase = getIngestSupabase();
    await supabase.from('site_events').insert({
      session_id: sessionId,
      visitor_id: visitorId,
      event_type: eventType,
      action_name: actionName,
      path,
      referrer_host: referrerHost,
      device,
      country,
      is_new_visitor: isNewVisitor,
    });

    if (eventType === 'pageview') {
      await supabase.rpc('increment_site_counter', {
        p_kind: 'view',
        p_key: path,
        p_delta: 1,
      });
    } else if (actionName) {
      const lower = actionName.toLowerCase();
      const counterKind =
        lower.includes('download') || lower.includes('docx') || lower.includes('starter_pack')
          ? 'download'
          : 'tool';
      await supabase.rpc('increment_site_counter', {
        p_kind: counterKind,
        p_key: actionName,
        p_delta: 1,
      });
    }
  } catch {
    // Never fail user requests due to analytics
  }

  return new NextResponse(null, { status: 204 });
}
