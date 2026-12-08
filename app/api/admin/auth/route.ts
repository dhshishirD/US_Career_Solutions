import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  isAdminConfigured,
  isServerAdminAuthenticated,
  signAdminToken,
  verifyAdminPassword,
} from '@/lib/admin-server-auth';
import { hasServiceRoleKey } from '@/lib/supabase-admin';

export const runtime = 'nodejs';

export async function GET() {
  const authenticated = await isServerAdminAuthenticated();
  return NextResponse.json({
    authenticated,
    configured: isAdminConfigured(),
    hasServiceRole: hasServiceRoleKey(),
  });
}

export async function POST(req: NextRequest) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: 'ADMIN_PASSWORD is not configured in Vercel environment variables.' },
      { status: 503 }
    );
  }

  const body = await req.json().catch(() => null);
  const password = typeof body?.password === 'string' ? body.password : '';

  if (!verifyAdminPassword(password)) {
    return NextResponse.json({ error: 'Invalid admin password.' }, { status: 401 });
  }

  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
  const token = signAdminToken(Date.now() + sevenDaysMs);
  if (!token) {
    return NextResponse.json({ error: 'Unable to sign session.' }, { status: 500 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 7 * 24 * 60 * 60,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
  return res;
}
