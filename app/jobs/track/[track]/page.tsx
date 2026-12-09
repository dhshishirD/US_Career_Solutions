import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  FileText,
  Mail,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';
import { JOB_TRACKS, getJobTrackBySlug } from '@/lib/job-tracks';
import { getActiveJobs } from '@/lib/jobs-repository';
import JobCard from '@/components/JobCard';

export const revalidate = 1800;

export function generateStaticParams() {
  return JOB_TRACKS.map((t) => ({ track: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ track: string }>;
}): Promise<Metadata> {
  const { track } = await params;
  const cfg = getJobTrackBySlug(track);
  if (!cfg) return {};

  const url = `https://www.uscareersolutions.online/jobs/track/${cfg.slug}`;
  return {
    title: cfg.seoTitle,
    description: cfg.seoDescription,
    keywords: cfg.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: cfg.seoTitle,
      description: cfg.seoDescription,
      url,
      type: 'website',
    },
  };
}

export default async function JobTrackPage({
  params,
}: {
  params: Promise<{ track: string }>;
}) {
  const { track } = await params;
  const cfg = getJobTrackBySlug(track);
  if (!cfg) notFound();

  const allActive = await getActiveJobs(120);
  const matchingJobs = allActive.filter((j) =>
    cfg.visaFilters.includes(j.visaSponsorship)
  );

  const pageUrl = `https://www.uscareersolutions.online/jobs/track/${cfg.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
          { '@type': 'ListItem', position: 2, name: 'Jobs', item: 'https://www.uscareersolutions.online/jobs' },
          { '@type': 'ListItem', position: 3, name: cfg.shortTitle, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: cfg.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
        <Link href="/" className="hover:text-[#0F172A]">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/jobs" className="hover:text-[#0F172A] font-medium text-slate-700">Jobs</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-semibold text-[#0F172A]">{cfg.shortTitle}</span>
      </nav>

      {/* Executive Track Header */}
      <div className="rounded-3xl bg-gradient-to-br from-[#0A1128] via-[#0F172A] to-[#1E3A8A] text-white p-7 sm:p-10 shadow-lg space-y-5">
        <Link
          href="/jobs"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#38BDF8] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to All Active Jobs
        </Link>

        <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
          {cfg.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          {cfg.seoDescription}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-semibold">
          <Link
            href={`/resume-templates/${cfg.resumeSlug}`}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0284C7] text-white inline-flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5" />
            {cfg.resumeLabel} (.docx)
          </Link>
          <Link
            href={`/cover-letters/${cfg.coverLetterSlug}`}
            className="px-4 py-2.5 rounded-xl bg-white text-[#0F172A] inline-flex items-center gap-1.5"
          >
            <Mail className="w-3.5 h-3.5 text-[#2563EB]" />
            {cfg.coverLetterLabel}
          </Link>
          {cfg.directoryHref && (
            <Link
              href={cfg.directoryHref}
              className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 inline-flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#FCD34D]" />
              {cfg.directoryLabel}
              <ExternalLink className="w-3 h-3" />
            </Link>
          )}
        </div>
      </div>

      {/* Matching Live Jobs */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs sm:text-sm text-slate-600">
          <span>
            Showing <strong className="text-[#0F172A]">{matchingJobs.length}</strong> verified active opportunities in{' '}
            <strong>{cfg.shortTitle}</strong>
          </span>
          <Link href="/jobs" className="font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1">
            Browse All Tracks <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {matchingJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>

      {/* FAQs */}
      <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-9 shadow-xs space-y-4">
        <h2 className="text-lg font-black text-[#0F172A]">
          Frequently Asked Questions: {cfg.shortTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cfg.faqs.map((faq) => (
            <div key={faq.q} className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1">
              <h3 className="text-sm font-bold text-[#0F172A]">{faq.q}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
