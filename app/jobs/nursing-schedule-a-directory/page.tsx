import React from 'react';
import type { Metadata } from 'next';
import NursingScheduleAClient from '@/components/directories/NursingScheduleAClient';
import LiveTrackJobsSection from '@/components/directories/LiveTrackJobsSection';
import { getActiveJobs } from '@/lib/jobs-repository';

export const revalidate = 1800;

export const metadata: Metadata = {
  title: 'Schedule A Nurse Green Card & EB-3 Visa Sponsorship Jobs Directory',
  description:
    'Explore direct-hire US hospitals offering EB-3 visa sponsorship jobs and Schedule A nurse green card sponsorship for international Registered Nurses (RNs).',
  keywords: [
    'schedule a nurse green card',
    'nurse green card sponsorship',
    'nurse sponsorship jobs',
    'eb3 visa sponsorship jobs',
    'rn visa sponsorship',
    'nursing agencies that offer sponsorship',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/jobs/nursing-schedule-a-directory',
  },
};

export default async function NursingScheduleADirectoryPage() {
  const allJobs = await getActiveJobs(120);
  const liveJobs = allJobs.filter((j) => j.visaSponsorship === 'Schedule A EB-3 Nurse');

  return (
    <>
      <NursingScheduleAClient />
      <LiveTrackJobsSection
        jobs={liveJobs}
        trackTitle="Schedule A Nursing"
        trackSlug="schedule-a-nursing"
      />
    </>
  );
}
