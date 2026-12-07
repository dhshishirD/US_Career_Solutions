import React from 'react';
import type { Metadata } from 'next';
import DisclaimerClient from '@/components/legal/DisclaimerClient';

export const metadata: Metadata = {
  title: 'Legal Disclaimer',
  description:
    'Important legal disclaimer regarding US visa information, employer sponsorship directories, and career guidance on US Career Solutions.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/disclaimer',
  },
};

export default function DisclaimerPage() {
  return <DisclaimerClient />;
}
