import { NextRequest, NextResponse } from 'next/server';
import { getIngestSupabase } from '@/lib/supabase-admin';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const kind = req.nextUrl.searchParams.get('kind') || 'view';
  const key = req.nextUrl.searchParams.get('key') || '/';

  try {
    const supabase = getIngestSupabase();
    const { data, error } = await supabase
      .from('site_counters')
      .select('count')
      .eq('kind', kind)
      .eq('key', key)
      .maybeSingle();

    if (error) {
      return NextResponse.json({ kind, key, count: 0 }, { status: 200 });
    }
    return NextResponse.json({ kind, key, count: Number(data?.count || 0) }, { status: 200 });
  } catch {
    return NextResponse.json({ kind, key, count: 0 }, { status: 200 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => null)) as {
      kind?: 'view' | 'download' | 'tool';
      key?: string;
    } | null;

    if (!body?.key || !body?.kind) {
      return NextResponse.json({ count: 0 }, { status: 400 });
    }

    const kind = ['view', 'download', 'tool'].includes(body.kind) ? body.kind : 'view';
    const key = body.key.slice(0, 200);
    if (key.startsWith('/admin')) {
      return NextResponse.json({ count: 0 }, { status: 200 });
    }

    const supabase = getIngestSupabase();
    const { data, error } = await supabase.rpc('increment_site_counter', {
      p_kind: kind,
      p_key: key,
      p_delta: 1,
    });

    if (error) {
      return NextResponse.json({ kind, key, count: 0 }, { status: 200 });
    }
    return NextResponse.json({ kind, key, count: Number(data || 0) }, { status: 200 });
  } catch {
    return NextResponse.json({ count: 0 }, { status: 200 });
  }
}
