import React from 'react';
import type { Metadata } from 'next';
import W8benValidatorClient from '@/components/tools/W8benValidatorClient';

export const metadata: Metadata = {
  title: 'IRS Form W-8BEN Validator & Tax Treaty Rate Checker (2026)',
  description:
    'Review IRS Form W-8BEN fields for international remote contractors working with US clients and check IRS Publication 901 tax treaty withholding rates by country.',
  keywords: [
    'irs form w8ben validator',
    'w8ben tax treaty rate checker',
    'how to fill w8ben for remote work',
    'w8ben withholding rate by country',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/w8ben-validator',
  },
  openGraph: {
    title: 'IRS Form W-8BEN Validator & Tax Treaty Rate Checker (2026)',
    description:
      'Validate Form W-8BEN entries and inspect IRS tax treaty withholding benchmarks for international remote contractors.',
    url: 'https://www.uscareersolutions.online/tools/w8ben-validator',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IRS Form W-8BEN Validator & Tax Treaty Rate Checker',
    description:
      'Check Form W-8BEN fields and IRS tax treaty withholding rates by country.',
  },
};

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.uscareersolutions.online/tools' },
    { '@type': 'ListItem', position: 3, name: 'Form W-8BEN Validator', item: 'https://www.uscareersolutions.online/tools/w8ben-validator' },
  ],
};

export default function W8benValidatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />
      <W8benValidatorClient />
    </>
  );
}
