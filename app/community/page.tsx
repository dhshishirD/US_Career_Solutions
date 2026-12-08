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
};

export default function CommunityPage() {
  return <CommunityClient />;
}
