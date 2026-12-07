import React from 'react';
import type { Metadata } from 'next';
import ChoosePlanClient from '@/components/private/ChoosePlanClient';

export const metadata: Metadata = {
  title: 'Choose Plan | US Career Solutions',
  robots: { index: false, follow: false },
};

export default function ChoosePlanPage() {
  return <ChoosePlanClient />;
}
