import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import OpenInquiryButton from '@/components/OpenInquiryButton';
import {
  Briefcase,
  GraduationCap,
  Calculator,
  ArrowRight,
  Clock,
  FileText,
  Mail,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import AdSlot from '@/components/AdSlot';
import HomeHeroSearch from '@/components/HomeHeroSearch';
import HomeJobsFeed from '@/components/HomeJobsFeed';
import { INITIAL_JOBS } from '@/lib/jobs-data';
import { MASTER_GUIDES } from '@/lib/guides-data';

export const metadata: Metadata = {
  title: 'US Career Solutions — Verified US Visa Jobs, Remote Roles, US Letter CVs & Scholarships',
  description:
    'Find verified US visa-sponsored jobs, W-8BEN remote USD contracts, funded graduate assistantships, 43 US Letter resume templates, 10 cover letters, and free ATS & prevailing wage tools.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online',
  },
};

const QUICK_TOOLS = [
  {
    title: 'ATS Resume Scanner',
    description: 'Score your resume against US job descriptions and spot missing keywords.',
    href: '/tools/ats-scanner',
    tag: 'Resume QA',
  },
  {
    title: 'Salary & Tax Calculator',
    description: 'Estimate federal, state, and take-home pay across all 50 US states.',
    href: '/tools/salary-tax-calculator',
    tag: 'Compensation',
  },
  {
    title: 'LCA Prevailing Wage Search',
    description: 'Look up certified H-1B Level 1–4 salary benchmarks by role and city.',
    href: '/tools/lca-salary-search',
    tag: 'H-1B Data',
  },
  {
    title: 'Visa Sponsor Checker',
    description: 'Verify employer H-1B and Green Card sponsorship history before applying.',
    href: '/tools/visa-checker',
    tag: 'Sponsors',
  },
];

