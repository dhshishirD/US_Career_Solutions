import React from 'react';
import type { Metadata } from 'next';
import CompareUniversitiesClient from '@/components/tools/CompareUniversitiesClient';
import { UNIVERSITIES_SCHOLARSHIPS_DATA } from '@/lib/university-scholarships-data';

export const metadata: Metadata = {
  title: 'Compare Universities in USA: Stipends, Tuition Waivers & Living Costs',
  description:
    'Compare colleges and universities in the USA side by side—graduate assistantship (GRA/GTA) stipends, tuition waivers, application fee waivers, GRE rules, and living costs.',
  keywords: [
    'compare universities in usa',
    'compare colleges usa',
    'compare us universities',
    'compare two universities in usa',
    'us graduate stipend comparison',
    'degree comparison tool',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/compare-universities',
  },
  openGraph: {
    title: 'Compare Universities in USA: Stipends, Tuition Waivers & Living Costs',
    description:
      'Side-by-side comparison of US universities for international applicants: GRA/GTA stipends, tuition waivers, fee waivers, GRE policies, and living costs.',
    url: 'https://www.uscareersolutions.online/tools/compare-universities',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compare Universities in USA: Stipends, Waivers & Living Costs',
    description:
      'Compare US universities side by side on graduate stipends, tuition waivers, and living costs.',
  },
};

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.uscareersolutions.online/tools' },
    { '@type': 'ListItem', position: 3, name: 'Compare Universities in USA', item: 'https://www.uscareersolutions.online/tools/compare-universities' },
  ],
};

export default function CompareUniversitiesPage() {
  const universities = Object.values(UNIVERSITIES_SCHOLARSHIPS_DATA);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <CompareUniversitiesClient universities={universities} />
    </>
  );
}
