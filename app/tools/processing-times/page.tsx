import React from 'react';
import type { Metadata } from 'next';
import ProcessingTimesClient from '@/components/tools/ProcessingTimesClient';

export const metadata: Metadata = {
  title: 'USCIS H-1B, I-140 & Green Card Processing Times Estimator',
  description:
    'Check estimated USCIS processing times by service center (Texas, California, Nebraska, Potomac) for H-1B, PERM, I-140, OPT, and EB-2/EB-3 petitions.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/processing-times',
  },
};

export default function ProcessingTimesPage() {
  return <ProcessingTimesClient />;
}
