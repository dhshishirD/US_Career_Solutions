import React from 'react';
import type { Metadata } from 'next';
import StateTaxCompareClient from '@/components/tools/StateTaxCompareClient';

export const metadata: Metadata = {
  title: 'US State Income Tax & Cost-of-Living Comparison Tool',
  description:
    'Compare net take-home pay and state income tax differences between California, New York, Texas, Washington, Florida, and other US tech hubs.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/state-tax-compare',
  },
};

export default function StateTaxComparePage() {
  return <StateTaxCompareClient />;
}
