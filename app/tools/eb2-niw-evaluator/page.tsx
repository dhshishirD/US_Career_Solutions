import React from 'react';
import type { Metadata } from 'next';
import Eb2NiwEvaluatorClient from '@/components/tools/Eb2NiwEvaluatorClient';

export const metadata: Metadata = {
  title: 'EB-2 NIW National Interest Waiver Eligibility Evaluator (2026)',
  description:
    'Evaluate your EB-2 National Interest Waiver profile against the three Matter of Dhanasar prongs (substantial merit, well positioned, national interest) for US self-petitioned Green Cards.',
  keywords: [
    'eb2 niw eligibility evaluator',
    'eb2 niw calculator',
    'matter of dhanasar 3 prongs',
    'eb2 national interest waiver requirements',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/eb2-niw-evaluator',
  },
  openGraph: {
    title: 'EB-2 NIW National Interest Waiver Eligibility Evaluator (2026)',
    description:
      'Benchmark your advanced degree, citations, and proposed endeavor against the 3 Matter of Dhanasar prongs.',
    url: 'https://www.uscareersolutions.online/tools/eb2-niw-evaluator',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EB-2 NIW National Interest Waiver Eligibility Evaluator',
    description:
      'Evaluate your EB-2 NIW profile against the three Matter of Dhanasar prongs.',
  },
};

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.uscareersolutions.online/tools' },
    { '@type': 'ListItem', position: 3, name: 'EB-2 NIW Evaluator', item: 'https://www.uscareersolutions.online/tools/eb2-niw-evaluator' },
  ],
};

export default function Eb2NiwEvaluatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />
      <Eb2NiwEvaluatorClient />
    </>
  );
}
