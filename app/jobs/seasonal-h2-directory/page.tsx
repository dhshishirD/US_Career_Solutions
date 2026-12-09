import React from 'react';
import type { Metadata } from 'next';
import SeasonalH2Client from '@/components/directories/SeasonalH2Client';
import LiveTrackJobsSection from '@/components/directories/LiveTrackJobsSection';
import { getActiveJobs } from '@/lib/jobs-repository';

export const revalidate = 1800;

export const metadata: Metadata = {
  title: 'H-2B Visa Sponsorship Jobs, H-2A & Trucking Visa Employers (2026)',
  description:
    'Find DOL-certified H-2B visa sponsorship jobs, H-2A agricultural employers, hospitality sponsors, and trucking companies that sponsor work visas—with 2026 AEWR wage benchmarks and worker rights.',
  keywords: [
    'h2b visa sponsorship jobs',
    'trucking companies that sponsor work visas',
    'h2a visa jobs',
    'hospitality jobs with visa sponsorship',
    'seasonal work visa usa',
    'jobs that offer visa sponsorship',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/jobs/seasonal-h2-directory',
  },
  openGraph: {
    title: 'H-2B Visa Sponsorship Jobs, H-2A & Trucking Visa Employers (2026)',
    description:
      'Explore DOL-certified H-2B and H-2A seasonal employers across hospitality, landscaping, agriculture, and logistics/trucking with official AEWR wage floors.',
    url: 'https://www.uscareersolutions.online/jobs/seasonal-h2-directory',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'H-2B Visa Sponsorship Jobs & Seasonal Visa Employers (2026)',
    description:
      'DOL-certified H-2B & H-2A seasonal sponsorship employers, AEWR wages, and zero-fee worker protections.',
  },
};

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'US Jobs', item: 'https://www.uscareersolutions.online/jobs' },
    { '@type': 'ListItem', position: 3, name: 'H-2A & H-2B Visa Jobs', item: 'https://www.uscareersolutions.online/jobs/seasonal-h2-directory' },
  ],
};

export default async function SeasonalH2DirectoryPage() {
  const allJobs = await getActiveJobs(120);
  const liveJobs = allJobs.filter(
    (j) => j.visaSponsorship === 'H-2A Agricultural Visa' || j.visaSponsorship === 'H-2B Seasonal Visa'
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <SeasonalH2Client />
      <LiveTrackJobsSection
        jobs={liveJobs}
        trackTitle="H-2A / H-2B Seasonal"
        trackSlug="h2a-h2b-seasonal"
      />
    </>
  );
}
