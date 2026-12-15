import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import JobsClient from '@/components/JobsClient';
import ShareBar from '@/components/ShareBar';
import { getClosedJobs } from '@/lib/jobs-repository';

export const metadata: Metadata = {
  title: 'US Visa Sponsorship Jobs & W-8BEN Remote USD Roles (2026)',
  description:
    'Search H-1B sponsor jobs, Cap-Exempt university & hospital roles, Schedule A nursing Green Card openings, H-2A/H-2B seasonal jobs, and global W-8BEN remote contracts.',
  keywords: [
    'us visa sponsorship jobs',
    'h1b sponsor jobs',
    'cap exempt h1b jobs',
    'w8ben remote usd jobs',
    'eb3 nurse sponsorship jobs',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/jobs',
  },
  openGraph: {
    title: 'US Visa Sponsorship Jobs & W-8BEN Remote USD Roles (2026)',
    description:
      'Browse H-1B, Cap-Exempt, Schedule A nursing, H-2A/H-2B seasonal, and W-8BEN remote USD roles.',
    url: 'https://www.uscareersolutions.online/jobs',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'US Visa Sponsorship Jobs & W-8BEN Remote USD Roles',
    description:
      'Explore H-1B, Cap-Exempt, Schedule A nursing, and W-8BEN remote USD roles.',
  },
};

const JOBS_BREADCRUMB = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'US Jobs', item: 'https://www.uscareersolutions.online/jobs' },
  ],
};

export default async function JobsPage() {
  const closedJobs = await getClosedJobs(9);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JOBS_BREADCRUMB) }}
      />
      <JobsClient />

      {closedJobs.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 space-y-4">
          <div className="border-t border-slate-200 pt-8 flex items-center justify-between gap-4">
            <h2 className="text-lg sm:text-xl font-black text-slate-900">
              Recently Closed Roles (Archive &amp; CV Guides)
            </h2>
            <span className="text-xs text-slate-500">Kept live for ATS &amp; salary reference</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {closedJobs.map((job) => {
              const closedDate = (job.lastVerifiedAt || job.postedDate).slice(0, 10);
              return (
                <Link
                  key={job.id}
                  href={`/jobs/${job.slug}`}
                  className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-4 space-y-1.5 transition-colors"
                >
                  <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200">
                    Closed · {closedDate}
                  </span>
                  <div className="font-bold text-sm text-slate-900 line-clamp-2">{job.title}</div>
                  <div className="text-xs text-slate-500">
                    {job.company} · {job.location}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <ShareBar
          title="US Visa Sponsorship Jobs & W-8BEN Remote USD Roles (2026)"
          url="https://www.uscareersolutions.online/jobs"
          subtitle="Share verified US visa sponsorship & remote USD jobs"
        />
      </div>
    </>
  );
}
