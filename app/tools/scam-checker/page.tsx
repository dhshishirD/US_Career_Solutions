import React from 'react';
import type { Metadata } from 'next';
import ScamCheckerClient from '@/components/tools/ScamCheckerClient';

export const metadata: Metadata = {
  title: 'How to Check If a Job Offer Is Legit or Fake | US Offer Letter Checker',
  description:
    'Learn how to check if a US job offer or offer letter is genuine or fake. Spot H-1B, H-2A, H-2B, and remote USD employment scam red flags instantly.',
  keywords: [
    'how to check if job offer is legit',
    'how to check fake job offer',
    'how to check if offer letter is genuine',
    'how to check offer letter is real or fake',
    'employment scam checker',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/scam-checker',
  },
};

export default function ScamCheckerPage() {
  return <ScamCheckerClient />;
}
