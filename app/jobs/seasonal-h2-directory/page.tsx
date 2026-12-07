import React from 'react';
import type { Metadata } from 'next';
import SeasonalH2Client from '@/components/directories/SeasonalH2Client';

export const metadata: Metadata = {
  title: 'H-2A & H-2B Seasonal US Visa Employers & AEWR Wages Directory',
  description:
    'Find certified US seasonal agriculture (H-2A) and hospitality/construction/landscaping (H-2B) employers with official AEWR prevailing wage rates.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/jobs/seasonal-h2-directory',
  },
};

export default function SeasonalH2DirectoryPage() {
  return <SeasonalH2Client />;
}
