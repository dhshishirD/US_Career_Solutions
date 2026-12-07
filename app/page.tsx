import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Briefcase,
  GraduationCap,
  Calculator,
  ArrowRight,
  Clock,
} from 'lucide-react';
import AdSlot from '@/components/AdSlot';
import HomeHeroSearch from '@/components/HomeHeroSearch';
import HomeJobsFeed from '@/components/HomeJobsFeed';
import { INITIAL_JOBS } from '@/lib/jobs-data';
import { MASTER_GUIDES } from '@/lib/guides-data';

export const metadata: Metadata = {
  title: 'US Career Solutions — Verified US Visa Jobs, Remote Roles & Scholarships',
  description:
    'Find verified US visa-sponsored jobs, W-8BEN remote USD contracts, funded graduate assistantships, and free ATS resume & prevailing wage tools.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online',
  },
};

const QUICK_TOOLS = [
  {
    title: 'ATS Resume Scanner',
    description: 'Score your resume against US job descriptions and spot missing keywords.',
    href: '/tools/ats-scanner',
  },
  {
    title: 'Salary & Tax Calculator',
    description: 'Estimate federal, state, and take-home pay across all 50 US states.',
    href: '/tools/salary-tax-calculator',
  },
  {
    title: 'LCA Prevailing Wage Search',
    description: 'Look up certified H-1B Level 1–4 salary benchmarks by role and city.',
    href: '/tools/lca-salary-search',
  },
  {
    title: 'Visa Sponsor Checker',
    description: 'Verify employer H-1B and Green Card sponsorship history before applying.',
    href: '/tools/visa-checker',
  },
];

export default function HomePage() {
  // Pass only minimal, pre-sliced data to client islands to keep the browser bundle small.
  const initialJobsSlice = INITIAL_JOBS.slice(0, 12);
  const featuredGuides = MASTER_GUIDES.slice(0, 3).map((g) => ({
    slug: g.slug,
    title: g.title,
    category: g.category,
    readTime: g.readTime,
    excerpt: g.excerpt,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16 sm:space-y-20">
      {/* 1. Hero & Instant Search */}
      <section className="text-center max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.12]">
          Verified US Visa Jobs, Remote USD Roles &amp; Funded Scholarships
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Direct employer directories, university funding databases, and practical tools built for international professionals and students.
        </p>

        <HomeHeroSearch />

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
          <Link
            href="/jobs"
            className="px-4 py-2 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 font-medium transition-colors"
          >
            Visa &amp; Remote Jobs
          </Link>
          <Link
            href="/scholarships"
            className="px-4 py-2 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 font-medium transition-colors"
          >
            US Scholarships &amp; GRA/GTA
          </Link>
          <Link
            href="/landing/us-remote-jobs-w8ben"
            className="px-4 py-2 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 font-medium transition-colors"
          >
            Remote W-8BEN Guide
          </Link>
          <Link
            href="/tools"
            className="px-4 py-2 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 font-medium transition-colors"
          >
            Free Career Tools
          </Link>
        </div>
      </section>

      {/* 2. Core Directories */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/jobs"
          className="group bg-white rounded-2xl border border-slate-200 p-6 hover:border-slate-300 hover:shadow-sm transition-all flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-900 flex items-center justify-center mb-4">
              <Briefcase className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              US Visa &amp; Remote Directories
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Browse H-1B cap-exempt universities, Schedule A nursing employers, H-2A/H-2B seasonal sponsors, and W-8BEN remote contracts.
            </p>
          </div>
          <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 group-hover:gap-2 transition-all">
            <span>Explore jobs</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </Link>

        <Link
          href="/scholarships"
          className="group bg-white rounded-2xl border border-slate-200 p-6 hover:border-slate-300 hover:shadow-sm transition-all flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-900 flex items-center justify-center mb-4">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Funded Scholarships &amp; Fee Waivers
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Find fully funded MS/PhD graduate assistantships (GRA/GTA) and US universities offering application fee waivers.
            </p>
          </div>
          <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 group-hover:gap-2 transition-all">
            <span>View scholarships</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </Link>

        <Link
          href="/tools"
          className="group bg-white rounded-2xl border border-slate-200 p-6 hover:border-slate-300 hover:shadow-sm transition-all flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-900 flex items-center justify-center mb-4">
              <Calculator className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Free Career &amp; Visa Tools
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Scan your resume for US ATS compatibility, compare 50-state take-home pay, and check USCIS processing timelines.
            </p>
          </div>
          <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 group-hover:gap-2 transition-all">
            <span>Open tools</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </Link>
      </section>

      <AdSlot />

      {/* 3. Featured Live Positions */}
      <HomeJobsFeed initialJobs={initialJobsSlice} totalCount={INITIAL_JOBS.length} />

      {/* 4. Essential Tools */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Practical Career Tools
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Free utilities to prepare your resume, check wages, and evaluate visa pathways.
            </p>
          </div>
          <Link
            href="/tools"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
          >
            <span>View all 14 tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK_TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="bg-white rounded-xl border border-slate-200 p-5 hover:border-slate-300 hover:shadow-sm transition-all flex flex-col justify-between"
            >
              <div>
                <h3 className="text-sm font-bold text-slate-900">{tool.title}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {tool.description}
                </p>
              </div>
              <div className="mt-4 text-xs font-semibold text-blue-600 inline-flex items-center gap-1">
                <span>Launch</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Featured Guides + 1-on-1 Support */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              In-Depth Guides
            </h2>
            <Link
              href="/guides"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
            >
              <span>All guides</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {featuredGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 group"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5 text-xs text-slate-500">
                    <span className="font-medium text-blue-600">{guide.category}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {guide.readTime}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {guide.title}
                  </h3>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 hidden sm:block" />
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 text-slate-900 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              1-on-1 Career Support
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Need help with your US resume or application?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Get a tailored US-format ATS CV, targeted job strategy, or scholarship SOP review starting from $10.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              href="/services"
              className="w-full py-2.5 px-4 rounded-lg bg-slate-900 text-white hover:bg-slate-800 text-sm font-semibold text-center transition-colors"
            >
              Explore 1-on-1 Services
            </Link>
            <a
              href="https://wa.me/8801981505761?text=Hi%20US%20Career%20Solutions%2C%20I%20need%20help%20with%20my%20US%20application"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-sm font-medium text-center transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
