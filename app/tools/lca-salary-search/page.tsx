import React from 'react';
import type { Metadata } from 'next';
import LcaSalarySearchClient from '@/components/tools/LcaSalarySearchClient';

export const metadata: Metadata = {
  title: 'H-1B LCA Prevailing Wage & Certified Salary Search (DOL ETA-9035)',
  description:
    'Search certified US Department of Labor H-1B LCA prevailing wages and Level 1–4 salary benchmarks by employer, job title, and city.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/lca-salary-search',
  },
};

export default function LcaSalarySearchPage() {
  return <LcaSalarySearchClient />;
}
