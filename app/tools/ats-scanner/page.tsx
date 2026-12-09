import React from 'react';
import type { Metadata } from 'next';
import AtsScannerClient from '@/components/tools/AtsScannerClient';

export const metadata: Metadata = {
  title: 'Free ATS Resume Scanner & Keyword Matcher (US Workday & Greenhouse)',
  description:
    'Scan your resume against US job descriptions for Workday, Greenhouse, and Lever ATS keyword alignment, section structure, and formatting gaps.',
  keywords: [
    'free ats resume scanner',
    'ats resume keyword checker',
    'workday greenhouse ats checker',
    'us resume ats score checker',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/ats-scanner',
  },
  openGraph: {
    title: 'Free ATS Resume Scanner & Keyword Matcher (US Workday & Greenhouse)',
    description:
      'Compare your resume against any US job description to spot missing role keywords and ATS formatting issues.',
    url: 'https://www.uscareersolutions.online/tools/ats-scanner',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free ATS Resume Scanner & Keyword Matcher (US Format)',
    description:
      'Check your resume against US job descriptions for missing keywords and ATS formatting.',
  },
};

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.uscareersolutions.online/tools' },
    { '@type': 'ListItem', position: 3, name: 'ATS Resume Scanner', item: 'https://www.uscareersolutions.online/tools/ats-scanner' },
  ],
};

export default function AtsScannerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />
      <AtsScannerClient />
    </>
  );
}
