import React from 'react';
import type { Metadata } from 'next';
import OptGraceCalculatorClient from '@/components/tools/OptGraceCalculatorClient';

export const metadata: Metadata = {
  title: 'F-1 OPT, STEM OPT & 60-Day Grace Period Calculator',
  description:
    'Calculate your F-1 OPT filing window, 90-day / 150-day unemployment limits, STEM OPT extension deadlines, and 60-day grace period dates.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/opt-grace-period-calculator',
  },
};

export default function OptGraceCalculatorPage() {
  return <OptGraceCalculatorClient />;
}
