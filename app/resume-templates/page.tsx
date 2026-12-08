import type { Metadata } from 'next';
import ResumeTemplatesClient from '@/components/ResumeTemplatesClient';

export const metadata: Metadata = {
  title: '26 Free US Resume Templates & US CV Format Samples (.docx & PDF) | US Career Solutions',
  description:
    'Browse and download 26 free US resume format & American CV templates (.docx & PDF) — including Standard US Resume Format, Jake’s Resume, USAJOBS Federal, GRA/GTA Academic CV, Data Analyst, Registered Nurse (EB-3), and No-Experience Student samples.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/resume-templates',
  },
  openGraph: {
    title: '26 Free US Resume Templates & US CV Format Samples (.docx & PDF)',
    description:
      'Preview distinct US Letter resume styles (ATS, Creative 2-Column, Photo, Executive, Academic Serif) and download editable .docx or PDF free.',
    url: 'https://www.uscareersolutions.online/resume-templates',
    type: 'website',
  },
};

export default function ResumeTemplatesPage() {
  return <ResumeTemplatesClient />;
}
