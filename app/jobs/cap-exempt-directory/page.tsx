import React from 'react';
import type { Metadata } from 'next';
import CapExemptClient from '@/components/directories/CapExemptClient';
import LiveTrackJobsSection from '@/components/directories/LiveTrackJobsSection';
import { getActiveJobs } from '@/lib/jobs-repository';

export const revalidate = 1800;

export const metadata: Metadata = {
  title: 'H-1B Cap-Exempt Employers & Jobs Directory (No Lottery, 2026)',
  description:
    'Browse 50+ verified H-1B cap-exempt employers under INA § 214(g)(5)—US universities, teaching hospitals, and nonprofit research labs sponsoring H-1B visas year-round with no lottery.',
  keywords: [
    'h1b cap exempt employers',
    'cap exempt h1b jobs',
    'h1b visa cap exempt jobs',
    'cap exempt h1b universities',
    'nonprofit h1b sponsors',
    'jobs that offer visa sponsorship',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/jobs/cap-exempt-directory',
  },
  openGraph: {
    title: 'H-1B Cap-Exempt Employers & Jobs Directory (No Lottery, 2026)',
    description:
      'Explore accredited US universities, teaching hospitals, and nonprofit research labs that file H-1B petitions year-round without the annual 85,000 visa lottery.',
    url: 'https://www.uscareersolutions.online/jobs/cap-exempt-directory',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'H-1B Cap-Exempt Employers & Jobs Directory (No Lottery, 2026)',
    description:
      'Accredited US universities, teaching hospitals, and nonprofit research labs offering cap-exempt H-1B sponsorship year-round.',
  },
};

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'US Jobs', item: 'https://www.uscareersolutions.online/jobs' },
    { '@type': 'ListItem', position: 3, name: 'H-1B Cap-Exempt Employers', item: 'https://www.uscareersolutions.online/jobs/cap-exempt-directory' },
  ],
};

export default async function CapExemptDirectoryPage() {
  const allJobs = await getActiveJobs(120);
  const liveJobs = allJobs.filter((j) => j.visaSponsorship === 'Cap-Exempt H-1B');

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <CapExemptClient />
      <LiveTrackJobsSection
        jobs={liveJobs}
        trackTitle="Cap-Exempt H-1B"
        trackSlug="cap-exempt-h1b"
      />
    </>
  );
}
