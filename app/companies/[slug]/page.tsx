import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  MapPin,
  ExternalLink,
  ShieldCheck,
  Globe2,
  ArrowRight,
  ChevronRight,
  Briefcase,
  FileText,
  CheckCircle2,
  Download,
} from 'lucide-react';
import { TARGET_COMPANIES_SEED, SECTOR_LABELS, AtsPlatform } from '@/lib/target-companies-seed';
import { getIngestSupabase } from '@/lib/supabase-admin';
import LiveCounterBadge from '@/components/LiveCounterBadge';
import ShareBar from '@/components/ShareBar';
import OpenInquiryButton from '@/components/OpenInquiryButton';

export const revalidate = 1800;

const ATS_GUIDANCE: Record<AtsPlatform, { parserNote: string; tips: string[] }> = {
  greenhouse: {
    parserNote: 'Greenhouse parses single-column PDF/DOCX text cleanly and relies on recruiter keyword filtering + scorecard questions.',
    tips: [
      'Use a clean single-column US Letter resume (no multi-column tables or text boxes).',
      'Mirror exact technical/clinical terms from the job description in your Skills and Experience bullets.',
      'Answer Greenhouse custom sponsorship/location questions accurately and attach a tailored cover letter.',
    ],
  },
  lever: {
    parserNote: 'Lever links candidate profiles directly to structured skills tags and recruiter keyword search.',
    tips: [
      'Place core domain skills in a plain-text Skills section near the top of page 1.',
      'Quantify production impact (latency, revenue, cost saved, users served) in every role.',
      'Include direct GitHub, Portfolio, or Google Scholar URLs in the header.',
    ],
  },
  ashby: {
    parserNote: 'Ashby is widely used by high-growth AI & SaaS teams that screen for engineering ownership and async writing.',
    tips: [
      'Highlight high-ownership systems shipped end-to-end with measurable metrics.',
      'Keep your resume to 1 concise page (2 pages only for staff/principal/research roles).',
      'For remote roles, mention US time-zone overlap and W-8BEN readiness in your application note.',
    ],
  },
  workday: {
    parserNote: 'Workday is strict about standard section headings ("Summary", "Experience", "Education", "Skills") and date formats.',
    tips: [
      'Use standard Month YYYY – Month YYYY dates and avoid icons, graphics, or headers/footers.',
      'Upload a clean .docx or text-based PDF so Workday auto-fills your work history without garbled fields.',
      'Double-check parsed Workday fields before submitting—never leave empty required job titles.',
    ],
  },
  icims: {
    parserNote: 'iCIMS is common across US hospitals and research centers and scores keyword density against clinical/technical requirements.',
    tips: [
      'Include exact license, certification, or degree acronyms (e.g., RN, BSN, PhD, HIPAA, Epic EHR).',
      'Avoid embedded tables or images; use standard bullet points.',
      'Mention Cap-Exempt H-1B eligibility clearly in your cover letter when applying to non-profit hospitals.',
    ],
  },
  custom_html: {
    parserNote: 'This employer uses an enterprise career portal with structured screening and direct recruiter review.',
    tips: [
      'Submit a US-standard single-column ATS resume with zero photos or personal bio data.',
      'Match the exact job title and top 5–6 skills in your Professional Summary.',
      'Apply directly on the official employer portal and verify your confirmation email.',
    ],
  },
};

export async function generateStaticParams() {
  return TARGET_COMPANIES_SEED.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = TARGET_COMPANIES_SEED.find((c) => c.slug === slug);
  if (!company) return {};

  const atsUpper = company.ats_type.toUpperCase();
  const sponsorshipTag = company.h1b_cap_exempt
    ? 'Cap-Exempt H-1B Visa Sponsorship'
    : company.remote_friendly
      ? 'Remote W-8BEN & Visa Sponsorship'
      : 'H-1B Visa Sponsorship';

  const title = `${company.name} H-1B Sponsorship, Salary & ${atsUpper} ATS Resume Guide (2026)`;
  const description = `${company.name} (${company.hq_location}) verified jobs, ${sponsorshipTag}, ${company.median_salary_band} salary band, and ${atsUpper} ATS resume tips & templates.`;
  const url = `https://www.uscareersolutions.online/companies/${company.slug}`;

  const keywords = [
    `${company.name} h1b visa sponsorship`,
    `${company.name} salary guide 2026`,
    `${company.name} ${company.ats_type} ats resume tips`,
    `${company.name} careers`,
    `${company.name} ats keywords`,
    ...(company.h1b_cap_exempt
      ? [`${company.name} cap exempt h1b jobs`, 'cap exempt hospitals in usa', 'h1b without lottery']
      : []),
    ...(company.remote_friendly
      ? [`${company.name} remote jobs worldwide`, `${company.name} w8ben contractor salary`, 'us remote jobs w8ben 2026']
      : []),
  ];

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', siteName: 'US Career Solutions' },
  };
}

