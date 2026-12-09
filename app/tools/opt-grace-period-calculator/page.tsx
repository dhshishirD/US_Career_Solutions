import React from 'react';
import type { Metadata } from 'next';
import OptGraceCalculatorClient from '@/components/tools/OptGraceCalculatorClient';

export const metadata: Metadata = {
  title: 'F-1 OPT, STEM OPT & 60-Day Grace Period Calculator (2026)',
  description:
    'Calculate your F-1 OPT Form I-765 filing window, 90-day / 150-day unemployment limits, 24-month STEM OPT extension deadlines, and 60-day grace period dates.',
  keywords: [
    'f1 opt grace period calculator',
    'opt 90 day unemployment calculator',
    'stem opt filing window calculator',
    'f1 60 day grace period dates',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/opt-grace-period-calculator',
  },
  openGraph: {
    title: 'F-1 OPT, STEM OPT & 60-Day Grace Period Calculator (2026)',
    description:
      'Plan your F-1 OPT filing dates, 90/150-day unemployment caps, STEM OPT deadlines, and 60-day grace period.',
    url: 'https://www.uscareersolutions.online/tools/opt-grace-period-calculator',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'F-1 OPT, STEM OPT & 60-Day Grace Period Calculator',
    description:
      'Calculate F-1 OPT filing windows, unemployment caps, and 60-day grace period deadlines.',
  },
};

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.uscareersolutions.online/tools' },
    { '@type': 'ListItem', position: 3, name: 'F-1 OPT Grace Period Calculator', item: 'https://www.uscareersolutions.online/tools/opt-grace-period-calculator' },
  ],
};

export default function OptGraceCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />
      <OptGraceCalculatorClient />
    </>
  );
}
