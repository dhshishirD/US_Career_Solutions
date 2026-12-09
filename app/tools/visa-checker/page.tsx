import React from 'react';
import type { Metadata } from 'next';
import VisaCheckerClient from '@/components/tools/VisaCheckerClient';

export const metadata: Metadata = {
  title: 'H-1B Visa Sponsorship Companies & Sponsor Checker (2026 LCA Data)',
  description:
    'Search H-1B visa sponsorship companies in the USA. Check cap-subject tech, healthcare, and finance employers, cap-exempt universities, and EB-2/EB-3 green card sponsors using DOL LCA & USCIS criteria.',
  keywords: [
    'h1b visa sponsorship companies',
    'h1b sponsor checker',
    'companies that sponsor us work visas',
    'visa sponsorship companies',
    'us work visa sponsors list',
    'jobs that offer visa sponsorship',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/visa-checker',
  },
  openGraph: {
    title: 'H-1B Visa Sponsorship Companies & Sponsor Checker (2026 LCA Data)',
    description:
      'Free H-1B sponsor checker to research US companies that sponsor H-1B work visas, Cap-Exempt employers, and EB-2/EB-3 Green Card petitions.',
    url: 'https://www.uscareersolutions.online/tools/visa-checker',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'H-1B Visa Sponsorship Companies & Sponsor Checker (2026)',
    description:
      'Verify US companies that sponsor H-1B, Cap-Exempt, and EB-2/EB-3 work visas before you apply.',
  },
};

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.uscareersolutions.online/tools' },
    { '@type': 'ListItem', position: 3, name: 'H-1B Visa Sponsorship Companies', item: 'https://www.uscareersolutions.online/tools/visa-checker' },
  ],
};

export default function VisaCheckerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <VisaCheckerClient />
    </>
  );
}
