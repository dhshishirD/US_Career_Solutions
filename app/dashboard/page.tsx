import React from 'react';
import type { Metadata } from 'next';
import DashboardClient from '@/components/private/DashboardClient';

export const metadata: Metadata = {
  title: 'Candidate Dashboard | US Career Solutions',
  robots: { index: false, follow: false },
};

export default function DashboardPage() {
  return <DashboardClient />;
}