export default async function CompanyHubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = TARGET_COMPANIES_SEED.find((c) => c.slug === slug);
  if (!company) notFound();

  let activeJobs: Array<{
    id: string;
    slug: string;
    title: string;
    location: string;
    visa_sponsorship: string;
    salary_text: string;
    posted_at: string;
  }> = [];

  try {
    const supabase = getIngestSupabase();
    const { data } = await supabase
      .from('verified_jobs')
      .select('id, slug, title, location, visa_sponsorship, salary_text, posted_at')
      .ilike('company', company.name)
      .eq('is_active', true)
      .order('posted_at', { ascending: false })
      .limit(25);
    activeJobs = (data || []) as typeof activeJobs;
  } catch {
    activeJobs = [];
  }

  const pageUrl = `https://www.uscareersolutions.online/companies/${company.slug}`;
  const atsInfo = ATS_GUIDANCE[company.ats_type];
  const relatedCompanies = TARGET_COMPANIES_SEED.filter(
    (c) => c.sector === company.sector && c.slug !== company.slug
  ).slice(0, 6);

  const coverLetterDocx = company.h1b_cap_exempt
    ? {
        href: '/downloads/templates/cap-exempt-h1b-cover-letter.docx',
        label: 'Cap-Exempt H-1B Cover Letter (.docx)',
      }
    : company.remote_friendly
      ? {
          href: '/downloads/templates/w8ben-remote-contractor-cover-letter.docx',
          label: 'W-8BEN Remote Contractor Cover Letter (.docx)',
        }
      : {
          href: '/downloads/templates/cap-exempt-h1b-cover-letter.docx',
          label: 'US Visa Sponsorship Cover Letter (.docx)',
        };

  const atsUpper = company.ats_type.toUpperCase();
  const faqs = [
    {
      q: `Does ${company.name} offer H-1B or Cap-Exempt visa sponsorship?`,
      a: company.h1b_cap_exempt
        ? `${company.name} is a non-profit hospital or research university eligible for Cap-Exempt H-1B sponsorship, meaning petitions can be filed year-round without the March H-1B lottery. Always confirm sponsorship terms on each specific posting.`
        : company.remote_friendly
          ? `${company.name} supports remote/distributed hiring (${company.visa_sponsorship_history}) and may engage international contractors under IRS Form W-8BEN or sponsor US-based visas depending on the role and entity.`
          : `${company.visa_sponsorship_history}. Visa sponsorship at ${company.name} depends on the specific department and role—always check the official ${atsUpper} job posting before applying.`,
    },
    {
      q: `What ATS system does ${company.name} use and how do I pass it?`,
      a: `${company.name} uses ${atsUpper} (${company.career_url}). ${atsInfo.parserNote}`,
    },
    {
      q: `What is the typical salary band at ${company.name}?`,
      a: `Based on our ${company.hq_location} employer radar, ${company.name} roles typically fall within the ${company.median_salary_band} compensation band depending on level, location, and department. Confirm exact pay ranges on the official ${atsUpper} posting.`,
    },
    {
      q: `What resume format works best for ${company.name} (${atsUpper})?`,
      a: `Use a clean single-column US Letter (8.5 × 11 in) resume in .docx or text-based .pdf with zero photos, tables, or graphics, and mirror exact skills from the ${company.name} job description.`,
    },
    {
      q: `How do I apply safely to ${company.name}?`,
      a: `Only apply through ${company.name}'s official domain (${company.official_domain}) or verified ${atsUpper} board. Legitimate US employers never charge application or visa placement fees.`,
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
          { '@type': 'ListItem', position: 2, name: 'Top 200 Companies', item: 'https://www.uscareersolutions.online/companies' },
          { '@type': 'ListItem', position: 3, name: company.name, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-900">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/companies" className="hover:text-slate-900">Top 200 Companies</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-semibold text-slate-900">{company.name}</span>
      </nav>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-0.5 rounded bg-blue-50 text-blue-700 font-bold">
                {SECTOR_LABELS[company.sector]}
              </span>
              {company.h1b_cap_exempt && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" /> Cap-Exempt H-1B
                </span>
              )}
              {company.remote_friendly && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold">
                  <Globe2 className="w-3.5 h-3.5" /> Remote Friendly
                </span>
              )}
              <LiveCounterBadge kind="view" counterKey={`/companies/${company.slug}`} />
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              {company.name} — Careers, Visa &amp; ATS Radar
            </h1>
            <p className="text-sm text-slate-600 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-slate-400" />
              {company.hq_location} · Official Domain: <strong>{company.official_domain}</strong>
            </p>
          </div>

          <a
            href={company.career_url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 shrink-0"
          >
            Official Careers Portal <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Company Fact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-slate-500 font-medium mb-1">ATS Platform</div>
            <div className="font-bold text-slate-900 uppercase">{company.ats_type}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-slate-500 font-medium mb-1">Visa / Sponsorship Note</div>
            <div className="font-bold text-slate-900">{company.visa_sponsorship_history}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-slate-500 font-medium mb-1">Median Salary Band</div>
            <div className="font-bold text-slate-900">{company.median_salary_band}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-slate-500 font-medium mb-1">Active Verified Jobs</div>
            <div className="font-bold text-blue-700">{activeJobs.length} Open Roles</div>
          </div>
        </div>

        {/* Active Verified Jobs List */}
        <div className="space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-blue-600" />
            Verified Open Roles, Salary &amp; Visa Sponsorship at {company.name}
          </h2>

          {activeJobs.length === 0 ? (
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-600 space-y-2">
              <p>
                No cached roles from {company.name}&apos;s latest ATS scan yet, or roles are hosted on an interactive portal.
              </p>
              <a
                href={company.career_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-blue-600 hover:underline"
              >
                Browse live openings directly on {company.name} <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
              {activeJobs.map((job) => (
                <Link
                  key={job.id}
                  href={`/jobs/${job.slug}`}
                  className="p-4 bg-white hover:bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors"
                >
                  <div>
                    <div className="font-bold text-sm text-slate-900">{job.title}</div>
                    <div className="text-xs text-slate-500">
                      {job.location} · {job.visa_sponsorship} · {job.salary_text}
                    </div>
                  </div>
                  <span className="text-xs font-bold text-blue-600 inline-flex items-center gap-1 shrink-0">
                    View &amp; ATS Checklist <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* ATS Parser & Visa Playbook */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
              {company.name} {atsUpper} ATS Resume Tips &amp; Keyword Checklist
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">{atsInfo.parserNote}</p>
            <ul className="space-y-2 text-xs text-slate-700">
              {atsInfo.tips.map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
              Free US Letter ATS Resume &amp; Cover Letter Templates for {company.name}
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Download our editable US Letter templates formatted for {company.ats_type.toUpperCase()} parsers:
            </p>
            <div className="space-y-2">
              <a
                href="/downloads/templates/us-ats-single-column-resume.docx"
                download
                className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200 hover:border-blue-500 text-xs font-bold text-slate-900 transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-700" />
                  US ATS Single-Column Resume (.docx)
                </span>
                <Download className="w-3.5 h-3.5 text-slate-500" />
              </a>
              <a
                href={coverLetterDocx.href}
                download
                className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200 hover:border-blue-500 text-xs font-bold text-slate-900 transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-700" />
                  {coverLetterDocx.label}
                </span>
                <Download className="w-3.5 h-3.5 text-slate-500" />
              </a>
            </div>
          </div>
        </div>

        {/* Service & Guide Links */}
        <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs sm:text-sm text-slate-700">
            <strong className="text-slate-900 block">Applying to {company.name}?</strong>
            Test your resume against {company.ats_type.toUpperCase()} ATS rules or get 1-on-1 tailoring.
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link
              href="/tools/ats-scanner"
              className="px-4 py-2 rounded-xl bg-white border border-blue-300 text-blue-800 text-xs font-bold hover:bg-blue-100"
            >
              Free ATS Scanner
            </Link>
            <OpenInquiryButton
              topic={`I am applying to ${company.name} and need help with my US ATS resume.`}
              label="Message Us (WhatsApp Reply)"
            />
          </div>
        </div>

        {/* FAQs */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <h2 className="text-base font-extrabold text-slate-900">
            Frequently Asked Questions: {company.name} Visa Sponsorship, Salary &amp; ATS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((f) => (
              <div key={f.q} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <h3 className="text-xs font-bold text-slate-900">{f.q}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Companies in Same Sector */}
      {relatedCompanies.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              More {SECTOR_LABELS[company.sector]} Employers
            </h2>
            <Link href="/companies" className="text-xs font-bold text-blue-600 hover:underline">
              All 200 Companies →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {relatedCompanies.map((rel) => (
              <Link
                key={rel.slug}
                href={`/companies/${rel.slug}`}
                className="p-3.5 rounded-xl border border-slate-200 hover:border-blue-400 transition-colors flex items-center justify-between gap-2"
              >
                <div>
                  <div className="font-bold text-xs sm:text-sm text-slate-900">{rel.name}</div>
                  <div className="text-[11px] text-slate-500">{rel.hq_location}</div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}

      <ShareBar
        title={`${company.name} H-1B Sponsorship, Salary & ${atsUpper} ATS Resume Guide (2026)`}
        url={pageUrl}
        subtitle={`Share ${company.name} career intelligence`}
      />
    </div>
  );
}
