import React from 'react';
import type { Metadata } from 'next';
import PrivacyClient from '@/components/legal/PrivacyClient';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy explaining how US Career Solutions handles analytics, advertising cookies, client-side tools, and user communications.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/privacy',
  },
};

export default function PrivacyPage() {
  return <PrivacyClient />;
}
