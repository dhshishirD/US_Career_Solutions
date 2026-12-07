import React from 'react';
import type { Metadata } from 'next';
import Eb2NiwEvaluatorClient from '@/components/tools/Eb2NiwEvaluatorClient';

export const metadata: Metadata = {
  title: 'EB-2 NIW National Interest Waiver Eligibility Evaluator',
  description:
    'Evaluate your EB-2 National Interest Waiver profile against the three Matter of Dhanasar prongs for US self-petitioned Green Cards.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/eb2-niw-evaluator',
  },
};

export default function Eb2NiwEvaluatorPage() {
  return <Eb2NiwEvaluatorClient />;
}
