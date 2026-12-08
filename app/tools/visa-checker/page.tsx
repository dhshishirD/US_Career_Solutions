import React from 'react';
import type { Metadata } from 'next';
import VisaCheckerClient from '@/components/tools/VisaCheckerClient';

export const metadata: Metadata = {
  title: 'H-1B Sponsor Checker | Companies That Sponsor US Work Visas',
  description:
    'Free H-1B sponsor checker to verify US companies that sponsor work visas, Cap-Exempt H-1B employers, and EB-2/EB-3 Green Card sponsorships.',
  keywords: [
    'h1b sponsor checker',
    'h1b visa sponsorship companies',
    'companies that sponsor us work visas',
    'visa sponsorship companies',
    'jobs that offer visa sponsorship',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/visa-checker',
  },
};

export default function VisaCheckerPage() {
  return <VisaCheckerClient />;
}
