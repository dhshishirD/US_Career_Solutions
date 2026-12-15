import React from 'react';
import type { Metadata } from 'next';
import JobsClient from '@/components/JobsClient';
import ShareBar from '@/components/ShareBar';

export const metadata: Metadata = {
  title: 'US Visa Sponsorship Jobs & W-8BEN Remote USD Roles (2026)',
  description:
    'Search H-1B sponsor jobs, Cap-Exempt university & hospital roles, Schedule A nursing Green Card openings, H-2A/H-2B seasonal jobs, and global W-8BEN remote contracts.',
  keywords: [
    'us visa sponsorship jobs',
    'h1b sponsor jobs',
    'cap exempt h1b jobs',
    'w8ben remote usd jobs',
    'eb3 nurse sponsorship jobs',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/jobs',
  },
  openGraph: {
    title: 'US Visa Sponsorship Jobs & W-8BEN Remote USD Roles (2026)',
    description:
      'Browse H-1B, Cap-Exempt, Schedule A nursing, H-2A/H-2B seasonal, and W-8BEN remote USD roles.',
    url: 'https://www.uscareersolutions.online/jobs',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'US Visa Sponsorship Jobs & W-8BEN Remote USD Roles',
    description:
      'Explore H-1B, Cap-Exempt, Schedule A nursing, and W-8BEN remote USD roles.',
  },
};

const JOBS_BREADCRUMB = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
    { '@type': 'ListItem', position: 2, name: 'US Jobs', item: 'https://www.uscareersolutions.online/jobs' },
  ],
};

export default function JobsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JOBS_BREADCRUMB) }}
      />
      <JobsClient />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <ShareBar
          title="US Visa Sponsorship Jobs & W-8BEN Remote USD Roles (2026)"
          url="https://www.uscareersolutions.online/jobs"
          subtitle="Share verified US visa sponsorship & remote USD jobs"
        />
      </div>
    </>
  );
}
