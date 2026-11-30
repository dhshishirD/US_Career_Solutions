import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.uscareersolutions.online/tools/salary-tax-calculator",
  },
  title: 'US Take-Home Pay Calculator: W-2, F-1 OPT & W-8BEN (2026)',
  description: 'Estimate your US net pay after federal, state and FICA tax for all 50 states, including F-1 OPT and W-8BEN contractor modes. Free.',
  openGraph: {
    title: 'US Take-Home Pay Calculator: W-2, F-1 OPT & W-8BEN (2026)',
    description: 'Estimate your US net pay after federal, state and FICA tax for all 50 states, including F-1 OPT and W-8BEN contractor modes. Free.',
    url: 'https://www.uscareersolutions.online/tools/salary-tax-calculator',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'US Take-Home Pay Calculator: W-2, F-1 OPT & W-8BEN (2026)',
    description: 'Estimate your US net pay after federal, state and FICA tax for all 50 states, including F-1 OPT and W-8BEN contractor modes. Free.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'US Paycheck & Net Take-Home Tax Calculator',
  url: 'https://www.uscareersolutions.online/tools/salary-tax-calculator',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'All',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  description: 'Instant US Take-Home Pay & Federal/State Tax Calculator with F-1 OPT FICA exemption & Remote W-8BEN treaty analysis.',
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is the take-home pay on a $100,000 salary?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For a single filer in a state with no income tax, using 2026 figures, federal tax is about $13,170 and FICA is $7,650, so net pay is roughly $79,180 a year (about $6,600 a month). Married filing jointly gives about $84,710 a year. 401(k), health insurance and local taxes change the real paycheck.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does the F-1 FICA exemption apply to everyone on OPT?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'It applies while you are a nonresident alien for tax purposes, generally the first five calendar years on an F-1 visa. After you meet the substantial presence test, FICA applies. Confirm your status with your payroll team or a tax professional.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does Form W-8BEN work for remote independent contractors?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Form W-8BEN establishes foreign status with a US payer. Withholding depends on where the work is performed and on any tax treaty between the US and your country of residence.',
      },
    },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      {children}
    </>
  );
}
