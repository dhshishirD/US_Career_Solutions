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
  keywords: [
    'fully funded graduate assistantship in usa for international students 2026',
    'us universities with application fee waiver for international students 2026',
    'ms in computer science full funding usa without gre',
    'how to email a professor for graduate assistantship sample',
    'graduate research assistantship usa international students',
    'tuition waiver graduate school usa',
  ],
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
    {
      '@type': 'Question',
      name: 'How do I email a professor for a graduate assistantship in the USA?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Send a short, personalized email referencing one recent paper from the professor’s lab, summarizing 2–3 relevant research skills or projects, attaching a 1–2 page US Academic CV, and asking if they are recruiting funded GRA students for the upcoming intake.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I get an MS in Computer Science with full funding in the USA without GRE?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Many US public research universities have made the GRE optional or waived it for Fall 2026 MS/PhD Computer Science admissions. Thesis-track MS and PhD applicants can still qualify for GRA or GTA tuition waivers and stipends based on GPA, research fit, and faculty funding.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which US universities offer application fee waivers for international students in 2026?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Universities such as Purdue, University of Michigan, Northeastern, University of Rochester, and Case Western offer application fee waivers through virtual info sessions, departmental hardship requests, or STEM recruitment programs. Browse our Fall 2026 Fee Waiver Directory for full eligibility details.',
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
            <Link
              href="/scholarships/fee-waiver-directory"
              className="px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 font-bold hover:bg-slate-200"
            >
              Fee Waiver Directory →
            </Link>
            <Link
              href="/tools/scholarship-predictor"
              className="px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 font-bold hover:bg-slate-200"
            >
              Scholarship &amp; Funding Predictor →
            </Link>
            <Link
              href="/tools/outreach-gen"
              className="px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 font-bold hover:bg-slate-200"
            >
              Professor Cold Email Generator →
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
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Frequently Asked Questions: US Graduate Assistantships &amp; Fee Waivers (2026)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FAQ_SCHEMA.mainEntity.map((item) => (
              <div key={item.name} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">{item.name}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
          <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold">
            <Link href="/cover-letters" className="text-blue-700 hover:underline">
              SOP &amp; Fee Waiver Cover Letter Templates (.docx) →
            </Link>
            <Link href="/resume-templates" className="text-blue-700 hover:underline">
              US Academic CV &amp; ATS Resume Templates (.docx) →
            </Link>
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
