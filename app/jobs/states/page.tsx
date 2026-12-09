import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { 
  MapPin, 
  Building2, 
  DollarSign, 
  ShieldCheck, 
  ArrowRight, 
  TrendingUp, 
  Percent, 
  Sparkles,
  Compass
} from 'lucide-react';
import { US_STATES_DATA } from '@/lib/states-data';

export const metadata: Metadata = {
  title: 'Top US States for Visa Sponsorship & Tech Jobs 2026 | US Career Solutions',
  description: 'Explore the top 10 US states ranked by H-1B visa approvals, median tech salaries, state income tax (0% tax states), and cost of living. California, Texas, New York, Washington & more.',
  alternates: {
    canonical: "https://www.uscareersolutions.online/jobs/states",
  },
  openGraph: {
    title: 'Top US States for Visa Sponsorship & Tech Jobs 2026',
    description: 'Compare H-1B visa approvals, state income tax rates, and tech salary benchmarks across top US states.',
    url: 'https://www.uscareersolutions.online/jobs/states',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Top US States for Visa Sponsorship & Tech Jobs 2026',
    description: 'Compare H-1B visa approvals, state income tax rates, and tech salary benchmarks.',
  },
};

export default function StatesDirectoryPage() {
  const statesList = Object.values(US_STATES_DATA);

  // Breadcrumb schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.uscareersolutions.online'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Jobs',
        item: 'https://www.uscareersolutions.online/jobs'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'US States Directory',
        item: 'https://www.uscareersolutions.online/jobs/states'
      }
    ]
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-sm text-slate-600 mb-6 font-medium">
          <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/jobs" className="hover:text-slate-900 transition-colors">Jobs</Link>
          <span>/</span>
          <span className="text-[#1D4ED8] font-semibold">US States Directory</span>
        </nav>

        {/* Branded Executive Navy Hero */}
        <div className="bg-gradient-to-br from-slate-900 via-[#0f172a] to-blue-950 text-white rounded-3xl p-6 sm:p-10 mb-10 shadow-sm border border-slate-800">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold mb-4">
              <Compass className="w-3.5 h-3.5 text-blue-300" />
              <span>US Geographic Career &amp; Visa Intelligence (2026)</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-3 leading-tight">
              Top US States Ranked by Visa Sponsorship &amp; Salaries
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Compare H-1B LCA filing volumes, state income tax rates (including 0% tax states like Texas &amp; Washington), median tech salaries, and cap-exempt research institutions across top US employment states.
            </p>
          </div>
        </div>

        {/* Quick Insights Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-blue-50 text-[#1D4ED8] border border-blue-100">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">#1 H-1B Hub</h3>
            </div>
            <p className="text-2xl font-bold text-slate-900 mb-1">California</p>
            <p className="text-sm text-slate-600">75,000+ approved petitions in Silicon Valley &amp; SF Bay Area.</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                <Percent className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">0% State Tax</h3>
            </div>
            <p className="text-2xl font-bold text-slate-900 mb-1">Texas &amp; Washington</p>
            <p className="text-sm text-slate-600">Keep $10,800+ more net take-home pay per year vs CA/NY.</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Biotech &amp; Cap-Exempt</h3>
            </div>
            <p className="text-2xl font-bold text-slate-900 mb-1">Massachusetts</p>
            <p className="text-sm text-slate-600">Kendall Square &amp; Harvard/MIT cap-exempt research labs.</p>
          </div>
        </div>

        {/* States Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statesList.map((state) => (
            <Link 
              key={state.slug} 
              href={`/jobs/states/${state.slug}`}
              className="group bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-6 transition-all shadow-sm hover:shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                      {state.code}
                    </span>
                    <h2 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mt-2">
                      {state.name}
                    </h2>
                  </div>
                  <span 
                    className="text-xs font-bold px-2.5 py-1 rounded-full border"
                    style={{ borderColor: `${state.badgeColor}40`, color: state.badgeColor, backgroundColor: `${state.badgeColor}15` }}
                  >
                    {state.stats.h1bApprovalRank}
                  </span>
                </div>

                <p className="text-sm text-slate-600 line-clamp-2 mb-6 leading-relaxed">
                  {state.tagline}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-6 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                  <div>
                    <span className="text-xs text-slate-600 block font-medium">Avg Tech Base</span>
                    <span className="text-sm font-bold text-slate-900">{state.stats.avgTechSalary}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-600 block font-medium">State Income Tax</span>
                    <span className="text-sm font-bold text-emerald-700">{state.stats.stateIncomeTax}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-600 block font-medium">Median Rent</span>
                    <span className="text-sm font-bold text-slate-900">{state.stats.medianRent}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-600 block font-medium">Top Hub</span>
                    <span className="text-sm font-bold text-blue-600 truncate block">{state.keyHubs[0]}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm font-semibold text-blue-600 group-hover:translate-x-0.5 transition-transform pt-3 border-t border-slate-100">
                <span>View {state.name} Jobs &amp; Tax Breakdown</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
