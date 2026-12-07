import React from 'react';
import type { Metadata } from 'next';
import ServicesClient from '@/components/ServicesClient';

export const metadata: Metadata = {
  title: '1-on-1 US Career, ATS Resume & Scholarship SOP Services',
  description:
    'Get personalized US-format ATS resume tailoring, academic SOP editing for funded assistantships, and 1-on-1 application guidance starting from $10.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/services',
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
