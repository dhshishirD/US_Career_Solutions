import React from 'react';
import type { Metadata } from 'next';
import LearnClient from '@/components/LearnClient';

export const metadata: Metadata = {
  title: 'US Interview, Salary Negotiation & Career Intelligence Academy',
  description:
    'Learn STAR interview frameworks, US tech and healthcare salary negotiation benchmarks, and visa-compliant career strategies.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.uscareersolutions.online/learn',
  },
};

export default function LearnPage() {
  return <LearnClient />;
}
