import React from 'react';
import type { Metadata } from 'next';
import VisaSimulatorClient from '@/components/tools/VisaSimulatorClient';

export const metadata: Metadata = {
  title: 'US Work Visa & Green Card Pathway Simulator (H-1B, O-1, EB-2 NIW)',
  description:
    'Simulate your best US immigration and work visa pathway across H-1B, Cap-Exempt H-1B, O-1A, EB-2 NIW, and Schedule A based on your education and experience.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/visa-simulator',
  },
};

export default function VisaSimulatorPage() {
  return <VisaSimulatorClient />;
}
