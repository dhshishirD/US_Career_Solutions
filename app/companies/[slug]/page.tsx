import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  Building2,
  MapPin,
  ExternalLink,
  ShieldCheck,
  Globe2,
  ArrowRight,
  ChevronRight,
  Briefcase,
} from 'lucide-react';
import { TARGET_COMPANIES_SEED, SECTOR_LABELS } from '@/lib/target-companies-seed';
import { getIngestSupabase } from '@/lib/supabase-admin';
import LiveCounterBadge from '@/components/LiveCounterBadge';
import ShareBar from '@/components/ShareBar';

export const revalidate = 1800;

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

  const title = `${company.name} Jobs, Visa Sponsorship & ATS Resume Guide (2026)`;
  const description = `Verified open roles, official ${company.ats_type.toUpperCase()} career portal, H-1B / Cap-Exempt status, and ATS resume checklist for ${company.name} (${company.hq_location}).`;
  const url = `https://www.uscareersolutions.online/companies/${company.slug}`;

  return {
    title,
    description,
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

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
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
            Verified Open Roles at {company.name}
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
            <Link
              href="/services"
              className="px-4 py-2 rounded-xl bg-blue-700 text-white text-xs font-bold hover:bg-blue-800"
            >
              Hire CV Expert
            </Link>
          </div>
        </div>
      </div>

      <ShareBar
        title={`${company.name} Jobs, Visa Sponsorship & ATS Resume Guide (2026)`}
        url={pageUrl}
        subtitle={`Share ${company.name} career intelligence`}
      />
    </div>
  );
}
