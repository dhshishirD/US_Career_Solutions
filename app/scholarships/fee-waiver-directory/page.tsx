import React from 'react';
import type { Metadata } from 'next';
import FeeWaiverClient from '@/components/directories/FeeWaiverClient';

export const metadata: Metadata = {
  title: 'US University Application Fee Waivers & GRE Exemptions (2026)',
  description:
    'Browse 20 verified .edu US university application fee waiver policies, GRE/GMAT exemptions, and graduate assistantship (GRA/GTA) tuition funding paths for international students.',
  keywords: [
    'us university application fee waiver',
    'application fee waiver universities in usa',
    'gre waiver universities usa',
    'graduate application fee waiver codes 2026',
    'free application universities usa',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/scholarships/fee-waiver-directory',
  },
  openGraph: {
    title: 'US University Application Fee Waivers & GRE Exemptions (2026)',
    description:
      '20 verified .edu US university application fee waiver policies, GRE exemptions, and GRA/GTA funding pathways for international applicants.',
    url: 'https://www.uscareersolutions.online/scholarships/fee-waiver-directory',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'US University Application Fee Waivers & GRE Exemptions (2026)',
    description:
      'Explore 20 verified .edu US university application fee waivers and GRE exemptions.',
  },
};

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Scholarships', item: 'https://www.uscareersolutions.online/scholarships' },
    { '@type': 'ListItem', position: 3, name: 'Fee Waiver Directory', item: 'https://www.uscareersolutions.online/scholarships/fee-waiver-directory' },
  ],
};

export default function FeeWaiverDirectoryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <FeeWaiverClient />
    </>
  );
}
