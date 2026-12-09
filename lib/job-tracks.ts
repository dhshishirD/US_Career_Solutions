import { VisaSponsorshipType } from './types';

export interface JobTrackConfig {
  slug: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  visaFilters: VisaSponsorshipType[];
  directoryHref?: string;
  directoryLabel?: string;
  resumeSlug: string;
  resumeLabel: string;
  coverLetterSlug: string;
  coverLetterLabel: string;
  faqs: { q: string; a: string }[];
}

export const JOB_TRACKS: JobTrackConfig[] = [
  {
    slug: 'remote-usd-w8ben',
    title: 'Global Remote USD Jobs (Form W-8BEN · No US Visa Needed)',
    shortTitle: 'Remote USD (W-8BEN)',
    seoTitle: 'Remote USD Jobs Worldwide (W-8BEN Contractor · No Visa Needed)',
    seoDescription:
      'Browse verified global remote jobs paid in USD for international engineers, AI evaluators, support specialists, and virtual assistants using Form W-8BEN.',
    keywords: [
      'remote usd jobs worldwide',
      'w8ben remote jobs',
      'us remote contractor jobs international',
      'work for us company remotely without visa',
    ],
    visaFilters: ['US Remote (Contractor/W-8BEN)'],
    directoryHref: '/landing/us-remote-jobs-w8ben',
    directoryLabel: 'W-8BEN Contractor Guide',
    resumeSlug: 'remote-usd-contractor-resume',
    resumeLabel: 'W-8BEN Remote Contractor CV',
    coverLetterSlug: 'remote-usd-contractor-w8ben-cover-letter',
    coverLetterLabel: 'W-8BEN Remote Cover Letter',
    faqs: [
      {
        q: 'Do I need a US visa to work remote USD contractor jobs under Form W-8BEN?',
        a: 'No. When you work 100% outside the United States as an independent contractor, no US work visa is required and Form W-8BEN establishes 0% US tax withholding.',
      },
      {
        q: 'How do international contractors receive USD payouts?',
        a: 'Most US startups pay global contractors via Wise Business, Deel, Remote.com, or international USD wire.',
      },
    ],
  },
  {
    slug: 'cap-exempt-h1b',
    title: 'Cap-Exempt H-1B Jobs (Universities, Hospitals & Research Labs)',
    shortTitle: 'Cap-Exempt H-1B',
    seoTitle: 'Cap-Exempt H-1B Jobs & Employers (No Lottery · Year-Round)',
    seoDescription:
      'Find cap-exempt H-1B jobs at accredited US universities, teaching hospitals, and nonprofit research institutions sponsoring year-round without the H-1B lottery.',
    keywords: [
      'cap exempt h1b jobs',
      'h1b cap exempt employers',
      'h1b visa cap exempt jobs',
      'lottery exempt h1b sponsorship',
    ],
    visaFilters: ['Cap-Exempt H-1B'],
    directoryHref: '/jobs/cap-exempt-directory',
    directoryLabel: '52+ Cap-Exempt Employers Directory',
    resumeSlug: 'j1-trainee-cap-exempt-research-cv',
    resumeLabel: 'Cap-Exempt H-1B & Research CV',
    coverLetterSlug: 'f1-opt-cap-exempt-h1b-cover-letter',
    coverLetterLabel: 'Cap-Exempt H-1B Cover Letter',
    faqs: [
      {
        q: 'Can cap-exempt H-1B jobs be filed any time of year?',
        a: 'Yes. Qualifying universities, affiliated teaching hospitals, and nonprofit research labs are exempt from the annual H-1B lottery and can file H-1B petitions year-round.',
      },
    ],
  },
  {
    slug: 'schedule-a-nursing',
    title: 'Schedule A Registered Nurse (RN) Jobs — Direct EB-3 Green Card',
    shortTitle: 'Schedule A Nursing (EB-3)',
    seoTitle: 'Schedule A Nurse Green Card & EB-3 RN Visa Sponsorship Jobs',
    seoDescription:
      'Explore direct-hire US hospital Registered Nurse (RN) jobs offering Schedule A EB-3 Green Card sponsorship with no PERM labor certification delay.',
    keywords: [
      'nurse sponsorship jobs',
      'schedule a nurse green card',
      'eb3 visa sponsorship jobs',
      'rn visa sponsorship',
    ],
    visaFilters: ['Schedule A EB-3 Nurse'],
    directoryHref: '/jobs/nursing-schedule-a-directory',
    directoryLabel: 'Schedule A Nursing Directory',
    resumeSlug: 'registered-nurse-eb3-resume',
    resumeLabel: 'Registered Nurse EB-3 Resume',
    coverLetterSlug: 'schedule-a-registered-nurse-cover-letter',
    coverLetterLabel: 'RN Hospital Cover Letter',
    faqs: [
      {
        q: 'Why do Schedule A RN jobs skip PERM labor certification?',
        a: 'Under Schedule A Group I, Registered Nurses are recognized as a shortage occupation, allowing US hospitals to file Form I-140 directly without a 2-year PERM process.',
      },
    ],
  },
  {
    slug: 'h2a-h2b-seasonal',
    title: 'H-2A Agricultural & H-2B Seasonal / Trades Visa Jobs',
    shortTitle: 'H-2A / H-2B Seasonal',
    seoTitle: 'H-2A & H-2B Visa Sponsorship Jobs (Agriculture, Hospitality & Trades)',
    seoDescription:
      'Find certified US H-2A farm/orchard jobs and H-2B hospitality, construction, and logistics roles with official AEWR wages and employer-paid sponsorship.',
    keywords: [
      'h2b visa sponsorship jobs',
      'h2a visa sponsorship jobs',
      'hospitality jobs with visa sponsorship',
      'trucking companies that sponsor work visas',
    ],
    visaFilters: ['H-2A Agricultural Visa', 'H-2B Seasonal Visa'],
    directoryHref: '/jobs/seasonal-h2-directory',
    directoryLabel: 'H-2A / H-2B Seasonal Directory',
    resumeSlug: 'h2a-agricultural-farm-worker-resume',
    resumeLabel: 'H-2A / H-2B Seasonal Resume',
    coverLetterSlug: 'h2a-h2b-seasonal-trades-application-letter',
    coverLetterLabel: 'H-2A / H-2B Application Letter',
    faqs: [
      {
        q: 'Do legitimate H-2A or H-2B sponsors charge workers placement fees?',
        a: 'No. Under US Department of Labor regulations, employers and recruiters are prohibited from charging workers any fee for H-2A or H-2B job placement.',
      },
    ],
  },
  {
    slug: 'f1-opt-stem',
    title: 'F-1 OPT & STEM OPT Friendly US Jobs',
    shortTitle: 'F-1 OPT / STEM OPT',
    seoTitle: 'F-1 OPT & STEM OPT Friendly US Jobs (Entry-Level & New Grad)',
    seoDescription:
      'Search US jobs open to F-1 OPT and 24-month STEM OPT graduates across software engineering, quantitative research, cloud infrastructure, and analytics.',
    keywords: [
      'opt friendly jobs usa',
      'stem opt visa sponsorship jobs',
      'f1 opt entry level jobs',
      'jobs that offer visa sponsorship',
    ],
    visaFilters: ['OPT/CPT Friendly', 'H-1B Sponsor'],
    directoryHref: '/tools/opt-grace-period-calculator',
    directoryLabel: 'OPT Grace Period Calculator',
    resumeSlug: 'f1-opt-new-grad-resume',
    resumeLabel: 'F-1 / OPT New Grad Resume',
    coverLetterSlug: 'f1-opt-cap-exempt-h1b-cover-letter',
    coverLetterLabel: 'OPT & H-1B Cover Letter',
    faqs: [
      {
        q: 'How long can F-1 STEM OPT graduates work in the US without H-1B?',
        a: 'Eligible STEM graduates receive 12 months of initial OPT plus a 24-month STEM OPT extension—36 months total work authorization with an E-Verify employer.',
      },
    ],
  },
];

export function getJobTrackBySlug(slug: string): JobTrackConfig | undefined {
  return JOB_TRACKS.find((t) => t.slug === slug);
}
