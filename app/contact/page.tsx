import React from 'react';
import type { Metadata } from 'next';
import ContactClient from '@/components/legal/ContactClient';

export const metadata: Metadata = {
  title: 'Contact & Career Support Desk',
  description:
    'Reach US Career Solutions via WhatsApp, email, or our support desk for resume, scholarship, and visa-directory assistance.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/contact',
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
