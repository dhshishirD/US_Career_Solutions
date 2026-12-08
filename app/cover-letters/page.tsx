import type { Metadata } from 'next';
import CoverLettersClient from '@/components/CoverLettersClient';

export const metadata: Metadata = {
  title: '10 Free US Cover Letters & Application Letter Templates (.docx & .txt) | US Career Solutions',
  description:
    'Download 10 free A4 US cover letters & application letters (.docx & .txt) for Software Engineers, Remote USD (W-8BEN), F-1 OPT, Schedule A RNs, H-2A/H-2B trades, GRA/GTA professors, SOPs, and EB-2 NIW petitions.',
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
};

export default function CoverLettersPage() {
  return <CoverLettersClient />;
}
