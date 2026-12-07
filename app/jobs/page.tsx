import React from 'react';
import type { Metadata } from 'next';
import JobsClient from '@/components/JobsClient';

export const metadata: Metadata = {
  title: 'Verified US Visa Sponsorship Jobs & W-8BEN Remote USD Roles',
  description:
    'Search verified H-1B sponsor jobs, Cap-Exempt university & hospital roles, Schedule A nursing Green Card openings, H-2A/H-2B seasonal jobs, and global W-8BEN remote contracts.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/jobs',
  },
};

export default function JobsPage() {
  return <JobsClient />;
}
