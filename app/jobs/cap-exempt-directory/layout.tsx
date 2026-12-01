import { Metadata } from 'next';
import { CAP_EXEMPT_EMPLOYERS } from '@/lib/cap-exempt-data';

const COUNT = CAP_EXEMPT_EMPLOYERS.length;

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.uscareersolutions.online/jobs/cap-exempt-directory",
  },
  title: `${COUNT} Cap-Exempt H-1B Employers & University Database [2026 Directory]`,
  description: `Search ${COUNT} curated Cap-Exempt H-1B employers in the USA. Browse universities, non-profit research institutes, and hospital networks that can file H-1B petitions year-round with no annual lottery.`,
  openGraph: {
    title: `${COUNT} Cap-Exempt H-1B Employers & University Database [2026 Directory]`,
    description: `Bypass the annual H-1B lottery. Explore ${COUNT} US universities, medical centers, and research foundations that can file H-1B petitions year-round under INA § 214(g)(5).`,
    url: 'https://www.uscareersolutions.online/jobs/cap-exempt-directory',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${COUNT} Cap-Exempt H-1B Employers Database [2026]`,
    description: `Bypass the annual H-1B lottery. Explore ${COUNT} US universities, medical centers, and research foundations that can file year-round.`,
  },
};

export default function CapExemptLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'Cap-Exempt H-1B Employer & University Database',
    url: 'https://www.uscareersolutions.online/jobs/cap-exempt-directory',
    description: 'Comprehensive directory of accredited US higher education institutions, non-profit research organizations, and affiliated medical networks exempt from the annual 85,000 H-1B lottery cap under INA § 214(g)(5).',
    keywords: ['Cap-Exempt H-1B', 'USCIS INA 214(g)(5)', 'University Visa Sponsorship', 'Non-Profit Research Jobs'],
    creator: {
      '@type': 'Organization',
      name: 'US Career Solutions Intelligence Team',
      url: 'https://www.uscareersolutions.online',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
