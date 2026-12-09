import React from 'react';
import type { Metadata } from 'next';
import TalentClient from '@/components/TalentClient';

export const metadata: Metadata = {
  title: 'International Talent Showcase Board | US Career Solutions',
  description:
    'Browse vetted international engineers, nurses, researchers, and remote contractors ready for US visa sponsorship or W-8BEN remote contracts.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.uscareersolutions.online/talent',
  },
};

export default function TalentPage() {
  return <TalentClient />;
}
