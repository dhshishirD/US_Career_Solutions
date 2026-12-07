import React from 'react';
import type { Metadata } from 'next';
import FeeWaiverClient from '@/components/directories/FeeWaiverClient';

export const metadata: Metadata = {
  title: 'US University Application Fee Waivers & GRE Exemptions (2026)',
  description:
    'Verified directory of US universities offering $0 application fee waivers, GRE exemptions, and full-tuition Graduate Assistantships (GRA/GTA).',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/scholarships/fee-waiver-directory',
  },
};

export default function FeeWaiverDirectoryPage() {
  return <FeeWaiverClient />;
}
