import React from 'react';
import type { Metadata } from 'next';
import LcaSalarySearchClient from '@/components/tools/LcaSalarySearchClient';

export const metadata: Metadata = {
  title: 'H-1B LCA Prevailing Wage & Certified Salary Search (DOL ETA-9035)',
  description:
    'Search certified US Department of Labor H-1B LCA prevailing wages and OFLC Level 1–4 salary benchmarks by employer, job title, and city.',
  keywords: [
    'h1b lca salary search',
    'dol prevailing wage lookup',
    'h1b salary database 2026',
    'oflc wage levels 1 2 3 4',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/lca-salary-search',
  },
  openGraph: {
    title: 'H-1B LCA Prevailing Wage & Certified Salary Search (DOL ETA-9035)',
    description:
      'Look up certified H-1B LCA salaries and DOL OFLC Level 1–4 prevailing wage benchmarks by employer and role.',
    url: 'https://www.uscareersolutions.online/tools/lca-salary-search',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'H-1B LCA Prevailing Wage & Certified Salary Search',
    description:
      'Search certified DOL H-1B LCA salaries and Level 1–4 prevailing wage benchmarks.',
  },
};

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.uscareersolutions.online/tools' },
    { '@type': 'ListItem', position: 3, name: 'H-1B LCA Salary Search', item: 'https://www.uscareersolutions.online/tools/lca-salary-search' },
  ],
};

export default function LcaSalarySearchPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />
      <LcaSalarySearchClient />
    </>
  );
}
