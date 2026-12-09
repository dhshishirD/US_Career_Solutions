import React from 'react';
import type { Metadata } from 'next';
import Eb1aO1EvaluatorClient from '@/components/tools/Eb1aO1EvaluatorClient';

export const metadata: Metadata = {
  title: 'EB-1A & O-1A Extraordinary Ability Visa Eligibility Evaluator (2026)',
  description:
    'Evaluate your profile against the 8 O-1A and 10 EB-1A USCIS extraordinary ability criteria (8 CFR § 204.5(h)(3)) including publications, judging, awards, and high salary.',
  keywords: [
    'eb1a eligibility evaluator',
    'o1a visa criteria calculator',
    'extraordinary ability green card criteria',
    'uscis eb1a 10 criteria',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/eb1a-o1-evaluator',
  },
  openGraph: {
    title: 'EB-1A & O-1A Extraordinary Ability Visa Eligibility Evaluator (2026)',
    description:
      'Self-assess your profile against USCIS O-1A (8 criteria) and EB-1A (10 criteria) regulatory benchmarks.',
    url: 'https://www.uscareersolutions.online/tools/eb1a-o1-evaluator',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EB-1A & O-1A Extraordinary Ability Visa Eligibility Evaluator',
    description:
      'Check your profile against the 8–10 USCIS extraordinary ability criteria.',
  },
};

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.uscareersolutions.online/tools' },
    { '@type': 'ListItem', position: 3, name: 'EB-1A & O-1A Evaluator', item: 'https://www.uscareersolutions.online/tools/eb1a-o1-evaluator' },
  ],
};

export default function Eb1aO1EvaluatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />
      <Eb1aO1EvaluatorClient />
    </>
  );
}
