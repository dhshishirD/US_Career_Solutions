import React from 'react';
import type { Metadata } from 'next';
import ScholarshipsClient from '@/components/ScholarshipsClient';

export const metadata: Metadata = {
  title: 'Fully Funded US Scholarships & Graduate Assistantships (GRA/GTA)',
  description:
    'Browse verified 100% funded US university scholarships, Graduate Research & Teaching Assistantships (GRA/GTA), and $0 application fee waivers for international students.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/scholarships',
  },
};

export default function ScholarshipsPage() {
  return <ScholarshipsClient />;
}
