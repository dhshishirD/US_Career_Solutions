import React from 'react';
import type { Metadata } from 'next';
import ProcessingTimesClient from '@/components/tools/ProcessingTimesClient';

export const metadata: Metadata = {
  title: 'USCIS Processing Times Estimator (H-1B, I-140, OPT & Green Card 2026)',
  description:
    'Check estimated USCIS & DOL processing timelines by form and service center for H-1B, PERM, I-140, F-1 OPT/STEM OPT, and EB-2/EB-3 petitions—with official USCIS links.',
  keywords: [
    'uscis processing times',
    'h1b processing time',
    'i140 processing time',
    'perm processing time 2026',
    'f1 opt processing time',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/processing-times',
  },
  openGraph: {
    title: 'USCIS Processing Times Estimator (H-1B, I-140, OPT & Green Card 2026)',
    description:
      'Compare estimated USCIS & DOL processing ranges for H-1B, PERM, I-140, OPT, and EB-2/EB-3 petitions with official egov.uscis.gov references.',
    url: 'https://www.uscareersolutions.online/tools/processing-times',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'USCIS H-1B, I-140 & Green Card Processing Times Estimator',
    description:
      'Estimated USCIS & DOL processing ranges for H-1B, PERM, I-140, and OPT petitions.',
  },
};

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.uscareersolutions.online/tools' },
    { '@type': 'ListItem', position: 3, name: 'USCIS Processing Times', item: 'https://www.uscareersolutions.online/tools/processing-times' },
  ],
};

export default function ProcessingTimesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />
      <ProcessingTimesClient />
    </>
  );
}
