import React from 'react';
import type { Metadata } from 'next';
import AtsScannerClient from '@/components/tools/AtsScannerClient';

export const metadata: Metadata = {
  title: 'Free AI ATS Resume Scanner & Keyword Matcher (US Format)',
  description:
    'Scan your resume against US job descriptions for Workday, Greenhouse, and Lever ATS compatibility. Identify missing keywords and formatting gaps.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/ats-scanner',
  },
};

export default function AtsScannerPage() {
  return <AtsScannerClient />;
}
