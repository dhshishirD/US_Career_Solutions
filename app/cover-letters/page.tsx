import type { Metadata } from 'next';
import CoverLettersClient from '@/components/CoverLettersClient';
import { US_COVER_LETTERS } from '@/lib/cover-letters-data';

export const metadata: Metadata = {
  title: '10 Free US Cover Letters & Application Letter Templates (.docx & .txt)',
  description:
    'Download 10 free US Letter cover letters & application letters (.docx & .txt) for Software Engineers, Remote USD (W-8BEN), F-1 OPT, Schedule A RNs, H-2A/H-2B trades, GRA/GTA professors, SOPs, and EB-2 NIW petitions.',
  keywords: [
    'us cover letter template',
    'remote usd w8ben cover letter',
    'f1 opt cover letter sample',
    'gra professor cold email template',
    'eb2 niw recommendation letter',
    'h2a application letter',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/cover-letters',
  },
  openGraph: {
    title: '10 Free US Cover Letters & Application Letter Templates (.docx & .txt)',
    description:
      'Download 10 free US Letter cover letters & application letters (.docx & .txt) for US jobs, Remote USD, F-1 OPT, Nursing, H-2A/H-2B, GRA/GTA & EB-2 NIW.',
    url: 'https://www.uscareersolutions.online/cover-letters',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '10 Free US Cover Letters & Application Letter Templates',
    description:
      'Download 10 free US Letter cover letters (.docx & .txt) for US jobs, Remote USD, F-1 OPT, Nursing & GRA/GTA.',
  },
};

export default function CoverLettersPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Free US Cover Letters & Application Letter Templates',
        url: 'https://www.uscareersolutions.online/cover-letters',
        description:
          `${US_COVER_LETTERS.length} free US Letter cover letters and application letters (.docx & .txt) for US jobs, Remote USD (W-8BEN), F-1 OPT, Nursing, H-2A/H-2B, GRA/GTA & EB-2 NIW.`,
        numberOfItems: US_COVER_LETTERS.length,
        itemListElement: US_COVER_LETTERS.map((cl, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: cl.title,
          url: `https://www.uscareersolutions.online/cover-letters/${cl.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What format should a US cover letter use?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Use a concise 1-page business letter format (3–4 short paragraphs) tailored to the employer, highlighting quantified impact and US work authorization or remote W-8BEN readiness without including photos or personal ID numbers.',
            },
          },
          {
            '@type': 'Question',
            name: 'Should I submit a Word (.docx) or plain-text (.txt) cover letter?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Use editable Word (.docx) when an ATS portal asks for a file upload, and use plain-text (.txt) when pasting directly into email bodies or cold outreach messages to hiring managers and university professors.',
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CoverLettersClient />
    </>
  );
}
