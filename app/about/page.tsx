import React from 'react';
import type { Metadata } from 'next';
import AboutClient from '@/components/legal/AboutClient';

export const metadata: Metadata = {
  title: 'About US Career Solutions & Data Verification Standards',
  description:
    'Learn about US Career Solutions, our DOL/USCIS data verification methodology, and our mission to help international professionals and students.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/about',
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
