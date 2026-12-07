import React from 'react';
import type { Metadata } from 'next';
import OutreachGenClient from '@/components/tools/OutreachGenClient';

export const metadata: Metadata = {
  title: 'US Recruiter & Professor Cold Email Outreach Generator',
  description:
    'Generate tailored cold emails and LinkedIn messages for US hiring managers, H-1B recruiters, and university research professors.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/outreach-gen',
  },
};

export default function OutreachGenPage() {
  return <OutreachGenClient />;
}
