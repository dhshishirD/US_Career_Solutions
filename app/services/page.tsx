import React from 'react';
import type { Metadata } from 'next';
import ServicesClient from '@/components/ServicesClient';

export const metadata: Metadata = {
  title: '1-on-1 US Career, ATS Resume & Scholarship SOP Services',
  description:
    'Get personalized US-format ATS resume tailoring, academic SOP editing for funded assistantships, and 1-on-1 application guidance starting from $10.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/services',
  },
  openGraph: {
    title: '1-on-1 US Career, ATS Resume & Scholarship SOP Services',
    description:
      'Personalized US-format ATS resume tailoring, academic SOP editing, and 1-on-1 application guidance.',
    url: 'https://www.uscareersolutions.online/services',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '1-on-1 US Career, ATS Resume & Scholarship SOP Services',
    description:
      'US-format ATS resume tailoring and academic SOP editing starting from $10.',
  },
};

const SERVICES_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.uscareersolutions.online/services' },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICES_SCHEMA) }}
      />
      <ServicesClient />
    </>
  );
}
