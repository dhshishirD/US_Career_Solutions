import React from 'react';
import type { Metadata } from 'next';
import ScholarshipPredictorClient from '@/components/tools/ScholarshipPredictorClient';

export const metadata: Metadata = {
  title: 'USA Graduate Scholarship & Assistantship Funding Predictor (2026)',
  description:
    'Estimate your competitiveness for US MS/PhD Graduate Research (GRA) and Teaching Assistantships (GTA) based on GPA, GRE, research output, and priority deadlines.',
  keywords: [
    'usa graduate scholarship predictor',
    'graduate assistantship eligibility calculator',
    'gra gta funding chances usa',
    'us phd funding predictor',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/scholarship-predictor',
  },
  openGraph: {
    title: 'USA Graduate Scholarship & Assistantship Funding Predictor (2026)',
    description:
      'Evaluate your GPA, research profile, and priority timing for US MS/PhD GRA and GTA assistantships.',
    url: 'https://www.uscareersolutions.online/tools/scholarship-predictor',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'USA Graduate Scholarship & Assistantship Funding Predictor',
    description:
      'Estimate your US MS/PhD GRA & GTA assistantship competitiveness.',
  },
};

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.uscareersolutions.online/tools' },
    { '@type': 'ListItem', position: 3, name: 'Scholarship Predictor', item: 'https://www.uscareersolutions.online/tools/scholarship-predictor' },
  ],
};

export default function ScholarshipPredictorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />
      <ScholarshipPredictorClient />
    </>
  );
}
