import React from 'react';
import { Metadata } from 'next';
import { BookOpen } from 'lucide-react';
import { MASTER_GUIDES } from '@/lib/guides-data';
import GuidesClient from './GuidesClient';

export const metadata: Metadata = {
  title: 'US Career, Visa & Scholarship Guides (2026)',
  description: 'Practical guides on passing Fortune 500 ATS resume scanners, Schedule A nurse green cards, funded US graduate assistantships, and Form W-8BEN billing.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/guides',
  },
  openGraph: {
    title: 'US Career, Visa & Scholarship Guides (2026)',
    description: 'Step-by-step guides on US ATS resumes, cap-exempt sponsors, funded assistantships, and Form W-8BEN.',
    url: 'https://www.uscareersolutions.online/guides',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'US Career, Visa & Scholarship Guides (2026)',
    description: 'Guides on US ATS resumes, visa sponsorship, funded assistantships, and W-8BEN.',
  },
};

const GUIDES_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://www.uscareersolutions.online/guides' },
  ],
};

export default function GuidesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(GUIDES_SCHEMA) }}
      />
      
      {/* Branded Executive Navy Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-[#0f172a] to-blue-950 text-white rounded-3xl p-6 sm:p-10 mb-8 shadow-sm border border-slate-800">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 bg-blue-500/20 border border-blue-400/30 text-blue-200 px-3.5 py-1 rounded-full text-xs font-semibold mb-4">
            <BookOpen className="w-3.5 h-3.5 text-blue-300" />
            Practical US Career &amp; Immigration Guides (2026)
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            US Visa, Career &amp; Scholarship Guides
          </h1>
          <p className="text-sm sm:text-base text-slate-200 mt-3 leading-relaxed">
            Step-by-step guides on formatting US ATS resumes, finding cap-exempt hospital and university sponsors, winning funded graduate assistantships, and billing US clients via Form W-8BEN.
          </p>
        </div>
      </div>

      {/* Interactive Category Hubs & Guides Grid */}
      <GuidesClient guides={MASTER_GUIDES} />

    </div>
  );
}
