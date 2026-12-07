import React from 'react';
import type { Metadata } from 'next';
import PricingClient from '@/components/PricingClient';

export const metadata: Metadata = {
  title: 'Pricing Plans & Career Packages | US Career Solutions',
  description:
    'Transparent pricing for ATS resume tailoring, US job application support, and scholarship SOP review packages starting from $10.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/pricing',
  },
};

export default function PricingPage() {
  return <PricingClient />;
}
