import React from 'react';
import type { Metadata } from 'next';
import CompareUniversitiesClient from '@/components/tools/CompareUniversitiesClient';
import { UNIVERSITIES_SCHOLARSHIPS_DATA } from '@/lib/university-scholarships-data';

export const metadata: Metadata = {
  title: 'Compare US Universities: Stipends, Tuition Waivers & Living Costs',
  description:
    'Compare US graduate assistantships (GRA/GTA), living stipends, application fee waivers, and cost of living side by side across top US universities.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/compare-universities',
  },
};

export default function CompareUniversitiesPage() {
  const universities = Object.values(UNIVERSITIES_SCHOLARSHIPS_DATA);
  return <CompareUniversitiesClient universities={universities} />;
}
