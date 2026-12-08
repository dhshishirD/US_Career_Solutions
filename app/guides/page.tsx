import React from 'react';
import { Metadata } from 'next';
import { BookOpen } from 'lucide-react';
import { MASTER_GUIDES } from '@/lib/guides-data';
import GuidesClient from './GuidesClient';

export const metadata: Metadata = {
  title: 'US Career, Visa & Scholarship Intelligence Guides',
  description: 'In-depth, verified strategic guides on passing Fortune 500 ATS resume scanners, securing direct Schedule A hospital Green Cards, winning 100% fully funded USA scholarships, and prevailing wages.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/guides',
  },
};

export default function GuidesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Header */}
      <div className="max-w-3xl mb-8">
        <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold mb-3">
          <BookOpen className="w-3.5 h-3.5 text-blue-600" />
          Practical Guides
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
          US Visa, Career &amp; Scholarship Guides
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
          Step-by-step guides on formatting US ATS resumes, finding cap-exempt hospital and university sponsors, winning funded graduate assistantships, and billing US clients via Form W-8BEN.
        </p>
      </div>

      {/* Interactive Category Hubs & Guides Grid */}
      <GuidesClient guides={MASTER_GUIDES} />

    </div>
  );
}
