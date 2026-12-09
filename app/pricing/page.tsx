import React from 'react';
import type { Metadata } from 'next';
import PricingClient from '@/components/PricingClient';

export const metadata: Metadata = {
  title: 'Pricing Plans & Career Packages | US Career Solutions',
  description:
    'Transparent pricing for ATS resume tailoring, US job application support, and scholarship SOP review packages starting from $10.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/pricing',
  },
  openGraph: {
    title: 'Pricing Plans & Career Packages | US Career Solutions',
    description:
      'Transparent pricing for ATS resume tailoring, US job application support, and scholarship SOP reviews.',
    url: 'https://www.uscareersolutions.online/pricing',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pricing Plans & Career Packages | US Career Solutions',
    description:
      'Transparent pricing for ATS resume tailoring and scholarship SOP reviews.',
  },
};

const PRICING_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Pricing', item: 'https://www.uscareersolutions.online/pricing' },
  ],
};

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRICING_SCHEMA) }}
      />
      <PricingClient />
    </>
  );
}
