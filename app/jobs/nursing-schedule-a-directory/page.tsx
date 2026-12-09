import React from 'react';
import type { Metadata } from 'next';
import NursingScheduleAClient from '@/components/directories/NursingScheduleAClient';
import LiveTrackJobsSection from '@/components/directories/LiveTrackJobsSection';
import { getActiveJobs } from '@/lib/jobs-repository';

export const revalidate = 1800;

export const metadata: Metadata = {
  title: 'Nurse Sponsorship Jobs & EB-3 Schedule A Green Card Hospitals (2026)',
  description:
    'Browse direct-hire US hospitals offering nurse sponsorship jobs and EB-3 visa sponsorship jobs under Schedule A (20 CFR § 656.5)—plus 50-state RN endorsement and CGFNS VisaScreen steps.',
  keywords: [
    'nurse sponsorship jobs',
    'eb3 visa sponsorship jobs',
    'schedule a nurse green card',
    'nurse green card sponsorship',
    'rn visa sponsorship',
    'direct hire nurse sponsorship usa',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/jobs/nursing-schedule-a-directory',
  },
  openGraph: {
    title: 'Nurse Sponsorship Jobs & EB-3 Schedule A Green Card Hospitals (2026)',
    description:
      'Direct-hire US hospitals offering EB-3 Schedule A nurse green card sponsorship, plus 50-state RN license endorsement rules for international nurses.',
    url: 'https://www.uscareersolutions.online/jobs/nursing-schedule-a-directory',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nurse Sponsorship Jobs & EB-3 Schedule A Green Card Directory',
    description:
      'Explore direct-hire US hospitals offering EB-3 nurse visa sponsorship and 50-state RN endorsement pathways.',
  },
};

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'US Jobs', item: 'https://www.uscareersolutions.online/jobs' },
    { '@type': 'ListItem', position: 3, name: 'Nurse Sponsorship Jobs (EB-3)', item: 'https://www.uscareersolutions.online/jobs/nursing-schedule-a-directory' },
  ],
};

export default async function NursingScheduleADirectoryPage() {
  const allJobs = await getActiveJobs(120);
  const liveJobs = allJobs.filter((j) => j.visaSponsorship === 'Schedule A EB-3 Nurse');

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <NursingScheduleAClient />
      <LiveTrackJobsSection
        jobs={liveJobs}
        trackTitle="Schedule A Nursing"
        trackSlug="schedule-a-nursing"
      />
    </>
  );
}
