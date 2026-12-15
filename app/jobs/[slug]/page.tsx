import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Building2,
  MapPin,
  ShieldCheck,
  ExternalLink,
  FileText,
  Mail,
  Sparkles,
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import { getActiveJobs, getJobBySlug } from '@/lib/jobs-repository';
import { getMatchedKitForJob } from '@/lib/job-matching';
import OrgLogo from '@/components/OrgLogo';
import LiveCounterBadge from '@/components/LiveCounterBadge';
import ShareBar from '@/components/ShareBar';

export const revalidate = 1800;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) return {};

  const title = `${job.title} at ${job.company} — Salary Context, Visa & ATS Resume Guide (2026)`;
  const description = `Apply for ${job.title} at ${job.company} in ${job.location}. ${job.visaSponsorship} eligibility, verified ${new Date(
    job.lastVerifiedAt || job.postedDate
  ).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} from ${
    job.sourceName || 'Official Portal'
  }. Includes ATS keywords & matched CV.`;
  const url = `https://www.uscareersolutions.online/jobs/${job.slug}`;

  return {
    title,
    description,
    keywords: [
      `${job.title.toLowerCase()}`,
      `${job.company.toLowerCase()} careers`,
      `${job.visaSponsorship.toLowerCase()}`,
      ...(job.skills || []).slice(0, 5).map((s) => s.toLowerCase()),
    ],
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'article',
    },
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) notFound();

  const isExpired = job.isActive === false;
  const matchedKit = getMatchedKitForJob(job);
  const allActive = await getActiveJobs(60);
  const similarJobs = allActive
    .filter((j) => j.id !== job.id && (j.visaSponsorship === job.visaSponsorship || j.category === job.category))
    .slice(0, 3);

  const verifiedDateStr = new Date(job.lastVerifiedAt || job.postedDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const postedDateStr = new Date(job.postedDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const visaGuidance =
    job.visaSponsorship === 'US Remote (Contractor/W-8BEN)'
      ? `No US work visa is required when working 100% outside the United States. Prepare IRS Form W-8BEN (0% US tax withholding) and set up USD payouts via Wise Business or Deel.`
      : job.visaSponsorship === 'Cap-Exempt H-1B'
        ? `${job.company} qualifies as a Cap-Exempt H-1B employer—petitions can be filed year-round without entering the March H-1B lottery.`
        : job.visaSponsorship === 'Schedule A EB-3 Nurse'
          ? `Registered Nurses under Schedule A Group I bypass the 18–24 month PERM labor certification. Have your NCLEX-RN pass, English score, and CGFNS VisaScreen ready.`
          : job.visaSponsorship === 'H-2A Agricultural Visa' || job.visaSponsorship === 'H-2B Seasonal Visa'
            ? `Under US DOL rules (20 CFR § 655.135), ${job.company} and its recruiters cannot charge you placement or visa fees. Confirm exact season dates and AEWR wage rates on the official portal.`
            : `Highlight your US work eligibility (${job.visaSponsorship}) clearly in your cover letter and tailor your resume to ${job.company}'s exact requirements.`;

  const jobFaqs = [
    {
      q: `How do I apply for ${job.title} at ${job.company}?`,
      a: `Use the official employer link above (${job.sourceName || 'Direct Portal'}). Before submitting, tailor your ${matchedKit.resumeLabel} with key skills (${(job.skills || []).slice(0, 4).join(', ') || 'from the role description'}) and attach a concise ${matchedKit.coverLetterLabel}.`,
    },
    {
      q: `What visa or work authorization applies to this ${job.company} role?`,
      a: visaGuidance,
    },
    {
      q: `Is this ${job.company} listing verified and free to apply?`,
      a: `Yes. Verified on ${verifiedDateStr} from ${job.sourceName || 'Official Portal'}. Legitimate US employers never charge candidates application or visa placement fees.`,
    },
  ];

  const pageUrl = `https://www.uscareersolutions.online/jobs/${job.slug}`;

  const jsonLdGraph: Record<string, unknown>[] = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
        { '@type': 'ListItem', position: 2, name: 'Jobs', item: 'https://www.uscareersolutions.online/jobs' },
        { '@type': 'ListItem', position: 3, name: `${job.title} — ${job.company}`, item: pageUrl },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: jobFaqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  // Emit Google JobPosting schema only for active listings
  if (!isExpired) {
    const jobPostingSchema: Record<string, unknown> = {
      '@type': 'JobPosting',
      title: job.title,
      description: job.description,
      datePosted: job.postedDate,
      validThrough: job.expiresAt,
      directApply: true,
      employmentType: job.visaSponsorship === 'US Remote (Contractor/W-8BEN)' ? 'CONTRACTOR' : 'FULL_TIME',
      hiringOrganization: {
        '@type': 'Organization',
        name: job.company,
      },
      ...(job.isRemote
        ? {
            jobLocationType: 'TELECOMMUTE',
            applicantLocationRequirements: { '@type': 'Country', name: 'Worldwide' },
          }
        : {
            jobLocation: {
              '@type': 'Place',
              address: {
                '@type': 'PostalAddress',
                addressLocality: job.city || job.location,
                addressRegion: job.state || 'US',
                addressCountry: 'US',
              },
            },
          }),
    };

    if (job.salaryMin) {
      jobPostingSchema.baseSalary = {
        '@type': 'MonetaryAmount',
        currency: job.salaryCurrency || 'USD',
        value: {
          '@type': 'QuantitativeValue',
          minValue: job.salaryMin,
          maxValue: job.salaryMax || job.salaryMin,
          unitText: job.salaryPeriod === 'hour' ? 'HOUR' : 'YEAR',
        },
      };
    }

    jsonLdGraph.push(jobPostingSchema);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': jsonLdGraph }) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
        <Link href="/" className="hover:text-[#0F172A]">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/jobs" className="hover:text-[#0F172A] font-medium text-slate-700">US &amp; Remote Jobs</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-semibold text-[#0F172A] truncate max-w-[260px]">{job.title}</span>
      </nav>

      {/* Expired Banner (10-Year SEO Equity Preservation) */}
      {isExpired && (
        <div className="rounded-2xl bg-rose-50 border border-rose-200 p-5 space-y-3">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm text-slate-700">
              <div className="font-bold text-rose-900 flex flex-wrap items-center gap-2">
                <span>This Position Is Closed</span>
                <span className="text-[11px] px-2 py-0.5 rounded bg-white border border-rose-200 text-rose-700">
                  Closed · {(job.lastVerifiedAt || job.postedDate).slice(0, 10)}
                </span>
              </div>
              <p>
                This listing is kept live as an archive for ATS keywords, salary context, and CV preparation. Browse currently open roles below or set up free alerts.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5 pl-8">
            <Link
              href="/jobs"
              className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold"
            >
              Browse Currently Open Jobs
            </Link>
            <Link
              href="/tools/ats-scanner"
              className="px-4 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 text-xs font-bold"
            >
              Update Your ATS Resume
            </Link>
          </div>
        </div>
      )}

      {/* Main Job Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-6">
        <div className="space-y-3 border-b border-slate-100 pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-[#2563EB] bg-blue-50 px-2.5 py-0.5 rounded-md">
              {job.visaSponsorship}
            </span>
            <span className="text-slate-400">·</span>
            <span className="font-semibold text-slate-600">{job.category}</span>
            <span className="text-slate-400">·</span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#0284C7]">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified {verifiedDateStr} · Source: {job.sourceName || 'Official Portal'}
            </span>
          </div>

          <div className="flex items-start gap-4">
            <OrgLogo name={job.company} url={job.sourceUrl} />
            <h1 className="text-2xl sm:text-4xl font-black text-[#0F172A] tracking-tight leading-tight">
              {job.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#0F172A]">
              <Building2 className="w-4 h-4 text-slate-400" />
              {job.company}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-slate-400" />
              {job.location}
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <Calendar className="w-4 h-4 text-slate-400" />
              Posted {postedDateStr}
            </span>
            {job.salaryMin && (
              <span className="font-bold text-[#0284C7]">
                ${job.salaryMin.toLocaleString()} – ${(job.salaryMax || job.salaryMin).toLocaleString()}{' '}
                {job.salaryPeriod === 'hour' ? 'USD/hr' : 'USD/yr'}
              </span>
            )}
            <LiveCounterBadge kind="view" counterKey={`/jobs/${job.slug}`} />
          </div>
        </div>

        {/* Verified Job Summary Table */}
        <div className="rounded-2xl border border-slate-200 overflow-hidden">
          <div className="bg-slate-900 text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider flex items-center justify-between">
            <span>Verified Job Fact Sheet</span>
            <span className="text-slate-300 font-medium">Official Source Only</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 text-xs">
            <div className="divide-y divide-slate-100">
              <div className="px-4 py-2.5 flex justify-between gap-2">
                <span className="text-slate-500 font-medium">Employer</span>
                <span className="font-bold text-slate-900 text-right">{job.company}</span>
              </div>
              <div className="px-4 py-2.5 flex justify-between gap-2">
                <span className="text-slate-500 font-medium">Work Mode</span>
                <span className="font-semibold text-slate-800 text-right">{job.workMode || (job.isRemote ? 'Remote' : 'Not stated')}</span>
              </div>
              <div className="px-4 py-2.5 flex justify-between gap-2">
                <span className="text-slate-500 font-medium">Salary Stated</span>
                <span className="font-semibold text-slate-800 text-right">
                  {job.salaryMin
                    ? `$${job.salaryMin.toLocaleString()}–$${(job.salaryMax || job.salaryMin).toLocaleString()}`
                    : job.salaryText || 'Not stated in job posting'}
                </span>
              </div>
              <div className="px-4 py-2.5 flex justify-between gap-2">
                <span className="text-slate-500 font-medium">Deadline</span>
                <span className="font-semibold text-slate-800 text-right">{job.deadlineText || 'Not stated in job posting'}</span>
              </div>
            </div>
            <div className="divide-y divide-slate-100">
              <div className="px-4 py-2.5 flex justify-between gap-2">
                <span className="text-slate-500 font-medium">Visa / Route</span>
                <span className="font-semibold text-blue-700 text-right">{job.visaSponsorshipStated || job.visaSponsorship}</span>
              </div>
              <div className="px-4 py-2.5 flex justify-between gap-2">
                <span className="text-slate-500 font-medium">Education</span>
                <span className="font-semibold text-slate-800 text-right">{job.education || 'Not stated in job posting'}</span>
              </div>
              <div className="px-4 py-2.5 flex justify-between gap-2">
                <span className="text-slate-500 font-medium">Experience</span>
                <span className="font-semibold text-slate-800 text-right">{job.experienceYears || 'Not stated in job posting'}</span>
              </div>
              <div className="px-4 py-2.5 flex justify-between gap-2">
                <span className="text-slate-500 font-medium">ATS Platform</span>
                <span className="font-semibold text-slate-800 uppercase text-right">{job.atsType || 'Direct Portal'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Direct Official Apply + Matched Prep Actions */}
        {!isExpired && (
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={job.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0284C7] hover:from-[#1D4ED8] hover:to-[#0369A1] text-white text-sm font-bold inline-flex items-center gap-2 shadow-sm transition-all"
            >
              <span>Apply on Official Employer Site</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              href={`/resume-templates/${matchedKit.resumeSlug}`}
              className="px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-[#0284C7] text-[#0F172A] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
            >
              <FileText className="w-4 h-4 text-[#2563EB]" />
              {matchedKit.resumeLabel} (.docx)
            </Link>
            <Link
              href={`/cover-letters/${matchedKit.coverLetterSlug}`}
              className="px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-[#0284C7] text-[#0F172A] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4 text-[#0284C7]" />
              {matchedKit.coverLetterLabel}
            </Link>
            <Link
              href={`/tools/ats-scanner?jobTitle=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company)}&desc=${encodeURIComponent(job.description)}`}
              className="px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-[#F59E0B] text-[#0F172A] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-[#F59E0B]" />
              ATS Match Check
            </Link>
          </div>
        )}

        {/* Role Description */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-[#0F172A]">Role Overview</h2>
          <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
            {job.description}
          </p>
        </div>

        {/* Requirements */}
        {job.requirements && job.requirements.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-[#0F172A]">Key Qualifications</h2>
            <ul className="space-y-2">
              {job.requirements.map((req, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Skills */}
        {job.skills && job.skills.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {job.skills.map((s) => (
              <span key={s} className="px-3 py-1 rounded-md bg-slate-100 text-xs font-medium text-slate-700">
                {s}
              </span>
            ))}
          </div>
        )}

        {/* Safety & 1-on-1 Support */}
        <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
          <span>
            Compare net take-home pay in{' '}
            <Link href="/tools/salary-tax-calculator" className="text-[#2563EB] font-semibold hover:underline">
              Salary &amp; Tax Calculator
            </Link>{' '}
            or check{' '}
            <Link href="/tools/processing-times" className="text-[#2563EB] font-semibold hover:underline">
              USCIS Processing Times
            </Link>
            .
          </span>
          <div className="flex items-center gap-3">
            <Link href="/services" className="font-semibold text-[#0F172A] hover:text-[#2563EB]">
              ATS Resume Tailoring →
            </Link>
            <a
              href={`https://wa.me/8801981505761?text=${encodeURIComponent(`Hi, I need help applying for ${job.title} at ${job.company}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
            >
              WhatsApp Help
            </a>
          </div>
        </div>
      </div>

      {/* Social Share Bar */}
      <ShareBar
        title={`${job.title} at ${job.company} (${job.visaSponsorship})`}
        url={pageUrl}
        subtitle="Share this verified US opportunity"
      />

      {/* Job-Specific Application Playbook & SEO FAQs */}
      <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-9 shadow-xs space-y-6">
        <div className="space-y-2">
          <h2 className="text-lg sm:text-xl font-black text-[#0F172A]">
            How to Apply &amp; Win: {job.title} at {job.company}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {visaGuidance}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1.5">
            <div className="font-bold text-[#2563EB]">1. Match ATS Keywords</div>
            <p className="text-slate-600 leading-relaxed">
              Include these exact skills naturally in your summary and bullets:{' '}
              <strong className="text-[#0F172A]">{(job.skills || []).slice(0, 4).join(', ') || job.category}</strong>.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1.5">
            <div className="font-bold text-[#0284C7]">2. Attach Matched A4 Kit</div>
            <p className="text-slate-600 leading-relaxed">
              Pair our{' '}
              <Link href={`/resume-templates/${matchedKit.resumeSlug}`} className="text-[#2563EB] font-semibold hover:underline">
                {matchedKit.resumeLabel}
              </Link>{' '}
              with the{' '}
              <Link href={`/cover-letters/${matchedKit.coverLetterSlug}`} className="text-[#2563EB] font-semibold hover:underline">
                {matchedKit.coverLetterLabel}
              </Link>.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1.5">
            <div className="font-bold text-[#0F172A]">3. Verify &amp; Follow Up</div>
            <p className="text-slate-600 leading-relaxed">
              Apply directly on {job.company}&apos;s portal and send a 3-line outreach note via our{' '}
              <Link href="/tools/outreach-gen" className="text-[#2563EB] font-semibold hover:underline">
                Outreach Generator
              </Link>.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 space-y-3">
          <h3 className="text-sm font-extrabold text-[#0F172A]">
            Frequently Asked Questions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {jobFaqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1">
                <h4 className="text-xs font-bold text-[#0F172A]">{faq.q}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Similar Active Jobs */}
      {similarJobs.length > 0 && (
        <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-extrabold text-[#0F172A]">
              Similar Active Opportunities
            </h2>
            <Link href="/jobs" className="text-xs font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> All Active Jobs
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {similarJobs.map((sim) => (
              <Link
                key={sim.id}
                href={`/jobs/${sim.slug}`}
                className="rounded-2xl border border-slate-200 hover:border-[#0284C7] p-4 transition-colors space-y-1.5"
              >
                <div className="text-[11px] font-bold text-[#0284C7]">{sim.visaSponsorship}</div>
                <div className="text-sm font-bold text-[#0F172A] line-clamp-2">{sim.title}</div>
                <div className="text-xs text-slate-500">{sim.company} · {sim.location}</div>
                <div className="text-xs font-semibold text-[#2563EB] inline-flex items-center gap-1 pt-1">
                  View Role <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
