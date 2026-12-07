import React from 'react';
import type { Metadata } from 'next';
import VisaCheckerClient from '@/components/tools/VisaCheckerClient';

export const metadata: Metadata = {
  title: 'US Company Visa Sponsorship & H-1B History Checker',
  description:
    'Verify whether a US employer sponsors H-1B visas, Green Cards, or Cap-Exempt petitions before investing time in an application.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/visa-checker',
  },
};

export default function VisaCheckerPage() {
  return <VisaCheckerClient />;
}
