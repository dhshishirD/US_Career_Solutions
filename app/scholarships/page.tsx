import React from 'react';
import type { Metadata } from 'next';
import ScholarshipsClient from '@/components/ScholarshipsClient';

export const metadata: Metadata = {
  title: 'Fully Funded US Graduate Assistantships & Scholarships (2026–2027)',
  description:
    'Find 100% funded US university Graduate Research (GRA) & Teaching Assistantships (GTA) with full tuition waivers, monthly stipends, and $0 application fee waivers.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/scholarships',
  },
};

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What does a fully funded graduate assistantship (GRA or GTA) in the USA cover?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most full-time Graduate Research Assistantships (GRA) and Teaching Assistantships (GTA) at US R1 universities cover 100% of tuition, pay a monthly living stipend (typically $1,800 to $3,500 per month depending on the university and state), and subsidize student health insurance. Mandatory campus and international student fees ($500 to $2,000 per year) are sometimes billed separately.',
      },
    },
    {
      '@type': 'Question',
      name: 'When are priority deadlines for funded US graduate assistantships?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Priority funding deadlines for Fall admission typically fall between December 1 and February 1 of the preceding year—often earlier than general admission deadlines. Applying before the priority cutoff is critical for GTA, GRA, and fellowship consideration.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can Master’s students get funded assistantships in the USA, or only PhD students?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'PhD programs in STEM and research fields are most commonly funded upon admission, while thesis-track Master’s (MS) students at public research universities (such as Purdue, UIUC, Texas A&M, and Big Ten institutions) can also receive GRA or GTA tuition waivers and stipends. Coursework-only professional Master’s and MBA programs rarely include full assistantships.',
      },
    },
    {
      '@type': 'Question',
      name: 'How many hours per week can international F-1 students work on an assistantship?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Under F-1 visa rules, international students may work up to 20 hours per week on campus while classes are in session. Standard half-time (50% FTE) graduate assistantships are structured around 20 hours per week.',
      },
    },
  ],
};

export default function ScholarshipsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <ScholarshipsClient />
    </>
  );
}
