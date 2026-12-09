import React from 'react';
import type { Metadata } from 'next';
import ScamCheckerClient from '@/components/tools/ScamCheckerClient';

export const metadata: Metadata = {
  title: 'How to Check If a Job Offer Is Legit or Fake | US Offer Letter Checker',
  description:
    'Learn how to check if a US job offer is legit or fake. Free offer-letter red-flag analyzer covering H-1B LCA verification, USCIS receipt checks, H-2A/H-2B fee bans, and remote USD scams.',
  keywords: [
    'how to check if job offer is legit',
    'how to check fake job offer',
    'how to check if offer letter is genuine',
    'how to check offer letter is real or fake',
    'employment scam checker',
    'us visa scam red flags',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/scam-checker',
  },
  openGraph: {
    title: 'How to Check If a Job Offer Is Legit or Fake | US Offer Letter Checker',
    description:
      'Instant US job & visa offer-letter red-flag checker. Verify corporate domains, DOL LCA records, USCIS receipts, and zero-fee protections.',
    url: 'https://www.uscareersolutions.online/tools/scam-checker',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How to Check If a Job Offer Is Legit or Fake (US Offer Checker)',
    description:
      'Spot fake US job offers, visa fee scams, and look-alike domains in seconds.',
  },
};

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.uscareersolutions.online/tools' },
    { '@type': 'ListItem', position: 3, name: 'Job Offer Scam Checker', item: 'https://www.uscareersolutions.online/tools/scam-checker' },
  ],
};

export default function ScamCheckerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <ScamCheckerClient />
    </>
  );
}
