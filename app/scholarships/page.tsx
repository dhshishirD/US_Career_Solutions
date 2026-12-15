import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import ScholarshipsClient from '@/components/ScholarshipsClient';
import ShareBar from '@/components/ShareBar';
import LiveCounterBadge from '@/components/LiveCounterBadge';
import { GUIDE_EDITORIAL_PACKS } from '@/lib/editorial-packs';
import { EditorialDownloadsAndCta } from '@/components/EditorialTemplateShowcase';
import { UNIVERSITIES_SCHOLARSHIPS_DATA } from '@/lib/university-scholarships-data';

const SCHOLARSHIP_PACK = GUIDE_EDITORIAL_PACKS['study-usa-zero-tuition-graduate-assistantship'];

export const metadata: Metadata = {
  title: 'Fully Funded US Graduate Assistantships & Scholarships (2026–2027) | $0 Tuition + Stipend',
  description:
    'Find 100% funded US university Graduate Research (GRA) & Teaching Assistantships (GTA) with full tuition waivers, $1,800–$3,500/mo stipends, $0 fee waivers & free Academic CV .docx templates.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/scholarships',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.uscareersolutions.online/scholarships',
    siteName: 'US Career Solutions',
    title: 'Fully Funded US Graduate Assistantships & Scholarships (2026–2027)',
    description:
      '100% funded US GRA & GTA assistantships with tuition waivers, monthly stipends, and free Academic CV, Cold Email & SOP .docx templates.',
    images: [
      {
        url: 'https://www.uscareersolutions.online/images/guides/usa-graduate-assistantship-cv-templates-uscareersolutions.webp',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fully Funded US Graduate Assistantships & Scholarships (2026–2027)',
    description:
      '100% funded US GRA & GTA assistantships + free Academic CV, Cold Email & SOP .docx templates.',
    images: [
      'https://www.uscareersolutions.online/images/guides/usa-graduate-assistantship-cv-templates-uscareersolutions.webp',
    ],
  },
};

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What does a fully funded graduate assistantship (GRA or GTA) in the USA cover?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most full-time Graduate Research Assistantships (GRA) and Teaching Assistantships (GTA) at US R1 universities cover 100% of tuition, pay a monthly living stipend (typically $1,800 to $3,500 per month depending on the university and state), and subsidize student health insurance. Mandatory campus and international student fees ($500 to $2,000 per year) are sometimes billed separately.',
      },
    },
    {
      '@type': 'Question',
      name: 'When are priority deadlines for funded US graduate assistantships?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Priority funding deadlines for Fall admission typically fall between December 1 and February 1 of the preceding year—often earlier than general admission deadlines. Applying before the priority cutoff is critical for GTA, GRA, and fellowship consideration.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can Master’s students get funded assistantships in the USA, or only PhD students?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PhD programs in STEM and research fields are most commonly funded upon admission, while thesis-track Master’s (MS) students at public research universities (such as Purdue, UIUC, Texas A&M, and Big Ten institutions) can also receive GRA or GTA tuition waivers and stipends. Coursework-only professional Master’s and MBA programs rarely include full assistantships.',
      },
    },
    {
      '@type': 'Question',
      name: 'How many hours per week can international F-1 students work on an assistantship?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Under F-1 visa rules, international students may work up to 20 hours per week on campus while classes are in session. Standard half-time (50% FTE) graduate assistantships are structured around 20 hours per week.',
      },
    },
  ],
};

export default function ScholarshipsPage() {
  const universities = Object.values(UNIVERSITIES_SCHOLARSHIPS_DATA);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <ScholarshipsClient />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2 text-xs">
            <Link
              href="/guides/study-usa-zero-tuition-graduate-assistantship"
              className="px-3.5 py-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 font-bold hover:bg-blue-100"
            >
              Read Full Graduate Assistantship Guide →
            </Link>
            <Link
              href="/guides/us-university-application-fee-waiver-list-2026"
              className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold hover:bg-emerald-100"
            >
              2026 University Fee Waiver List →
            </Link>
          </div>
          <LiveCounterBadge kind="view" counterKey="/scholarships" />
        </div>

        <EditorialDownloadsAndCta pack={SCHOLARSHIP_PACK} />

        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Browse All {universities.length} US University Funding &amp; Assistantship Guides
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Explore dedicated GRA/GTA tuition waiver details, minimum stipends, and application fee waiver policies by university:
          </p>
          <div className="flex flex-wrap gap-2">
            {universities.map((uni) => (
              <Link
                key={uni.slug}
                href={`/scholarships/university/${uni.slug}`}
                className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-xs font-medium text-slate-700 hover:text-blue-700 transition-colors"
              >
                {uni.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-8">
          <ShareBar
            title="Fully Funded US Graduate Assistantships & Scholarships (2026–2027)"
            url="https://www.uscareersolutions.online/scholarships"
            subtitle="Share this funded US university assistantships directory"
          />
        </div>
      </section>
    </>
  );
}
