import { NextResponse } from 'next/server';
import { getIngestSupabase } from '@/lib/supabase-admin';
import { TARGET_COMPANIES_SEED } from '@/lib/target-companies-seed';

export const dynamic = 'force-dynamic';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const baseUrl = 'https://www.uscareersolutions.online';
  const nowIso = new Date().toISOString();

  let dbJobs: Array<{ slug: string; last_verified_at?: string; posted_at?: string }> = [];
  try {
    const supabase = getIngestSupabase();
    const { data } = await supabase
      .from('verified_jobs')
      .select('slug, last_verified_at, posted_at')
      .eq('is_active', true)
      .order('posted_at', { ascending: false })
      .limit(2000);
    dbJobs = (data || []) as typeof dbJobs;
  } catch {
    dbJobs = [];
  }

  const urls: string[] = [
    `<url><loc>${baseUrl}/companies</loc><lastmod>${nowIso}</lastmod><changefreq>daily</changefreq><priority>0.95</priority></url>`,
    ...TARGET_COMPANIES_SEED.map(
      (c) =>
        `<url><loc>${escapeXml(`${baseUrl}/companies/${c.slug}`)}</loc><lastmod>${nowIso}</lastmod><changefreq>weekly</changefreq><priority>0.85</priority></url>`
    ),
    ...dbJobs.map(
      (j) =>
        `<url><loc>${escapeXml(`${baseUrl}/jobs/${j.slug}`)}</loc><lastmod>${escapeXml(
          j.last_verified_at || j.posted_at || nowIso
        )}</lastmod><changefreq>daily</changefreq><priority>0.9</priority></url>`
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=1800, s-maxage=1800',
    },
  });
}
