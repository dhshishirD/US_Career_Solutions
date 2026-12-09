'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Building2, 
  Search, 
  MapPin, 
  ShieldCheck, 
  ExternalLink, 
  CheckCircle2, 
  Sparkles, 
  Filter, 
  Copy, 
  Check, 
  GraduationCap, 
  Microscope, 
  HeartPulse, 
  Zap, 
  X,
  FileText,
  Clock,
  ArrowRight
} from 'lucide-react';
import { CAP_EXEMPT_EMPLOYERS, CapExemptEmployer } from '@/lib/cap-exempt-data';
import OrgLogo from '@/components/OrgLogo';

export default function CapExemptDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedState, setSelectedState] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState<number>(12);
  const [copiedPitch, setCopiedPitch] = useState<boolean>(false);

  // Filter Logic
  const filtered = CAP_EXEMPT_EMPLOYERS.filter(emp => {
    // Search query matching
    if (searchQuery) {
      const q = searchQuery.toLowerCase().trim();
      const nameMatch = emp.name.toLowerCase().includes(q);
      const cityMatch = emp.city.toLowerCase().includes(q);
      const stateMatch = emp.state.toLowerCase().includes(q) || emp.stateCode.toLowerCase() === q;
      const fieldMatch = emp.topFields.some(f => f.toLowerCase().includes(q));
      if (!nameMatch && !cityMatch && !stateMatch && !fieldMatch) return false;
    }

    // State filter
    if (selectedState !== 'all' && emp.stateCode !== selectedState) {
      return false;
    }

    // Category filter
    if (selectedCategory !== 'all' && emp.category !== selectedCategory) {
      return false;
    }

    return true;
  });

  const concurrentPitchTemplate = `SUBJECT: Inquiry Regarding Research & Technical Roles | F-1 OPT / Cap-Exempt H-1B Candidate

Dear [Hiring Manager / Department Director],

I am writing to express my strong interest in technical and research opportunities within [Department / Laboratory Name] at [Institution Name].

I hold a [Degree Level: Master's / PhD] in [Field of Study] with core technical expertise in [Key Skills / Technologies]. My work directly aligns with your team's recent projects in [Specific Area of Research / Operational Function].

As an international candidate currently on F-1 STEM OPT, I am seeking an opportunity with a recognized Cap-Exempt institution under INA § 214(g)(5). Because [Institution Name] is an accredited Higher Education / Non-Profit Research organization, H-1B petitions can be filed year-round with zero annual lottery constraints (and qualify for 15-day Premium Processing), enabling an immediate and seamless onboarding transition.

I have attached my ATS-optimized CV for your review. Would you be available for a brief 10-minute conversation this week to discuss potential alignment?

Thank you for your time and consideration.

Sincerely,
[Your Name]
[Your Phone Number] | [LinkedIn Profile URL]`;

  const handleCopyPitch = () => {
    navigator.clipboard.writeText(concurrentPitchTemplate);
    setCopiedPitch(true);
    setTimeout(() => setCopiedPitch(false), 2500);
  };

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Higher Education':
        return <GraduationCap className="w-4 h-4 text-blue-600" />;
      case 'Non-Profit Research':
        return <Microscope className="w-4 h-4 text-purple-600" />;
      case 'Teaching Hospital / Medical Network':
        return <HeartPulse className="w-4 h-4 text-emerald-600" />;
      case 'National Laboratory (FFRDC)':
        return <Zap className="w-4 h-4 text-amber-600" />;
      default:
        return <Building2 className="w-4 h-4 text-slate-600" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      
      {/* Branded Executive Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-[#0f172a] to-blue-950 text-white rounded-3xl p-6 sm:p-10 mb-8 shadow-sm border border-slate-800">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-amber-400/15 border border-amber-300/30 text-amber-200 px-3.5 py-1 rounded-full text-xs font-semibold mb-4">
            <ShieldCheck className="w-4 h-4 text-amber-300" />
            USCIS INA § 214(g)(5) Statutory Database
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            {CAP_EXEMPT_EMPLOYERS.length} Cap-Exempt H-1B Employers &amp; University Directory
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
            Bypass the annual 85,000 H-1B lottery cap. Explore accredited U.S. universities, non-profit research institutes, and teaching hospital networks that can file <strong className="text-white">H-1B petitions year-round, with no lottery registration</strong>. This is a curated starting list—always confirm sponsorship eligibility with the employer&apos;s international office.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-semibold">
            <Link
              href="/tools/visa-checker"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-slate-950 hover:bg-slate-100 transition-colors"
            >
              Check Cap-Subject H-1B Sponsors &rarr;
            </Link>
            <Link
              href="/tools/scam-checker"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              Verify Offer Letter Legitimacy
            </Link>
          </div>
        </div>
      </div>

      {/* Statutory Explanation Card */}
      <div className="mb-8 p-6 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm">
          <div className="space-y-1.5">
            <div className="text-slate-900 font-bold flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-[#1D4ED8]" /> Zero Lottery Risk
            </div>
            <p className="text-slate-600 text-xs leading-relaxed">
              Cap-exempt petitions can be filed on any business day of the year. There is no March lottery registration or randomized computer selection.
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="text-slate-900 font-bold flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#1D4ED8]" /> 15-Business-Day Premium Processing
            </div>
            <p className="text-slate-600 text-xs leading-relaxed">
              Employers can pay for premium processing (Form I-907), which commits USCIS to act on most H-1B petitions within 15 business days. This can help onboard candidates whose F-1 OPT is about to expire.
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="text-slate-900 font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" /> Concurrent H-1B Work Rights
            </div>
            <p className="text-slate-600 text-xs leading-relaxed">
              Under 8 CFR § 214.2(h)(2)(i)(G), holding a cap-exempt H-1B allows you to work part-time for a private cap-subject company simultaneously.
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8 space-y-4">
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-600 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by university name, medical center, city (e.g., Stanford, Mayo Clinic, Boston, AI)..."
            className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-inner"
          />
        </div>

        {/* Filters Row: State Pills + Sector Selector */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
          
          {/* Quick State Pills */}
          <div className="flex items-center flex-wrap gap-1.5 text-xs">
            <span className="text-slate-600 font-bold uppercase tracking-wider text-[10px] shrink-0 mr-1">States:</span>
            {[
              { label: 'All States', code: 'all' },
              { label: 'California (CA)', code: 'CA' },
              { label: 'Massachusetts (MA)', code: 'MA' },
              { label: 'New York (NY)', code: 'NY' },
              { label: 'Texas (TX)', code: 'TX' },
              { label: 'Illinois (IL)', code: 'IL' },
              { label: 'Washington (WA)', code: 'WA' },
              { label: 'Maryland (MD)', code: 'MD' },
              { label: 'North Carolina (NC)', code: 'NC' },
            ].map(st => (
              <button
                key={st.code}
                type="button"
                onClick={() => setSelectedState(st.code)}
                className={`shrink-0 px-3 py-1.5 rounded-lg border font-semibold transition-all ${
                  selectedState === st.code
                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400 hover:text-blue-600'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          {/* Sector Selector */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-slate-600 font-bold uppercase tracking-wider text-[10px]">Sector:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="text-xs font-semibold bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Organization Sectors</option>
              <option value="Higher Education">Higher Education</option>
              <option value="Non-Profit Research">Non-Profit Research</option>
              <option value="Teaching Hospital / Medical Network">Teaching Hospitals</option>
              <option value="National Laboratory (FFRDC)">National Laboratories</option>
            </select>
          </div>

        </div>

      </div>

      {/* Directory Results Counter */}
      <div className="flex items-center justify-between text-xs text-slate-600 mb-4 px-1">
        <span>Showing <strong>{filtered.length}</strong> curated Cap-Exempt institutions</span>
        <span>Statutory Authority: <strong>8 CFR § 214.2(h)(8)</strong></span>
      </div>

      {/* Employer Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.slice(0, visibleCount).map(emp => (
          <div
            key={emp.id}
            className="usc-card-hover bg-white rounded-2xl border border-slate-200 border-t-2 border-t-[#2563EB] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="p-5 sm:p-6 space-y-4">
              {/* Top Org Header + Petition Volume */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <OrgLogo name={emp.name} url={emp.careersUrl} />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#0F172A] truncate">
                      {emp.category === 'Teaching Hospital / Medical Network' ? 'Medical Network' : emp.category}
                    </div>
                    <div className="text-[11px] text-slate-600 truncate">
                      {emp.city}, {emp.state}
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-[#0284C7] whitespace-nowrap shrink-0">
                  ✓ {emp.annualH1BVolume}
                </span>
              </div>

              {/* Title & Notes */}
              <div>
                <h3 className="text-base font-bold text-[#0F172A] leading-snug tracking-tight">
                  {emp.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 mt-1.5">
                  {emp.notes}
                </p>
              </div>

              {/* Option B 3-Box Spec Grid */}
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="bg-slate-50 rounded-xl px-3 py-2">
                  <div className="text-slate-600 font-medium">Lottery Status</div>
                  <div className="font-bold text-[#0F172A] mt-0.5 truncate">Year-Round (Exempt)</div>
                </div>
                <div className="bg-slate-50 rounded-xl px-3 py-2">
                  <div className="text-slate-600 font-medium">Focus</div>
                  <div className="font-semibold text-[#0F172A] mt-0.5 truncate">
                    {emp.topFields.slice(0, 2).join(', ')}
                  </div>
                </div>
              </div>
            </div>

            {/* Quiet Option B Action Footer */}
            <div className="bg-slate-50/90 border-t border-slate-200/80 px-5 sm:px-6 py-3 flex items-center justify-between gap-3 text-xs">
              <span className="text-[11px] font-mono text-slate-600 truncate">
                {emp.statutoryBasis}
              </span>
              <a
                href={emp.careersUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 rounded-lg bg-[#0F172A] hover:bg-[#1E3A8A] text-white font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Official Careers</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {filtered.length > visibleCount && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 12)}
            className="px-6 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#0284C7] text-[#0F172A] hover:text-[#2563EB] text-xs font-bold shadow-2xs transition-all"
          >
            See 12 More Institutions ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
          <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-700">No matching institutions found</h3>
          <p className="text-xs text-slate-600 mt-1">Try resetting your state or search query filters.</p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedState('all'); setSelectedCategory('all'); }}
            className="mt-4 text-xs font-bold text-blue-600 hover:text-blue-800"
          >
            Clear All Filters
          </button>
        </div>
      )}

      {/* How this list works + sources */}
      <div className="mt-12 max-w-3xl mx-auto bg-slate-50 border border-slate-200 rounded-2xl p-5 text-xs sm:text-sm text-slate-600 leading-relaxed space-y-3">
        <h2 className="text-base font-bold text-slate-900">Who counts as cap-exempt, and how to use this list</h2>
        <p>
          Under INA § 214(g)(5), H-1B petitions are exempt from the annual cap for people employed at institutions of higher education, nonprofits related to or affiliated with them, nonprofit research organizations and governmental research organizations. Hospitals and national laboratories on this list qualify only when they meet one of those tests, for example through a formal affiliation with a university. Always confirm with the employer&apos;s international office or immigration counsel.
        </p>
        <p>
          Being on this list does not mean an employer has an open job or will sponsor you. Use the careers link on each card, then ask the hiring team about H-1B sponsorship before you apply.
        </p>
        <ul className="list-disc pl-5 space-y-1 text-slate-700">
          <li>Statutory categories: <a href="https://nafsa.org/professional-resources/browse-by-interest/uscis-memo-h-1b-cap-exemption-under-ac21" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-medium underline">NAFSA summary of the USCIS cap-exemption guidance (AC21)</a></li>
          <li>Premium processing times: <a href="https://www.uscis.gov/forms/how-do-i-request-premium-processing" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-medium underline">USCIS: How do I request premium processing?</a></li>
          <li>Regulation: <a href="https://www.law.cornell.edu/cfr/text/8/214.2" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-medium underline">8 CFR 214.2(h)(8)(ii)(F)</a></li>
        </ul>
        <p className="text-slate-600">
          General information, not legal advice. Employer details can change; check each employer&apos;s own site, or test any suspicious offer in our{' '}
          <Link href="/tools/scam-checker" className="text-blue-700 font-semibold underline">Job Offer Scam Checker</Link>.
        </p>
      </div>

      {/* Outreach Pitch Copy Tool */}
      <div className="mt-12 bg-slate-50 border border-slate-200 text-slate-900 rounded-2xl p-8 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">
              Candidate Toolkit
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Cap-Exempt H-1B Cold Email Pitch Template for F-1 STEM OPT Holders
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Use this pre-formatted pitch to reach out directly to university lab directors, principal investigators (PIs), and hospital hiring managers.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyPitch}
            className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0284C7] hover:from-[#1D4ED8] hover:to-[#0369A1] text-white shrink-0 transition-all"
          >
            {copiedPitch ? (
              <>
                <Check className="w-4 h-4 text-[#FCD34D]" />
                Copied to Clipboard!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Cold Pitch Template
              </>
            )}
          </button>
        </div>

        <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-semibold">
          <Link
            href="/resume-templates/j1-trainee-cap-exempt-research-cv"
            className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-[#0284C7] text-[#0F172A]"
          >
            Cap-Exempt H-1B &amp; J-1 CV (.docx) →
          </Link>
          <Link
            href="/cover-letters/f1-opt-cap-exempt-h1b-cover-letter"
            className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-[#0284C7] text-[#0F172A]"
          >
            Cap-Exempt H-1B Cover Letter (.docx) →
          </Link>
        </div>
      </div>

      {/* SEO FAQ Section */}
      <section className="mt-8 bg-white rounded-3xl border border-slate-200 p-7 sm:p-9 shadow-xs space-y-5">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'Who qualifies as an H-1B cap-exempt employer?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Accredited US colleges and universities, nonprofit entities affiliated with universities, teaching hospitals, and nonprofit or governmental research organizations can sponsor cap-exempt H-1B jobs year-round without entering the March H-1B lottery.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Can I transfer from a cap-exempt H-1B to a private tech company later?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'To move to a cap-subject private company, you generally need to be counted in the H-1B lottery—or work concurrently for a cap-exempt employer while holding a concurrent cap-subject H-1B.',
                  },
                },
              ],
            }),
          }}
        />
        <h2 className="text-lg sm:text-xl font-black text-[#0F172A]">
          Frequently Asked Questions: H-1B Cap-Exempt Employers &amp; Jobs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1">
            <h3 className="text-sm font-bold text-[#0F172A]">Who qualifies as an H-1B cap-exempt employer?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Accredited US universities, affiliated teaching hospitals, and nonprofit research labs can sponsor cap-exempt H-1B jobs 365 days a year with zero lottery wait.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1">
            <h3 className="text-sm font-bold text-[#0F172A]">How do I verify an employer’s past H-1B filings?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Check approval rates and annual filing volume in our{' '}
              <Link href="/tools/visa-checker" className="text-[#2563EB] font-semibold hover:underline">
                H-1B Sponsor Checker
              </Link>{' '}
              before applying.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
