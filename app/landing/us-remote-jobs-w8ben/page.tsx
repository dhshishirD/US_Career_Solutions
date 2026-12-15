import React from 'react';
import Link from 'next/link';
import { Globe2, DollarSign, CheckCircle2, ShieldCheck, ArrowRight, Sparkles, Building2 } from 'lucide-react';
import type { Metadata } from 'next';
import { INITIAL_JOBS } from '@/lib/jobs-data';
import JobCard from '@/components/JobCard';
import ShareBar from '@/components/ShareBar';
import { GUIDE_EDITORIAL_PACKS } from '@/lib/editorial-packs';
import { EditorialPreviewsSection, EditorialDownloadsAndCta } from '@/components/EditorialTemplateShowcase';
import { TARGET_COMPANIES_SEED } from '@/lib/target-companies-seed';

const REMOTE_PACK = GUIDE_EDITORIAL_PACKS['us-remote-jobs-w8ben'];

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.uscareersolutions.online/landing/us-remote-jobs-w8ben",
  },
  title: "US Remote Jobs for Foreigners (W-8BEN) — Earn in USD from Home (2026)",
  description: "Explore US remote contractor jobs open to international applicants. Work from your home country and earn in USD under IRS Form W-8BEN with no US work visa required.",
  keywords: [
    "us remote jobs for foreigners",
    "w8ben remote jobs usd",
    "work for us company from abroad",
    "international remote contractor jobs",
  ],
  openGraph: {
    type: "website",
    url: "https://www.uscareersolutions.online/landing/us-remote-jobs-w8ben",
    siteName: "US Career Solutions",
    title: "US Remote Jobs for Foreigners (W-8BEN) — Earn in USD from Home",
    description: "Explore US remote contractor roles open to international applicants under IRS Form W-8BEN.",
    images: [{ url: "https://www.uscareersolutions.online/images/landing/us-remote-w8ben-contractor-templates-uscareersolutions.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "US Remote Jobs for Foreigners (W-8BEN) — Earn in USD",
    description: "Work for US companies remotely from abroad under IRS Form W-8BEN.",
    images: ["https://www.uscareersolutions.online/images/landing/us-remote-w8ben-contractor-templates-uscareersolutions.webp"],
  },
};

const W8BEN_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.uscareersolutions.online" },
        { "@type": "ListItem", position: 2, name: "US Jobs", item: "https://www.uscareersolutions.online/jobs" },
        { "@type": "ListItem", position: 3, name: "US Remote Jobs (W-8BEN)", item: "https://www.uscareersolutions.online/landing/us-remote-jobs-w8ben" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do I need a US work visa for W-8BEN remote contractor jobs?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Non-US residents working 100% outside the United States for US companies generally sign IRS Form W-8BEN as independent contractors without needing an H-1B or US work authorization.",
          },
        },
        {
          "@type": "Question",
          name: "How do international contractors verify Form W-8BEN withholding rules?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Review IRS Form W-8BEN instructions on irs.gov and check your country's tax treaty status in our Form W-8BEN Validator before invoicing.",
          },
        },
      ],
    },
  ],
};

