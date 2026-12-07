import React from 'react';
import type { Metadata } from 'next';
import CapExemptClient from '@/components/directories/CapExemptClient';

export const metadata: Metadata = {
  title: 'Cap-Exempt H-1B Employers & Universities Directory (No Lottery)',
  description:
    'Browse accredited US universities, teaching hospitals, and nonprofit research labs that sponsor H-1B visas year-round without the lottery.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/jobs/cap-exempt-directory',
  },
};

export default function CapExemptDirectoryPage() {
  return <CapExemptClient />;
}
