import React from 'react';
import type { Metadata } from 'next';
import W8benValidatorClient from '@/components/tools/W8benValidatorClient';

export const metadata: Metadata = {
  title: 'IRS Form W-8BEN Validator & Tax Treaty Rate Checker',
  description:
    'Validate IRS Form W-8BEN fields for international remote contractors working for US companies and check 0%–30% withholding treaty rates by country.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/w8ben-validator',
  },
};

export default function W8benValidatorPage() {
  return <W8benValidatorClient />;
}
