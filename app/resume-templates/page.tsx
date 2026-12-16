import type { Metadata } from 'next';
import ResumeTemplatesClient from '@/components/ResumeTemplatesClient';
import { US_RESUME_TEMPLATES } from '@/lib/us-resume-templates';

export const metadata: Metadata = {
  title: '43 Free US Resume Templates & US Letter / 2-Page Senior CV Formats (.docx & PDF)',
  description:
    'Download 43 free US resume & academic CV templates (.docx & PDF) across 10 distinct styles — Classic ATS, Creative 2-Column, Photo, Dark Sidebar, Editorial Gold, H-2A/H-2B Trades, EB-2 NIW, Teacher, Nurse, and Jake’s CS Resume.',
  keywords: [
    'us resume format',
    'us resume template',
    'us cv format',
    'cv for usa jobs',
    'american resume',
    'american cv template',
    'ats friendly resume',
    'ats resume',
    "jake's resume",
    'usajobs resume',
    'federal resume',
    'academic cv',
    'free resume templates usa',
    'one page resume',
    'resume with no experience',
    'word resume template',
  ],
  alternates: {
    canonical: 'https://www.uscareersolutions.online/resume-templates',
  },
  openGraph: {
    title: '43 Free US Resume Templates & US Letter / 2-Page Senior CV Formats (.docx & PDF)',
    description:
      'Preview 43 distinct US resume styles (ATS, Creative 2-Column, Photo, Executive, Academic Serif) and download editable .docx or PDF free.',
    url: 'https://www.uscareersolutions.online/resume-templates',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '43 Free US Resume Templates & US CV Formats (.docx & PDF)',
    description:
      'Download 43 free US resume & academic CV templates across ATS, Executive, Academic, Nursing & Skilled Trades.',
  },
};

export default function ResumeTemplatesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Free US Resume Templates & American CV Library',
        url: 'https://www.uscareersolutions.online/resume-templates',
        description:
          `${US_RESUME_TEMPLATES.length} free ATS-compliant US Letter resume and academic CV samples downloadable in Word (.docx) and PDF.`,
        numberOfItems: US_RESUME_TEMPLATES.length,
        itemListElement: US_RESUME_TEMPLATES.map((tpl, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: tpl.title,
          url: `https://www.uscareersolutions.online/resume-templates/${tpl.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is the standard US resume format?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'A standard US resume uses US Letter (8.5 x 11 inches) paper, reverse-chronological experience, quantified impact bullets, and no photo, date of birth, marital status, or ID numbers.',
            },
          },
          {
            '@type': 'Question',
            name: 'Should I download Word (.docx) or PDF for USA jobs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Use editable Word (.docx) when an employer portal requests a Word document or when tailoring keywords for Workday, Greenhouse, or USAJOBS. Export a clean PDF when emailing recruiters or professors directly.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is the difference between a US Resume and an Academic CV?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'For US corporate, tech, nursing, and remote roles, submit a 1-page US Resume. For MS/PhD admissions, GRA/GTA assistantships, or Postdoc roles, submit a 2-3 page Academic CV listing research and publications.',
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
      <ResumeTemplatesClient />
    </>
  );
}
