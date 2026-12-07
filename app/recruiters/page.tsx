import React from 'react';
import type { Metadata } from 'next';
import RecruitersClient from '@/components/RecruitersClient';

export const metadata: Metadata = {
  title: 'For US Employers & Recruiters | Direct Global Talent Hiring',
  description:
    'Connect with vetted international STEM, healthcare, and remote USD contractors without agency markups.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/recruiters',
  },
};

export default function RecruitersPage() {
  return <RecruitersClient />;
}
