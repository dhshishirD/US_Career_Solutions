import React from 'react';
import type { Metadata } from 'next';
import SalaryTaxCalculatorClient from '@/components/tools/SalaryTaxCalculatorClient';

export const metadata: Metadata = {
  title: 'US Salary & Take-Home Pay Tax Calculator (All 50 States, 2026)',
  description:
    'Calculate your real US net take-home pay after federal income tax, FICA (Social Security & Medicare), and state taxes across all 50 states—plus F-1 OPT FICA exemption & W-8BEN mode.',
  keywords: [
    'us salary tax calculator',
    'take home pay calculator usa',
    'h1b salary after tax calculator',
    'f1 opt fica tax exemption calculator',
    'w8ben tax calculator',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/salary-tax-calculator',
  },
  openGraph: {
    title: 'US Salary & Take-Home Pay Tax Calculator (All 50 States, 2026)',
    description:
      'Estimate US net take-home pay after federal, FICA, and state income taxes across all 50 states, with F-1 OPT FICA exemption and W-8BEN modes.',
    url: 'https://www.uscareersolutions.online/tools/salary-tax-calculator',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'US Salary & Take-Home Pay Tax Calculator (All 50 States)',
    description:
      'Calculate US net take-home pay after federal, FICA, and state taxes.',
  },
};

const SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.uscareersolutions.online/tools' },
        { '@type': 'ListItem', position: 3, name: 'US Salary Tax Calculator', item: 'https://www.uscareersolutions.online/tools/salary-tax-calculator' },
      ],
    },
    {
      '@type': 'WebApplication',
      name: 'US Salary & Take-Home Pay Tax Calculator',
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'All',
      url: 'https://www.uscareersolutions.online/tools/salary-tax-calculator',
    },
  ],
};

export default function SalaryTaxCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />
      <SalaryTaxCalculatorClient />
    </>
  );
}