const STUDIO_HIGHLIGHTS = [
  {
    badge: 'Tech & ATS',
    title: 'Software Engineer US ATS',
    meta: 'US Letter · .docx / .txt / .tex / PDF',
    href: '/resume-templates/software-engineer-ats',
  },
  {
    badge: 'Remote USD',
    title: 'W-8BEN Remote Contractor Letter',
    meta: 'US Letter · .docx / .txt / PDF',
    href: '/cover-letters/remote-usd-contractor-w8ben-cover-letter',
  },
  {
    badge: 'Healthcare',
    title: 'Registered Nurse (Schedule A)',
    meta: 'US Letter · .docx / .txt / PDF',
    href: '/resume-templates/registered-nurse-eb3-resume',
  },
  {
    badge: 'Academic & NIW',
    title: 'GRA/GTA & EB-2 NIW Petition CV',
    meta: 'US Letter 2-Page · .docx / .tex / PDF',
    href: '/resume-templates/eb2-niw-eb1a-petition-cv',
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
    <div className="bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50/70 via-white to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16 sm:space-y-20">
        {/* 1. Editorial Hero & Instant Search */}
        <section className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="usc-fade-up text-3xl sm:text-5xl lg:text-[52px] font-black text-[#0F172A] tracking-tight leading-[1.08]">
            Verified US Visa Jobs, Remote USD Roles &amp; Funded Scholarships
          </h1>

          <p className="usc-fade-up usc-delay-1 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Direct employer directories, university funding databases, US Letter ATS resume templates, and practical career tools built for international professionals, US grads, and students.
          </p>

          <div className="usc-fade-up usc-delay-2">
            <HomeHeroSearch />
          </div>

          <div className="usc-fade-up usc-delay-3 pt-1 flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm">
            <Link
              href="/jobs"
              className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 text-slate-700 hover:text-slate-900 font-medium shadow-2xs transition-all"
            >
              Visa &amp; Remote Jobs
            </Link>
            <Link
              href="/resume-templates"
              className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 text-slate-700 hover:text-slate-900 font-medium shadow-2xs transition-all"
            >
              43 US Letter CV Templates
            </Link>
            <Link
              href="/cover-letters"
              className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 text-slate-700 hover:text-slate-900 font-medium shadow-2xs transition-all"
            >
              10 Cover Letters
            </Link>
            <Link
              href="/scholarships"
              className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 text-slate-700 hover:text-slate-900 font-medium shadow-2xs transition-all"
            >
              US Scholarships &amp; GRA/GTA
            </Link>
            <Link
              href="/tools"
              className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 text-slate-700 hover:text-slate-900 font-medium shadow-2xs transition-all"
            >
              Free Career Tools
            </Link>
          </div>
        </section>

        {/* 1b. Platform Scope Strip */}
        <section className="usc-fade-up usc-delay-3 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { value: '43', label: 'US Letter CV Templates', sub: '.docx · .txt · .tex · PDF' },
            { value: '10', label: 'Cover & App Letters', sub: 'Jobs, GRA, OPT & EB-2 NIW' },
            { value: '14', label: 'Free Career Tools', sub: 'ATS, LCA, Tax & Evaluators' },
            { value: '50', label: 'US State Benchmarks', sub: 'Prevailing wage & tax data' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="usc-card-hover bg-white/90 rounded-2xl border border-slate-200/90 hover:border-[#0284C7]/40 hover:shadow-sm px-5 py-4 shadow-2xs"
            >
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">{stat.label}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </section>

        {/* 2. Core Directories */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/jobs"
            className="group bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 hover:border-blue-300 hover:-translate-y-0.5 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center mb-4">
                <Briefcase className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                US Visa &amp; Remote Directories
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Browse H-1B cap-exempt universities, Schedule A nursing employers, H-2A/H-2B seasonal sponsors, and W-8BEN remote contracts.
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 group-hover:gap-2 transition-all">
              <span>Explore jobs</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>

          <Link
            href="/scholarships"
            className="group bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 hover:border-indigo-300 hover:-translate-y-0.5 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 flex items-center justify-center mb-4">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                Funded Scholarships &amp; Fee Waivers
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Find fully funded MS/PhD graduate assistantships (GRA/GTA) and US universities offering application fee waivers.
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 group-hover:gap-2 transition-all">
              <span>View scholarships</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>

          <Link
            href="/tools"
            className="group bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 hover:border-emerald-300 hover:-translate-y-0.5 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                <Calculator className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                Free Career &amp; Visa Tools
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Scan your resume for US ATS compatibility, compare 50-state take-home pay, and check USCIS processing timelines.
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 group-hover:gap-2 transition-all">
              <span>Open tools</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        </section>

        {/* 2b. US CV & Cover Letter Studio Showcase */}
        <section className="bg-gradient-to-br from-[#0A1128] via-[#0F172A] to-[#1E3A8A] rounded-3xl p-7 sm:p-10 text-white shadow-xl overflow-hidden border border-[#1E293B]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#FCD34D] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                US Letter Document Studio
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                43 US Letter Resume Templates &amp; 10 Cover Letters — Ready to Download
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Every template is formatted in crisp US Letter (8.5&quot; × 11&quot;) proportions and downloadable in editable Word (<code className="text-xs bg-white/10 px-1.5 py-0.5 rounded font-mono">.docx</code>), plain-text ATS (<code className="text-xs bg-white/10 px-1.5 py-0.5 rounded font-mono">.txt</code>), Overleaf LaTeX (<code className="text-xs bg-white/10 px-1.5 py-0.5 rounded font-mono">.tex</code>), and Print-to-PDF.
              </p>

              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200 pt-1">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>Includes H-2A/H-2B trades, AI Annotation, Schedule A RN, GRA &amp; EB-2 NIW</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>Paired with matching Cover Letters, SOPs &amp; Fee Waiver Requests</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/resume-templates"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0284C7] hover:from-[#1D4ED8] hover:to-[#0369A1] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-sm transition-all"
                >
                  <FileText className="w-4 h-4" />
                  Browse 43 US Letter CVs
                </Link>
                <Link
                  href="/cover-letters"
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#FCD34D]" />
                  Browse 10 Cover Letters
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {STUDIO_HIGHLIGHTS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#38BDF8]/50 p-4 transition-all space-y-2"
                >
                  <span className="inline-block px-2 py-0.5 rounded-full bg-[#0284C7]/25 text-[#38BDF8] text-[10px] font-bold">
                    {item.badge}
                  </span>
                  <div className="text-sm font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                    {item.title}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>{item.meta}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#FCD34D] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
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
                className="group bg-white rounded-2xl border border-slate-200 p-5 hover:border-blue-300 hover:-translate-y-0.5 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider mb-2.5">
                    {tool.tag}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {tool.description}
                  </p>
                </div>
                <div className="mt-4 text-xs font-semibold text-blue-600 inline-flex items-center gap-1 group-hover:gap-1.5 transition-all">
                  <span>Launch</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. Featured Guides + 1-on-1 Support */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-2xs">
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
                      <span className="font-semibold text-blue-600">{guide.category}</span>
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

          <div className="bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#0284C7] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-lg">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FCD34D]">
                Direct WhatsApp Support
              </span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                Have a question about US jobs, visas, or your resume?
              </h2>
              <p className="text-sm text-blue-100 leading-relaxed">
                Send your question and WhatsApp number right here—our team will reply to you directly on WhatsApp.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <OpenInquiryButton
                topic="Hi, I have a question about US jobs / resume / visa pathways."
                label="Message Us (Get WhatsApp Reply)"
                className="w-full py-2.5 px-4 rounded-xl bg-white text-[#0F172A] hover:bg-slate-100 text-sm font-bold flex items-center justify-center gap-2 transition-colors"
              />
              <Link
                href="/tools/ats-scanner"
                className="w-full py-2.5 px-4 rounded-xl bg-white/10 border border-white/25 hover:bg-white/20 text-white text-sm font-medium text-center transition-colors"
              >
                Try Free ATS Resume Scanner
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
