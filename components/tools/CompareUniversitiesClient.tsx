'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Scale, CheckCircle2 } from 'lucide-react';
import { UniversityScholarshipProfile } from '@/lib/university-scholarships-data';

type Props = {
  universities: UniversityScholarshipProfile[];
};

export default function CompareUniversitiesClient({ universities }: Props) {
  const defaultA = universities.find((u) => u.slug.includes('purdue'))?.slug || universities[0]?.slug || '';
  const defaultB =
    universities.find((u) => u.slug.includes('illinois') || u.slug.includes('uiuc'))?.slug ||
    universities[1]?.slug ||
    defaultA;

  const [slugA, setSlugA] = useState<string>(defaultA);
  const [slugB, setSlugB] = useState<string>(defaultB);

  const uniA = universities.find((u) => u.slug === slugA) || universities[0];
  const uniB = universities.find((u) => u.slug === slugB) || universities[1] || universities[0];

  if (!uniA || !uniB) return null;

  const rows: { label: string; valA: React.ReactNode; valB: React.ReactNode }[] = [
    { label: 'Location', valA: `${uniA.city}, ${uniA.state}`, valB: `${uniB.city}, ${uniB.state}` },
    { label: 'Ranking', valA: uniA.ranking, valB: uniB.ranking },
    { label: 'Acceptance Rate', valA: uniA.acceptanceRate, valB: uniB.acceptanceRate },
    {
      label: 'Avg. Annual Stipend',
      valA: <span className="font-semibold text-emerald-700">{uniA.averageAnnualStipend}</span>,
      valB: <span className="font-semibold text-emerald-700">{uniB.averageAnnualStipend}</span>,
    },
    { label: 'Tuition Coverage', valA: uniA.tuitionWaiverType, valB: uniB.tuitionWaiverType },
    {
      label: 'Application Fee & Waiver',
      valA: `${uniA.applicationFee.amount} (${uniA.applicationFee.waiverAvailable ? 'Waiver Available' : 'Standard'})`,
      valB: `${uniB.applicationFee.amount} (${uniB.applicationFee.waiverAvailable ? 'Waiver Available' : 'Standard'})`,
    },
    { label: 'Cost of Living', valA: uniA.costOfLivingSummary, valB: uniB.costOfLivingSummary },
    { label: 'Funding Note', valA: uniA.fundingGuarantee, valB: uniB.fundingGuarantee },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold mb-3">
          <Scale className="w-3.5 h-3.5" />
          Side-by-Side Comparison
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
          Compare US Universities &amp; Graduate Stipends
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
          Compare GRA/GTA living stipends, full tuition waivers, application fee waivers, and living costs side by side before choosing where to apply.
        </p>
      </div>

      {/* Selectors */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">University A</label>
          <select
            value={slugA}
            onChange={(e) => setSlugA(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-900"
          >
            {universities.map((u) => (
              <option key={u.slug} value={u.slug}>
                {u.name} ({u.state})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">University B</label>
          <select
            value={slugB}
            onChange={(e) => setSlugB(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-900"
          >
            {universities.map((u) => (
              <option key={u.slug} value={u.slug}>
                {u.name} ({u.state})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="py-4 px-5 font-semibold text-slate-500 w-1/5">Criteria</th>
              <th className="py-4 px-5 font-bold text-slate-900 w-2/5">{uniA.name}</th>
              <th className="py-4 px-5 font-bold text-slate-900 w-2/5">{uniB.name}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {rows.map((row) => (
              <tr key={row.label} className="align-top">
                <td className="py-3.5 px-5 font-semibold text-slate-600">{row.label}</td>
                <td className="py-3.5 px-5 leading-relaxed">{row.valA}</td>
                <td className="py-3.5 px-5 leading-relaxed">{row.valB}</td>
              </tr>
            ))}
            <tr>
              <td className="py-4 px-5 font-semibold text-slate-600">Full Profile</td>
              <td className="py-4 px-5">
                <Link
                  href={`/scholarships/university/${uniA.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                >
                  <span>View {uniA.shortName} Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </td>
              <td className="py-4 px-5">
                <Link
                  href={`/scholarships/university/${uniB.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                >
                  <span>View {uniB.shortName} Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Bottom Links */}
      <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
          <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
          <span>Want to check your admission &amp; funding odds for both schools?</span>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/tools/scholarship-predictor"
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0284C7] hover:from-[#1D4ED8] hover:to-[#0369A1] text-white text-xs font-semibold"
          >
            Open 3-Step Matcher
          </Link>
          <Link
            href="/scholarships/fee-waiver-directory"
            className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-semibold"
          >
            Fee Waiver Directory
          </Link>
          <Link
            href="/cover-letters/gra-gta-professor-application-letter"
            className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-semibold"
          >
            GRA/GTA Inquiry Letter
          </Link>
        </div>
      </div>

      {/* SEO Guide & FAQ Section */}
      <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-9 shadow-xs space-y-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'How do I compare universities in the USA for full funding?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Compare three numbers side by side: (1) whether the university offers 100% tuition remission via GRA/GTA assistantships, (2) the monthly living stipend relative to local rent, and (3) whether application fee waivers or GRE waivers reduce upfront costs.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'What makes a US college comparison accurate for international students?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Look beyond sticker tuition and rankings—compare net cost after assistantships, F-1 STEM OPT eligibility, and state cost-of-living differences.',
                  },
                },
              ],
            }),
          }}
        />
        <div className="space-y-2">
          <h2 className="text-xl font-black text-[#0F172A]">
            How to Compare Two Universities in the USA (Beyond Rankings)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            When you <strong>compare US universities</strong> and colleges for MS or PhD admission, sticker tuition rarely tells the full story. A public R1 university with a $2,300/month GRA stipend and full tuition remission often beats a higher-ranked private school with partial funding. Pair your shortlist with our{' '}
            <Link href="/resume-templates/graduate-research-assistant-cv" className="text-[#2563EB] font-semibold hover:underline">
              GRA/GTA Academic CV
            </Link>{' '}
            and{' '}
            <Link href="/cover-letters/graduate-statement-of-purpose-sop" className="text-[#2563EB] font-semibold hover:underline">
              Graduate Statement of Purpose (SOP)
            </Link>
            .
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1">
            <h3 className="text-sm font-bold text-[#0F172A]">How do I compare universities in the USA for full funding?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Compare three numbers side by side: 100% tuition remission via GRA/GTA assistantships, the monthly stipend vs. local rent, and available application fee or GRE waivers.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1">
            <h3 className="text-sm font-bold text-[#0F172A]">Which US colleges offer $0 application fees?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Many top US departments waive $75–$125 application fees via virtual open houses or need-based requests. Browse all 20 verified schools in our{' '}
              <Link href="/scholarships/fee-waiver-directory" className="text-[#2563EB] font-semibold hover:underline">
                Fee Waiver Directory
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
