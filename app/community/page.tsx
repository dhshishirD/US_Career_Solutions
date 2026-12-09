import React from 'react';
import type { Metadata } from 'next';
import CommunityClient from '@/components/CommunityClient';

export const metadata: Metadata = {
  title: 'US Career & Grad School Community | Admits, Visas & Peer Connect',
  description:
    'Ask questions, vote on Fall 2026 & H-1B polls, share US university admits and assistantship offers, and connect with peers heading to the same campus or industry.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/community',
  },
  openGraph: {
    title: 'US Career & Grad School Community | Admits, Visas & Peer Connect',
    description:
      'Discuss Fall 2026 admits, H-1B visa timelines, and assistantship offers with peers.',
    url: 'https://www.uscareersolutions.online/community',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'US Career & Grad School Community',
    description:
      'Ask questions, vote on H-1B & Fall 2026 polls, and connect with peers.',
  },
};

export default function CommunityPage() {
  return <CommunityClient />;
}
