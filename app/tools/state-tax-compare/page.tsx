import React from 'react';
import type { Metadata } from 'next';
import StateTaxCompareClient from '@/components/tools/StateTaxCompareClient';

export const metadata: Metadata = {
  title: 'US State Income Tax & Cost-of-Living Comparison Tool (2026)',
  description:
    'Compare net take-home pay, state income tax rates, and cost-of-living trade-offs across California, New York, Texas, Washington, Florida, and major US job hubs.',
  keywords: [
    'us state tax comparison calculator',
    'california vs texas take home pay',
    'new york vs washington salary after tax',
    'no income tax states usa',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/state-tax-compare',
  },
  openGraph: {
    title: 'US State Income Tax & Cost-of-Living Comparison Tool (2026)',
    description:
      'Compare net take-home salary and state income tax differences across US tech and healthcare hubs.',
    url: 'https://www.uscareersolutions.online/tools/state-tax-compare',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'US State Income Tax & Cost-of-Living Comparison Tool',
    description:
      'Compare net take-home pay across California, New York, Texas, Washington, and Florida.',
  },
};

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.uscareersolutions.online/tools' },
    { '@type': 'ListItem', position: 3, name: 'US State Tax Comparison', item: 'https://www.uscareersolutions.online/tools/state-tax-compare' },
  ],
};

export default function StateTaxComparePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />
      <StateTaxCompareClient />
    </>
  );
}
