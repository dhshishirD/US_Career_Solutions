import React from 'react';
import type { Metadata } from 'next';
import NursingScheduleAClient from '@/components/directories/NursingScheduleAClient';

export const metadata: Metadata = {
  title: 'US Schedule A Nursing & Healthcare Green Card Employers (EB-3)',
  description:
    'Explore direct-hire US hospital systems and healthcare networks sponsoring international Registered Nurses (RNs) and PTs under Schedule A EB-3.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/jobs/nursing-schedule-a-directory',
  },
};

export default function NursingScheduleADirectoryPage() {
  return <NursingScheduleAClient />;
}
