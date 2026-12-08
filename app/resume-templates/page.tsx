import type { Metadata } from 'next';
import ResumeTemplatesClient from '@/components/ResumeTemplatesClient';

export const metadata: Metadata = {
  title: '16 Free US Styled CV & Resume Samples (.docx & PDF) | US Career Solutions',
  description:
    'Browse and download 16 free US ATS-compliant, Creative 2-Column, Optional-Photo, Executive, and Academic CV templates (.docx & PDF) for Tech, GRA/GTA PhD, Nursing (NCLEX EB-3), Remote W-8BEN, and F-1 OPT.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/resume-templates',
  },
  openGraph: {
    title: '16 Free US Styled CV & Resume Samples (.docx & PDF) | US Career Solutions',
    description:
      'Preview distinct US Letter resume styles and download editable .docx or print-ready PDF templates free.',
    url: 'https://www.uscareersolutions.online/resume-templates',
    type: 'website',
  },
};

export default function ResumeTemplatesPage() {
  return <ResumeTemplatesClient />;
}