export default function USRemoteJobsLandingPage() {
  const remoteJobs = INITIAL_JOBS.filter(j => j.isRemote || j.visaSponsorship === 'US Remote (Contractor/W-8BEN)');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(W8BEN_SCHEMA) }}
      />
      
      {/* Branded 1200x630 Collage */}
      <figure className="mb-10 border border-slate-200 overflow-hidden bg-slate-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={REMOTE_PACK.collageImage}
          alt={REMOTE_PACK.collageCaption}
          width={1200}
          height={630}
          className="w-full h-auto block"
        />
      </figure>

      {/* Branded Executive Navy Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-[#0f172a] to-blue-950 text-white rounded-3xl p-6 sm:p-10 mb-10 shadow-sm border border-slate-800">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 px-3.5 py-1 rounded-full text-xs font-semibold mb-4">
            <Globe2 className="w-3.5 h-3.5 text-emerald-300" />
            International Remote Contractor Hub (IRS Form W-8BEN)
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            Work for US Companies &amp; Earn in USD from Your Home Country
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
            You do not need an H-1B visa or Green Card to work with US tech, customer support, and AI teams. Qualified international professionals contract under <strong className="text-white">IRS Form W-8BEN</strong> with direct USD payouts.
          </p>
        </div>
      </div>

      {/* Legal Explainer Box */}
      <div className="mb-12 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center gap-6">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <div className="flex-grow">
          <h3 className="text-lg font-bold text-slate-900">How Does Working for US Companies Remotely Work Legally?</h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
            Under US IRS tax rules, non-US citizens working outside the United States submit a simple 1-page form called <strong>W-8BEN</strong>. The US employer does not pay US payroll taxes or require visa sponsorship. You receive 100% of your gross USD earnings via direct ACH into your <a href="https://wise.prf.hn/click/camref:1011l5QMmm" target="_blank" rel="noopener noreferrer sponsored" className="text-blue-600 font-bold underline hover:text-blue-800">Wise Multi-Currency USD Account</a> without relying on slow local bank wires (Wise&apos;s own fees apply; this is an affiliate link, so we may earn a commission at no cost to you).
          </p>
        </div>
        <div className="shrink-0">
          <Link
            href="/learn"
            className="inline-flex items-center gap-1.5 text-xs font-bold px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white shadow transition-all whitespace-nowrap"
          >
            Read Visa & W-8BEN Guide <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Live Verified Remote Jobs */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">Featured Active Remote Openings</h2>
          <p className="text-xs sm:text-sm text-slate-500">Verified international contractor opportunities open right now.</p>
        </div>
        <Link href="/jobs" className="text-xs sm:text-sm font-bold text-blue-600 hover:underline flex items-center gap-1">
          View All Verified Jobs <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {remoteJobs.map(job => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      {/* Tailor Resume Callout */}
      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-800/60 border border-emerald-400/30 px-3 py-1 rounded-full">
            ★ Resume Optimization
          </span>
          <h3 className="text-2xl font-extrabold text-white">
            Applying to US Remote Roles? Make Sure Your CV Passes the ATS Scanner!
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            US recruiters receive thousands of global applications. Test your resume match score against the job description for free or get our 1-on-1 US Makeover for $29 USD.
          </p>
        </div>

        <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <Link
            href="/tools/ats-scanner"
            className="text-center px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs sm:text-sm shadow transition-all"
          >
            Test Resume Match Score (Free)
          </Link>
          <Link
            href="/services"
            className="text-center px-6 py-3.5 rounded-xl bg-white text-slate-900 font-bold text-xs sm:text-sm shadow transition-all hover:bg-slate-100"
          >
            1-on-1 Makeover ($29 USD)
          </Link>
        </div>
      </div>

      <EditorialPreviewsSection pack={REMOTE_PACK} />
      <EditorialDownloadsAndCta pack={REMOTE_PACK} />

      <section className="my-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-slate-900">
            Top Remote W-8BEN &amp; SaaS Employer Hubs
          </h2>
          <Link href="/companies" className="text-xs font-bold text-blue-600 hover:underline">
            View All 200 Companies →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          {TARGET_COMPANIES_SEED.filter((c) => c.sector === 'remote_w8ben_saas')
            .slice(0, 12)
            .map((c) => (
              <Link
                key={c.slug}
                href={`/companies/${c.slug}`}
                className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 hover:border-emerald-500 font-semibold text-slate-800 hover:text-emerald-700 truncate"
              >
                {c.name}
              </Link>
            ))}
        </div>
      </section>

      <ShareBar
        title="US Remote Jobs for Foreigners (W-8BEN) — Earn in USD from Home (2026)"
        url="https://www.uscareersolutions.online/landing/us-remote-jobs-w8ben"
        subtitle="Share this W-8BEN remote USD jobs hub"
        className="mt-8"
      />
    </div>
  );
}
