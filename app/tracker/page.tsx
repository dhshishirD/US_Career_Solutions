import React from 'react';
import type { Metadata } from 'next';
import TrackerClient from '@/components/TrackerClient';

export const metadata: Metadata = {
  title: 'US Job & Visa Application Tracker (CRM)',
  description:
    'Track your US visa-sponsored job applications, H-1B interviews, scholarship submissions, and follow-up deadlines in one organized workspace.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tracker',
  },
};

export default function TrackerPage() {
  return <TrackerClient />;
}
