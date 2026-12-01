import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'USCIS Service Center Processing Times (2026) | Texas, Nebraska, California, Vermont Benchmarks',
  description: 'Planning ranges for H-1B, O-1, EB-1, EB-2 NIW, OPT and Form I-140/I-485 filings across USCIS service centers, plus 15- and 45-business-day premium processing deadlines and the 2026 fee.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools/processing-times',
  },
  openGraph: {
    title: 'USCIS Service Center Processing Times & Benchmarks (2026)',
    description: 'Planning ranges for H-1B, O-1, EB-2 NIW and STEM OPT across USCIS service centers, with premium processing deadlines and fees.',
    url: 'https://www.uscareersolutions.online/tools/processing-times',
    siteName: 'US Career Solutions',
    type: 'website',
  }
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Is USCIS premium processing in calendar days or business days?', acceptedAnswer: { '@type': 'Answer', text: 'Business days. Since April 1, 2024, the 15-, 30- and 45-day premium processing periods are counted in business days.' } },
    { '@type': 'Question', name: 'What does USCIS premium processing cost in 2026?', acceptedAnswer: { '@type': 'Answer', text: 'For Form I-129 (including H-1B and O-1) and Form I-140 the fee is $2,965 for requests postmarked on or after March 1, 2026, up from $2,805.' } },
    { '@type': 'Question', name: 'Does premium processing guarantee approval?', acceptedAnswer: { '@type': 'Answer', text: 'No. It guarantees that USCIS takes action within the deadline. The action can be an approval, a request for evidence or a denial.' } },
  ],
};

export default function ProcessingTimesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      {children}
    </>
  );
}
