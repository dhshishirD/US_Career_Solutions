import React from 'react';
import type { Metadata } from 'next';
import RecruitersClient from '@/components/RecruitersClient';

export const metadata: Metadata = {
  title: 'US Visa Sponsorship & Remote Hiring for Employers | H-1B & W-8BEN',
  description:
    'Connect with vetted STEM, Schedule A healthcare, and W-8BEN remote USD talent without agency markups—built for US companies that sponsor work visas or hire globally.',
  keywords: [
    'h1b recruitment agencies',
    'companies that sponsor us work visas',
    'hire remote usd contractors w8ben',
    'us visa sponsorship hiring',
  ],
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.uscareersolutions.online/recruiters',
  },
};

export default function RecruitersPage() {
  return <RecruitersClient />;
}
