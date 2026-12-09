import React from 'react';
import type { Metadata } from 'next';
import CapExemptClient from '@/components/directories/CapExemptClient';
import LiveTrackJobsSection from '@/components/directories/LiveTrackJobsSection';
import { getActiveJobs } from '@/lib/jobs-repository';

export const revalidate = 1800;

export const metadata: Metadata = {
  title: 'H-1B Cap-Exempt Employers & Jobs Directory (No Lottery)',
  description:
    'Browse verified H-1B cap-exempt employers—US universities, teaching hospitals, and nonprofit research labs offering cap-exempt H-1B jobs year-round without the lottery.',
  keywords: [
    'h1b cap exempt employers',
    'cap exempt h1b jobs',
    'h1b visa cap exempt jobs',
    'h1b visa sponsorship companies',
    'jobs that offer visa sponsorship',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/jobs/cap-exempt-directory',
  },
};

export default async function CapExemptDirectoryPage() {
  const allJobs = await getActiveJobs(120);
  const liveJobs = allJobs.filter((j) => j.visaSponsorship === 'Cap-Exempt H-1B');

  return (
    <>
      <CapExemptClient />
      <LiveTrackJobsSection
        jobs={liveJobs}
        trackTitle="Cap-Exempt H-1B"
        trackSlug="cap-exempt-h1b"
      />
    </>
  );
}
