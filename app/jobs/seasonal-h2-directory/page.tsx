import React from 'react';
import type { Metadata } from 'next';
import SeasonalH2Client from '@/components/directories/SeasonalH2Client';
import LiveTrackJobsSection from '@/components/directories/LiveTrackJobsSection';
import { getActiveJobs } from '@/lib/jobs-repository';

export const revalidate = 1800;

export const metadata: Metadata = {
  title: 'H-2A & H-2B Visa Sponsorship Jobs Directory & AEWR Wages',
  description:
    'Find certified H-2B visa sponsorship jobs, H-2A agricultural employers, hospitality jobs with visa sponsorship, and trucking companies that sponsor work visas.',
  keywords: [
    'h2b visa sponsorship jobs',
    'h2a visa jobs',
    'hospitality jobs with visa sponsorship',
    'trucking companies that sponsor work visas',
    'jobs that offer visa sponsorship',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/jobs/seasonal-h2-directory',
  },
};

export default async function SeasonalH2DirectoryPage() {
  const allJobs = await getActiveJobs(120);
  const liveJobs = allJobs.filter(
    (j) => j.visaSponsorship === 'H-2A Agricultural Visa' || j.visaSponsorship === 'H-2B Seasonal Visa'
  );

  return (
    <>
      <SeasonalH2Client />
      <LiveTrackJobsSection
        jobs={liveJobs}
        trackTitle="H-2A / H-2B Seasonal"
        trackSlug="h2a-h2b-seasonal"
      />
    </>
  );
}
