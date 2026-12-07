import React from 'react';
import type { Metadata } from 'next';
import Eb1aO1EvaluatorClient from '@/components/tools/Eb1aO1EvaluatorClient';

export const metadata: Metadata = {
  title: 'EB-1A & O-1A Extraordinary Ability Visa Eligibility Evaluator',
  description:
    'Evaluate your profile against the 8–10 USCIS extraordinary ability criteria for EB-1A Green Card and O-1A work visa petitions.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/eb1a-o1-evaluator',
  },
};

export default function Eb1aO1EvaluatorPage() {
  return <Eb1aO1EvaluatorClient />;
}
