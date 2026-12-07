import React from 'react';
import type { Metadata } from 'next';
import TermsClient from '@/components/legal/TermsClient';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of Service governing the use of US Career Solutions job directories, scholarship databases, tools, and career advisory services.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/terms',
  },
};

export default function TermsPage() {
  return <TermsClient />;
}
