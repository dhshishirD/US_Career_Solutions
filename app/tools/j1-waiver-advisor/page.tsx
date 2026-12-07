import React from 'react';
import type { Metadata } from 'next';
import J1WaiverAdvisorClient from '@/components/tools/J1WaiverAdvisorClient';

export const metadata: Metadata = {
  title: 'J-1 2-Year Home Residency Rule (212e) Waiver Advisor',
  description:
    'Check whether the J-1 212(e) two-year home-country physical presence requirement applies to you and explore No Objection and Conrad 30 waiver options.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/j1-waiver-advisor',
  },
};

export default function J1WaiverAdvisorPage() {
  return <J1WaiverAdvisorClient />;
}
