import React from 'react';
import type { Metadata } from 'next';
import J1WaiverAdvisorClient from '@/components/tools/J1WaiverAdvisorClient';

export const metadata: Metadata = {
  title: 'J-1 2-Year Home Residency Rule (212e) Waiver Advisor (2026)',
  description:
    'Check whether the J-1 INA § 212(e) two-year home-country physical presence rule applies to you and explore No Objection Statement and Conrad 30 waiver pathways.',
  keywords: [
    'j1 212e waiver advisor',
    'j1 2 year home residency requirement',
    'j1 no objection waiver',
    'conrad 30 j1 waiver',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/j1-waiver-advisor',
  },
  openGraph: {
    title: 'J-1 2-Year Home Residency Rule (212e) Waiver Advisor (2026)',
    description:
      'Assess INA § 212(e) two-year home residency triggers and J-1 waiver pathways (No Objection, Conrad 30, IGA).',
    url: 'https://www.uscareersolutions.online/tools/j1-waiver-advisor',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'J-1 2-Year Home Residency Rule (212e) Waiver Advisor',
    description:
      'Check J-1 212(e) applicability and explore No Objection and Conrad 30 waivers.',
  },
};

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.uscareersolutions.online/tools' },
    { '@type': 'ListItem', position: 3, name: 'J-1 Waiver Advisor', item: 'https://www.uscareersolutions.online/tools/j1-waiver-advisor' },
  ],
};

export default function J1WaiverAdvisorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />
      <J1WaiverAdvisorClient />
    </>
  );
}
