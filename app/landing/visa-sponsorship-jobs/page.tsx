import React from 'react';
import Link from 'next/link';
import { ShieldCheck, CheckCircle2, ArrowRight, Building2, Sparkles, HelpCircle } from 'lucide-react';
import type { Metadata } from 'next';
import { INITIAL_JOBS } from '@/lib/jobs-data';
import JobCard from '@/components/JobCard';
import ShareBar from '@/components/ShareBar';
import { GUIDE_EDITORIAL_PACKS } from '@/lib/editorial-packs';
import { EditorialPreviewsSection, EditorialDownloadsAndCta } from '@/components/EditorialTemplateShowcase';
import { TARGET_COMPANIES_SEED } from '@/lib/target-companies-seed';

const VISA_PACK = GUIDE_EDITORIAL_PACKS['top-cap-exempt-h1b-sponsors-list-2026'];

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.uscareersolutions.online/landing/visa-sponsorship-jobs",
  },
  title: "Visa Sponsorship Jobs in the USA: H-1B & Cap-Exempt (2026)",
  description: "Browse US jobs with visa sponsorship: H-1B, cap-exempt university roles and Schedule A nursing. Each listing links to the employer's own page.",
  openGraph: {
    type: "website",
    url: "https://www.uscareersolutions.online/landing/visa-sponsorship-jobs",
    siteName: "US Career Solutions",
    title: "Visa Sponsorship Jobs in the USA: H-1B & Cap-Exempt (2026)",
    description: "Browse US jobs with visa sponsorship: H-1B, cap-exempt university roles and Schedule A nursing. Each listing links to the employer's own page.",
    images: [{ url: "https://www.uscareersolutions.online/images/guides/cap-exempt-h1b-ats-resume-templates-uscareersolutions.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Visa Sponsorship Jobs in the USA: H-1B & Cap-Exempt (2026)",
    description: "Browse US jobs with visa sponsorship: H-1B, cap-exempt university roles and Schedule A nursing.",
    images: ["https://www.uscareersolutions.online/images/guides/cap-exempt-h1b-ats-resume-templates-uscareersolutions.webp"],
  },
};

export default function VisaSponsorshipJobsLandingPage() {
  const visaJobs = INITIAL_JOBS.filter(j => 
    j.visaSponsorship === 'H-1B Sponsor' || 
    j.visaSponsorship === 'Cap-Exempt H-1B' || 
    j.visaSponsorship === 'Schedule A EB-3 Nurse' ||
    j.visaSponsorship === 'H-2A Agricultural Visa' ||
    j.visaSponsorship === 'H-2B Seasonal Visa' ||
    j.visaSponsorship === 'J-1 Summer Work / Hospitality' ||
    j.visaSponsorship === 'OPT/CPT Friendly'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.uscareersolutions.online" },
              { "@type": "ListItem", position: 2, name: "US Jobs", item: "https://www.uscareersolutions.online/jobs" },
              { "@type": "ListItem", position: 3, name: "Visa Sponsorship Jobs", item: "https://www.uscareersolutions.online/landing/visa-sponsorship-jobs" },
            ],
          }),
        }}
      />
      
      {/* Branded 1200x630 Collage */}
      <figure className="mb-10 border border-slate-200 overflow-hidden bg-slate-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={VISA_PACK.collageImage}
          alt={VISA_PACK.collageCaption}
          width={1200}
          height={630}
          className="w-full h-auto block"
        />
      </figure>

      {/* Branded Executive Navy Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-[#0f172a] to-blue-950 text-white rounded-3xl p-6 sm:p-10 mb-10 shadow-sm border border-slate-800">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-200 px-3.5 py-1 rounded-full text-xs font-semibold mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-300" />
            US Visa Sponsorship &amp; Cap-Exempt Jobs Hub (2026)
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            Jobs in the USA with Visa Sponsorship &amp; Cap-Exempt Filings
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
            Browse US roles across <strong className="text-white">Cap-Exempt H-1B</strong> universities, Schedule A nursing, seasonal H-2A/H-2B, and corporate H-1B sponsors—each linking directly to the employer&apos;s own application page.
          </p>
        </div>
      </div>

      {/* How to use this page */}
      <div className="max-w-3xl mx-auto mb-12 text-sm text-slate-600 leading-relaxed space-y-3">
        <p>
          Visa sponsorship is an employer&apos;s decision, not a guarantee. This page groups US openings by the visa route an employer has used or advertised, so you can decide where to apply first. Each card links to the employer&apos;s own posting. Always confirm the role, the visa language and the deadline there before you apply.
        </p>
        <p>
          Start with cap-exempt employers (universities, affiliated non-profits and non-profit research organizations) because they can file H-1B petitions at any time of year without waiting for the annual lottery.
        </p>
      </div>

      {/* 3 Major Visa Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2.5">
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
            ★ No Lottery Required
          </span>
          <h3 className="text-lg font-bold text-slate-900">Cap-Exempt H-1B</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Sponsored by universities, research laboratories, and non-profit hospital systems. Zero lottery limit, filed year-round.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2.5">
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200">
            ★ Tech & Corporate
          </span>
          <h3 className="text-lg font-bold text-slate-900">Standard H-1B Sponsor</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Leading tech enterprises and multinational corporations sponsoring skilled specialty occupations in software, finance, and engineering.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2.5">
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
            ★ Direct Green Card
          </span>
          <h3 className="text-lg font-bold text-slate-900">Schedule A EB-3 for Nurses</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Under current rules, Registered Nurses who have passed the NCLEX-RN can skip the PERM labor certification step. The Department of Labor has proposed eliminating Schedule A, so confirm the current status before you rely on this route.
          </p>
        </div>
      </div>

      {/* High-Intent LCA Prevailing Wage Search Banner */}
      <div className="mb-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full text-xs font-semibold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            Official Certified DOL Data
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
            Looking for Real Certified Salaries by Company &amp; Wage Level?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Use our live <strong>H-1B LCA Prevailing Wage Search Tool</strong> to search real DOL Form ETA-9035 certified filings across Google, Microsoft, Amazon, Meta, and cap-exempt universities.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Link
            href="/tools/lca-salary-search"
            className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
          >
            <span>Search LCA Salaries</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/guides/top-cap-exempt-h1b-sponsors-list-2026"
            className="inline-flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs sm:text-sm font-semibold px-4 py-3 rounded-lg transition-colors"
          >
            <span>Cap-Exempt Sponsor List</span>
          </Link>
        </div>
      </div>

      {/* Live Sponsoring Openings */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">Active Visa-Sponsoring Openings</h2>
          <p className="text-xs sm:text-sm text-slate-500">Every opening verified with employer sponsorship confidence metrics.</p>
        </div>
        <Link href="/jobs" className="text-xs sm:text-sm font-bold text-blue-600 hover:underline flex items-center gap-1">
          Filter All Jobs <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {visaJobs.map(job => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      {/* Sources */}
      <div className="mb-12 max-w-3xl mx-auto bg-slate-50 border border-slate-200 rounded-2xl p-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
        <h2 className="text-base font-bold text-slate-900 mb-2">Official sources behind this page</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            Cap-exempt H-1B employers: <a href="https://www.law.cornell.edu/cfr/text/8/214.2" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">8 CFR 214.2(h)(8)(ii)(F)</a>
          </li>
          <li>
            Schedule A (nurses and physical therapists): <a href="https://www.uscis.gov/policy-manual/volume-6-part-e-chapter-7" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">USCIS Policy Manual, Vol. 6, Part E, Ch. 7</a>
          </li>
          <li>
            Proposed elimination of Schedule A (not final at the time of writing): <a href="https://www.ahcancal.org/News-and-Communications/Blog/Pages/DOL-Proposes-Eliminating-Schedule-A-.aspx" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">AHCA/NCAL summary of the DOL proposal</a>
          </li>
        </ul>
        <p className="mt-3 text-slate-500">This page is general information, not legal advice. Immigration rules change; check the linked sources or an immigration attorney before you act.</p>
      </div>

      {/* Consultation Banner */}
      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-12 text-white shadow-xl text-center">
        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          Need 1-on-1 Guidance on US Visa Pathways & Interviews?
        </h2>
        <p className="text-slate-300 text-xs sm:text-base max-w-2xl mx-auto mt-3">
          Book a private 45-minute video call with our career team ($45 USD) or get your resume converted into the official 1-Page US ATS format ($29 USD).
        </p>
        <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
          <Link
            href="/services"
            className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-sm shadow-lg transition-all"
          >
            View Consultation Packages ($29 - $79 USD)
          </Link>
          <a
            href="https://wa.me/8801981505761?text=Hi%20Jobs%20in%20USA%2C%20I%20need%201-on-1%20guidance%20on%20US%20Visa%20Jobs"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm shadow transition-all"
          >
            Chat on WhatsApp (+880 1981-505761)
          </a>
        </div>
      </div>

      <EditorialPreviewsSection pack={VISA_PACK} />
      <EditorialDownloadsAndCta pack={VISA_PACK} />

      <section className="my-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-slate-900">
            Top Cap-Exempt Hospital &amp; University Hubs
          </h2>
          <Link href="/companies" className="text-xs font-bold text-blue-600 hover:underline">
            View All 200 Companies →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          {TARGET_COMPANIES_SEED.filter((c) => c.sector === 'cap_exempt_hospital_uni')
            .slice(0, 12)
            .map((c) => (
              <Link
                key={c.slug}
                href={`/companies/${c.slug}`}
                className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-400 font-semibold text-slate-800 hover:text-blue-700 truncate"
              >
                {c.name}
              </Link>
            ))}
        </div>
      </section>

      <ShareBar
        title="Visa Sponsorship Jobs in the USA: H-1B & Cap-Exempt (2026)"
        url="https://www.uscareersolutions.online/landing/visa-sponsorship-jobs"
        subtitle="Share this US visa sponsorship jobs hub"
        className="mt-8"
      />
    </div>
  );
}
