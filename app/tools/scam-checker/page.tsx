import React from 'react';
import type { Metadata } from 'next';
import ScamCheckerClient from '@/components/tools/ScamCheckerClient';

export const metadata: Metadata = {
  title: 'US Job & Visa Scam Red-Flag Checker | Verify Offers Safely',
  description:
    'Check any US job offer, H-1B/H-2A/H-2B sponsor, or overseas recruiting agency for visa scam red flags before sharing documents or paying fees.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/scam-checker',
  },
};

export default function ScamCheckerPage() {
  return <ScamCheckerClient />;
}
