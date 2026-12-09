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

export const revalidate = 1800;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) return {};

  const title = `${job.title} at ${job.company} (${job.visaSponsorship})`;
  const description = `${job.title} at ${job.company} (${job.location}). ${job.visaSponsorship}. Verified ${new Date(
    job.lastVerifiedAt || job.postedDate
  ).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} from ${
    job.sourceName || 'Official Portal'
  }.`;
  const url = `https://www.uscareersolutions.online/jobs/${job.slug}`;

  return {
    title,
    description,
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
  ];

  // Emit Google JobPosting schema only for active listings
  if (!isExpired) {
    const jobPostingSchema: Record<string, unknown> = {
      '@type': 'JobPosting',
      title: job.title,
      description: job.description,
      datePosted: job.postedDate,
      validThrough: job.expiresAt,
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
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 flex items-start gap-3.5">
          <AlertTriangle className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm text-slate-700">
            <div className="font-bold text-[#0F172A]">
              Position Closed / Expired
            </div>
            <p>
              This listing passed its verification window and is no longer accepting new applications. Browse the similar active opportunities below or search all open roles on{' '}
              <Link href="/jobs" className="text-[#2563EB] font-semibold hover:underline">
                /jobs
              </Link>
              .
            </p>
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

          <h1 className="text-2xl sm:text-4xl font-black text-[#0F172A] tracking-tight leading-tight">
            {job.title}
          </h1>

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
            Always verify offers and never pay placement fees.{' '}
            <Link href="/tools/scam-checker" className="text-[#2563EB] font-semibold hover:underline">
              Check an offer in Scam Checker →
            </Link>
          </span>
          <Link href="/services" className="font-semibold text-[#0F172A] hover:text-[#2563EB]">
            Need 1-on-1 CV &amp; Application Help? →
          </Link>
        </div>
      </div>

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
