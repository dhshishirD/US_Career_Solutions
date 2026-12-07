import React from 'react';
import type { Metadata } from 'next';
import ScholarshipPredictorClient from '@/components/tools/ScholarshipPredictorClient';

export const metadata: Metadata = {
  title: 'USA Graduate Scholarship & Assistantship Funding Predictor',
  description:
    'Estimate your eligibility for fully funded US MS/PhD Graduate Research (GRA) and Teaching Assistantships (GTA) based on GPA, GRE, and research profile.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/scholarship-predictor',
  },
};

export default function ScholarshipPredictorPage() {
  return <ScholarshipPredictorClient />;
}
