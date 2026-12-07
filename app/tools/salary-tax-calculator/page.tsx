import React from 'react';
import type { Metadata } from 'next';
import SalaryTaxCalculatorClient from '@/components/tools/SalaryTaxCalculatorClient';

export const metadata: Metadata = {
  title: 'US Salary & Take-Home Pay Tax Calculator (All 50 States)',
  description:
    'Calculate your real US net take-home pay after federal, FICA, and state income taxes across California, Texas, New York, Washington, and all 50 states.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/salary-tax-calculator',
  },
};

export default function SalaryTaxCalculatorPage() {
  return <SalaryTaxCalculatorClient />;
}
