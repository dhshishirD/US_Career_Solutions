import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Building2, ExternalLink, ShieldCheck, Globe2, ArrowRight } from 'lucide-react';
import { TARGET_COMPANIES_SEED, SECTOR_LABELS, CompanySector } from '@/lib/target-companies-seed';
import ShareBar from '@/components/ShareBar';

export const metadata: Metadata = {
  title: 'Top 200 US Employers: Visa Sponsorship, Cap-Exempt & Remote Radar (2026)',
  description:
    'Browse 200 verified US employers across Big Tech, Cap-Exempt Hospitals & Universities, Finance, Biotech, and Remote W-8BEN SaaS with direct official career portals.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/companies',
  },
};

const SECTORS: CompanySector[] = [
  'big_tech_ai',
  'cap_exempt_hospital_uni',
  'finance_quant_consulting',
  'biotech_pharma_health',
  'remote_w8ben_saas',
];

export default function CompaniesDirectoryPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <div className="bg-slate-900 text-white rounded-3xl p-7 sm:p-10 border border-slate-800 space-y-4">
        <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-200 px-3 py-1 rounded-md text-xs font-semibold">
          <Building2 className="w-3.5 h-3.5" />
          Top 200 US Employer ATS Radar
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
          Top 200 US Companies Monitored Directly
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          We monitor official ATS career portals across Big Tech &amp; AI, Cap-Exempt Hospitals &amp; Research Universities, Finance &amp; Quant, Biotech &amp; Pharma, and Global Remote W-8BEN SaaS employers.
        </p>
      </div>

      <ShareBar
        title="Top 200 US Employers: Visa Sponsorship, Cap-Exempt & Remote Radar (2026)"
        url="https://www.uscareersolutions.online/companies"
        subtitle="Share this verified Top-200 US employer directory"
      />

      {SECTORS.map((sector) => {
        const list = TARGET_COMPANIES_SEED.filter((c) => c.sector === sector);
        return (
          <section key={sector} className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h2 className="text-xl font-black text-slate-900">{SECTOR_LABELS[sector]}</h2>
              <span className="text-xs font-bold text-slate-500">{list.length} Employers</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {list.map((company) => (
                <div
                  key={company.slug}
                  className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between gap-3 hover:border-blue-400 transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href={`/companies/${company.slug}`}
                        className="font-bold text-sm text-slate-900 hover:text-blue-600 truncate"
                      >
                        {company.name}
                      </Link>
                      <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">
                        {company.ats_type}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500">{company.hq_location}</div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {company.h1b_cap_exempt && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                          <ShieldCheck className="w-3 h-3" /> Cap-Exempt
                        </span>
                      )}
                      {company.remote_friendly && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                          <Globe2 className="w-3 h-3" /> Remote Friendly
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                    <Link
                      href={`/companies/${company.slug}`}
                      className="font-semibold text-blue-600 hover:underline inline-flex items-center gap-1"
                    >
                      Jobs &amp; Guide <ArrowRight className="w-3 h-3" />
                    </Link>
                    <a
                      href={company.career_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-500 hover:text-slate-900 inline-flex items-center gap-1"
                    >
                      Portal <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
