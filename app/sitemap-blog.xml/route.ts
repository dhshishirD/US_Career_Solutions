import { NextResponse } from 'next/server';
import { MASTER_GUIDES } from '@/lib/guides-data';
import { GUIDE_EDITORIAL_PACKS } from '@/lib/editorial-packs';

export const dynamic = 'force-static';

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

  const guideEntries = MASTER_GUIDES.filter((g) => !g.noindex).map((guide) => {
    const pack = GUIDE_EDITORIAL_PACKS[guide.slug];
    const imagesXml = pack
      ? [
          `<image:image><image:loc>${escapeXml(pack.collageImage)}</image:loc><image:caption>${escapeXml(
            pack.collageCaption
          )}</image:caption></image:image>`,
          ...pack.templates.map(
            (t) =>
              `<image:image><image:loc>${escapeXml(
                `${baseUrl}${t.previewImage}`
              )}</image:loc><image:caption>${escapeXml(
                `${t.title} — ${t.subtitle}`
              )}</image:caption></image:image>`
          ),
        ].join('')
      : '';

    return `<url><loc>${escapeXml(`${baseUrl}/guides/${guide.slug}`)}</loc><lastmod>${escapeXml(
      guide.updatedDate || nowIso
    )}</lastmod><changefreq>weekly</changefreq><priority>0.9</priority>${imagesXml}</url>`;
  });

  const remotePack = GUIDE_EDITORIAL_PACKS['us-remote-jobs-w8ben'];
  const capPack = GUIDE_EDITORIAL_PACKS['top-cap-exempt-h1b-sponsors-list-2026'];

  const landingEntries = [
    `<url><loc>${baseUrl}/landing/us-remote-jobs-w8ben</loc><lastmod>${nowIso}</lastmod><changefreq>daily</changefreq><priority>0.95</priority><image:image><image:loc>${escapeXml(
      remotePack.collageImage
    )}</image:loc><image:caption>${escapeXml(remotePack.collageCaption)}</image:caption></image:image></url>`,
    `<url><loc>${baseUrl}/landing/visa-sponsorship-jobs</loc><lastmod>${nowIso}</lastmod><changefreq>daily</changefreq><priority>0.95</priority><image:image><image:loc>${escapeXml(
      capPack.collageImage
    )}</image:loc><image:caption>${escapeXml(capPack.collageCaption)}</image:caption></image:image></url>`,
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[...guideEntries, ...landingEntries].join('\n')}
</urlset>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
