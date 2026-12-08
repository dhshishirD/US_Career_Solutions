import type { Metadata } from 'next';
import ResumeTemplatesClient from '@/components/ResumeTemplatesClient';

export const metadata: Metadata = {
  title: '10 Free US Styled CV & Resume Samples (.docx) | US Career Solutions',
  description:
    'Browse and download 10 free US ATS-compliant resume and academic CV templates (.docx) for Software Engineers, GRA/GTA PhD applicants, Nurses (NCLEX EB-3), Remote W-8BEN contractors, and F-1 OPT grads.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/resume-templates',
  },
  openGraph: {
    title: '10 Free US Styled CV & Resume Samples (.docx) | US Career Solutions',
    description:
      'Preview real US Letter resume samples and download editable .docx templates for Workday, Greenhouse, and US professors.',
    url: 'https://www.uscareersolutions.online/resume-templates',
    type: 'website',
  },
};

export default function ResumeTemplatesPage() {
  return <ResumeTemplatesClient />;
}
