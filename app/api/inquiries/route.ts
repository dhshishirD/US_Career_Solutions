import { NextRequest, NextResponse } from 'next/server';
import { getAdminSupabase, getIngestSupabase } from '@/lib/supabase-admin';
import { isServerAdminAuthenticated } from '@/lib/admin-server-auth';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => null)) as {
      name?: string;
      whatsappNumber?: string;
      question?: string;
      pagePath?: string;
    } | null;

    const whatsappNumber = (body?.whatsappNumber || '').trim().slice(0, 40);
    const question = (body?.question || '').trim().slice(0, 1200);
    const name = (body?.name || 'Visitor').trim().slice(0, 80) || 'Visitor';
    const pagePath = (body?.pagePath || '/').trim().slice(0, 200) || '/';

    if (!whatsappNumber || whatsappNumber.replace(/\D/g, '').length < 7) {
      return NextResponse.json(
        { error: 'Please enter a valid WhatsApp number with country code.' },
        { status: 400 }
      );
    }

    if (!question || question.length < 4) {
      return NextResponse.json(
        { error: 'Please enter your question so our team can help.' },
        { status: 400 }
      );
    }

    const supabase = getIngestSupabase();
    const { error } = await supabase.from('inquiries').insert({
      name,
      whatsapp_number: whatsappNumber,
      question,
      page_path: pagePath,
      status: 'new',
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    await supabase.rpc('increment_site_counter', {
      p_kind: 'tool',
      p_key: 'inquiry_submitted',
      p_delta: 1,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to submit inquiry';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET() {
  if (!(await isServerAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ inquiries: [] }, { status: 200 });
  }

  const { data, error } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(200);

  if (error) {
    return NextResponse.json({ inquiries: [], error: error.message }, { status: 200 });
  }

  return NextResponse.json({ inquiries: data || [] });
}

export async function PATCH(req: NextRequest) {
  if (!(await isServerAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ error: 'Missing service role' }, { status: 500 });
  }

  const body = (await req.json().catch(() => null)) as {
    id?: string;
    status?: 'new' | 'contacted' | 'resolved';
  } | null;

  if (!body?.id || !body?.status) {
    return NextResponse.json({ error: 'Missing id or status' }, { status: 400 });
  }

  const { error } = await supabase
    .from('inquiries')
    .update({ status: body.status })
    .eq('id', body.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
