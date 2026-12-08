import React from 'react';
import type { Metadata } from 'next';
import CompareUniversitiesClient from '@/components/tools/CompareUniversitiesClient';
import { UNIVERSITIES_SCHOLARSHIPS_DATA } from '@/lib/university-scholarships-data';

export const metadata: Metadata = {
  title: 'Compare Universities in USA: Stipends, Tuition Waivers & Living Costs',
  description:
    'Compare US universities and colleges side by side—graduate assistantship (GRA/GTA) stipends, application fee waivers, GRE waivers, and living costs.',
  keywords: [
    'compare universities in usa',
    'compare colleges usa',
    'compare us universities',
    'compare two universities in usa',
    'degree comparison tool',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/compare-universities',
  },
};

export default function CompareUniversitiesPage() {
  const universities = Object.values(UNIVERSITIES_SCHOLARSHIPS_DATA);
  return <CompareUniversitiesClient universities={universities} />;
}
