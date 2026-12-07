import React from 'react';
import type { Metadata } from 'next';
import DashboardIntakeClient from '@/components/private/DashboardIntakeClient';

export const metadata: Metadata = {
  title: 'Profile Intake | US Career Solutions',
  robots: { index: false, follow: false },
};

export default function DashboardIntakePage() {
  return <DashboardIntakeClient />;
}
