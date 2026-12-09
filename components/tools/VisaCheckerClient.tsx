'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Search, 
  Building2, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  HelpCircle,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  Globe2,
  Cpu,
  FileCheck,
  Briefcase
} from 'lucide-react';
import { CompanySponsorshipRecord } from '@/lib/types';
import { TOP_SPONSOR_COMPANIES, searchCompanies, lookupCompanySponsorship } from '@/lib/sponsorship-db';

export default function VisaCheckerPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'cap-exempt' | 'healthcare' | 'tech' | 'remote'>('all');
  const [selectedCompany, setSelectedCompany] = useState<CompanySponsorshipRecord | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const filteredCompanies = searchCompanies(searchTerm, activeTab);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setHasSearched(true);
    const found = lookupCompanySponsorship(searchTerm);
    setSelectedCompany(found);
  };

  const selectCompany = (company: CompanySponsorshipRecord) => {
    setSearchTerm(company.companyName);
    setSelectedCompany(company);
    setHasSearched(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      
      {/* Branded Executive Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-[#0f172a] to-blue-950 text-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-800">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 px-3 py-1 rounded-full text-xs font-semibold mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
            USCIS &amp; DOL LCA Sponsorship Intelligence (2026)
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            H-1B Visa Sponsorship Companies &amp; Sponsor Checker
          </h1>
          <p className="text-sm sm:text-base text-slate-200 mt-3 leading-relaxed">
            Verify which US companies sponsor H-1B work visas, compare Cap-Subject tech and healthcare employers against lottery-free Cap-Exempt institutions, and check DOL Labor Condition Application (LCA) filing history before you apply.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-semibold">
            <Link
              href="/jobs/cap-exempt-directory"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 text-slate-950 hover:bg-amber-300 transition-colors"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              Browse No-Lottery Cap-Exempt Employers &rarr;
            </Link>
            <Link
              href="/tools/scam-checker"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              Verify a Job Offer Letter
            </Link>
          </div>
        </div>
      </div>

      {/* Search Box */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs w-full mb-8">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-grow">
            <Search className="w-5 h-5 text-slate-600 absolute left-4 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                if (!e.target.value) {
                  setSelectedCompany(null);
                  setHasSearched(false);
                }
              }}
              placeholder="Search company or domain (e.g. Microsoft, Mayo Clinic, Amazon)..."
              className="w-full text-sm sm:text-base bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 text-sm font-bold bg-[#1D4ED8] hover:bg-[#1E40AF] text-white rounded-xl shadow-xs transition-all whitespace-nowrap"
          >
            Lookup Sponsor
          </button>
        </form>

        {/* Category Filter Tabs */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2 flex-wrap text-xs">
          <span className="font-semibold text-slate-600 mr-1">Filter Directory:</span>
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`px-3.5 py-1.5 rounded-lg font-semibold border transition-colors ${activeTab === 'all' ? 'bg-[#0F172A] border-[#0F172A] text-white' : 'bg-white border-slate-200 text-slate-700 hover:border-[#1D4ED8]'}`}
          >
            All Verified ({TOP_SPONSOR_COMPANIES.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('cap-exempt')}
            className={`px-3.5 py-1.5 rounded-lg font-semibold border transition-colors flex items-center gap-1.5 ${activeTab === 'cap-exempt' ? 'bg-[#0F172A] border-[#0F172A] text-white' : 'bg-white border-slate-200 text-slate-700 hover:border-[#1D4ED8]'}`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            Cap-Exempt (No Lottery)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('healthcare')}
            className={`px-3.5 py-1.5 rounded-lg font-semibold border transition-colors flex items-center gap-1.5 ${activeTab === 'healthcare' ? 'bg-[#0F172A] border-[#0F172A] text-white' : 'bg-white border-slate-200 text-slate-700 hover:border-[#1D4ED8]'}`}
          >
            <HeartPulse className="w-3.5 h-3.5" />
            Healthcare / Schedule A
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('tech')}
            className={`px-3.5 py-1.5 rounded-lg font-semibold border transition-colors flex items-center gap-1.5 ${activeTab === 'tech' ? 'bg-[#0F172A] border-[#0F172A] text-white' : 'bg-white border-slate-200 text-slate-700 hover:border-[#1D4ED8]'}`}
          >
            <Cpu className="w-3.5 h-3.5" />
            Big Tech &amp; Scaleups
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('remote')}
            className={`px-3.5 py-1.5 rounded-lg font-semibold border transition-colors flex items-center gap-1.5 ${activeTab === 'remote' ? 'bg-[#0F172A] border-[#0F172A] text-white' : 'bg-white border-slate-200 text-slate-700 hover:border-[#1D4ED8]'}`}
          >
            <Globe2 className="w-3.5 h-3.5" />
            Global Remote (W-8BEN)
          </button>
        </div>
      </div>

      {/* Direct Search Single Match Spotlight */}
      {hasSearched && (
        <div className="max-w-4xl mb-10">
          {selectedCompany ? (
            <div className="bg-white rounded-2xl border-2 border-emerald-500 p-6 sm:p-8 shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 font-black text-xl">
                    {selectedCompany.companyName.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-2xl font-black text-slate-900">{selectedCompany.companyName}</h2>
                      {selectedCompany.capExempt && (
                        <span className="bg-amber-100 text-amber-800 text-xs px-2.5 py-0.5 rounded-full font-bold">
                          Cap-Exempt (No Lottery)
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">{selectedCompany.domain}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`https://h1bdata.info/index.php?em=${encodeURIComponent(selectedCompany.companyName)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-xl transition-colors"
                  >
                    <FileCheck className="w-3.5 h-3.5 text-blue-600" />
                    View DOL LCA Filings
                    <ExternalLink className="w-3 h-3 ml-0.5 text-slate-600" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 my-6">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-xs text-slate-600 font-medium">Annual H-1B Petitions</span>
                  <p className="text-xl font-black text-slate-900 mt-1">{selectedCompany.totalH1BFiled}+</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-xs text-slate-600 font-medium">USCIS Approval Rate</span>
                  <p className="text-xl font-black text-emerald-600 mt-1">{selectedCompany.approvalRate}%</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 col-span-2 sm:col-span-1">
                  <span className="text-xs text-slate-600 font-medium">Sponsorship Policy</span>
                  <p className="text-sm font-bold text-slate-800 mt-1">
                    {selectedCompany.capExempt ? 'Lottery Exempt' : 'Direct Employer Sponsor'}
                  </p>
                </div>
              </div>

              <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 text-xs text-emerald-950 mb-4">
                <p className="font-bold text-emerald-900 mb-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  Official Radar Assessment:
                </p>
                {selectedCompany.notes}
              </div>

              <div>
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                  Top Sponsored Occupations:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCompany.topOccupations.map(occ => (
                    <span key={occ} className="bg-slate-100 text-slate-800 text-xs px-2.5 py-1 rounded-lg font-medium">
                      {occ}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 text-center">
              <AlertCircle className="w-10 h-10 text-amber-500 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-900">Custom Employer Search: &quot;{searchTerm}&quot;</h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mt-1 mb-4">
                This specific employer is not in our top pre-indexed verified database, but you can inspect their real-time Department of Labor disclosures immediately.
              </p>
              <a
                href={`https://h1bdata.info/index.php?em=${encodeURIComponent(searchTerm)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#0F172A] hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl shadow transition-colors"
              >
                Inspect Official US DOL LCA Filings for &quot;{searchTerm}&quot;
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      )}

      {/* Directory Grid */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-4">
          <h2 className="text-lg font-bold text-slate-900">
            US H-1B Visa Sponsorship Companies Directory ({filteredCompanies.length})
          </h2>
          <span className="text-xs text-slate-600">Click any card to inspect full immigration filing details</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCompanies.map((comp) => (
            <div
              key={comp.companyName}
              onClick={() => selectCompany(comp)}
              className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-blue-600 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {comp.companyName}
                    </h3>
                    <span className="text-xs text-slate-600">{comp.domain}</span>
                  </div>
                  {comp.capExempt ? (
                    <span className="bg-amber-100 text-amber-900 border border-amber-200 text-[10px] font-extrabold px-2 py-0.5 rounded-md whitespace-nowrap">
                      Cap-Exempt
                    </span>
                  ) : (
                    <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold px-2 py-0.5 rounded-md whitespace-nowrap">
                      {comp.approvalRate}% Approval
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-700 line-clamp-2 mb-3">
                  {comp.notes}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span>{comp.totalH1BFiled}+ annual filings</span>
                <span className="font-bold text-blue-700 group-hover:translate-x-1 transition-transform inline-flex items-center gap-0.5">
                  View Data &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Official Sources & Cap-Subject vs Cap-Exempt Guide */}
      <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-9 shadow-xs space-y-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'How do I check which US companies sponsor H-1B work visas?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Search any company name or domain in our H-1B Sponsor Checker above to inspect annual H-1B LCA filings, approval rates, and whether the employer is Cap-Subject or Cap-Exempt, then verify official records in the USCIS H-1B Employer Data Hub.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'What is the difference between cap-subject and Cap-Exempt H-1B employers?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Cap-subject companies (most private tech, finance, and consulting firms) must enter the annual March H-1B lottery (85,000 cap). Cap-Exempt H-1B employers (accredited universities, affiliated teaching hospitals, and nonprofit research labs under INA § 214(g)(5)) can sponsor H-1B visas year-round without a lottery.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Do H-1B sponsoring companies charge the candidate for visa sponsorship?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'No. Under US Department of Labor and USCIS regulations, the sponsoring employer must pay the mandatory I-129 filing fees, ACWIA training fee, and Fraud Prevention fee. Any job offer demanding upfront visa or processing fees from the applicant is a scam red flag.',
                  },
                },
              ],
            }),
          }}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <h2 className="text-xl font-black text-slate-900">
              How to Research H-1B Visa Sponsorship Companies (2026)
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Every US employer that sponsors an H-1B worker must first file a Labor Condition Application (LCA, Form ETA-9035) with the US Department of Labor. Checking historical LCA approvals helps you target companies with an active immigration legal team instead of wasting applications on non-sponsoring employers.
            </p>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Explore our{' '}
              <Link href="/jobs/cap-exempt-directory" className="text-blue-700 font-semibold hover:underline">
                H-1B Cap-Exempt Employers Directory
              </Link>
              ,{' '}
              <Link href="/jobs/nursing-schedule-a-directory" className="text-blue-700 font-semibold hover:underline">
                Nurse Sponsorship Jobs (EB-3 Schedule A)
              </Link>
              , or verify an existing offer in our{' '}
              <Link href="/tools/scam-checker" className="text-blue-700 font-semibold hover:underline">
                Job Offer Scam Checker
              </Link>
              .
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2.5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-emerald-700" />
              Official US Government Verification Sources
            </h3>
            <ul className="text-xs sm:text-sm text-slate-700 space-y-1.5 list-disc pl-5">
              <li>
                <a href="https://www.uscis.gov/tools/reports-and-studies/h-1b-employer-data-hub" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-medium underline">
                  USCIS H-1B Employer Data Hub (uscis.gov)
                </a>{' '}
                — Official initial &amp; continuing H-1B approval/denial counts.
              </li>
              <li>
                <a href="https://www.dol.gov/agencies/eta/foreign-labor/performance" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-medium underline">
                  US DOL OFLC Performance &amp; LCA Disclosure Data (dol.gov)
                </a>{' '}
                — Certified prevailing wages and SOC occupation codes.
              </li>
              <li>
                <a href="https://www.uscis.gov/working-in-the-united-states/temporary-workers/h-1b-specialty-occupations/h-1b-electronic-registration-process" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-medium underline">
                  USCIS H-1B Cap &amp; Electronic Registration Rules (uscis.gov)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-200">
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-1">
            <h3 className="text-sm font-bold text-slate-900">How do I check which US companies sponsor H-1B visas?</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Search the company above to view historical LCA volume and visa tracks, then confirm recent approvals in the USCIS H-1B Employer Data Hub.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-1">
            <h3 className="text-sm font-bold text-slate-900">Cap-Subject vs. Cap-Exempt: which is faster?</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Cap-Exempt universities and teaching hospitals can file year-round with no lottery, whereas Cap-Subject companies must enter the annual March registration.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-1">
            <h3 className="text-sm font-bold text-slate-900">Should an applicant ever pay for H-1B sponsorship?</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              No. Federal law requires the employer to pay mandatory I-129, ACWIA, and Fraud Prevention fees. Never pay an upfront &ldquo;visa processing fee.&rdquo;
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
