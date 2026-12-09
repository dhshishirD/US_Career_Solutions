import React from 'react';
import type { Metadata } from 'next';
import VisaSimulatorClient from '@/components/tools/VisaSimulatorClient';

export const metadata: Metadata = {
  title: 'US Work Visa & Green Card Pathway Simulator (H-1B, O-1, EB-2 NIW)',
  description:
    'Simulate your US work visa and green card options across H-1B, Cap-Exempt H-1B, O-1A, EB-2 NIW, and Schedule A based on your degree, experience, and employer type.',
  keywords: [
    'us visa eligibility simulator',
    'us work visa pathway calculator',
    'h1b vs eb2 niw vs o1',
    'us green card eligibility checker',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/visa-simulator',
  },
  openGraph: {
    title: 'US Work Visa & Green Card Pathway Simulator (H-1B, O-1, EB-2 NIW)',
    description:
      'Compare H-1B, Cap-Exempt H-1B, O-1A, EB-2 NIW, and Schedule A pathways based on your background.',
    url: 'https://www.uscareersolutions.online/tools/visa-simulator',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'US Work Visa & Green Card Pathway Simulator',
    description:
      'Explore H-1B, Cap-Exempt, O-1A, and EB-2 NIW eligibility pathways.',
  },
};

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.uscareersolutions.online/tools' },
    { '@type': 'ListItem', position: 3, name: 'US Visa Simulator', item: 'https://www.uscareersolutions.online/tools/visa-simulator' },
  ],
};

export default function VisaSimulatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />
      <VisaSimulatorClient />
    </>
  );
}
