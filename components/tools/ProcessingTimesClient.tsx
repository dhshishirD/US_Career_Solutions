'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Clock, 
  Building2, 
  MapPin, 
  Zap, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  ChevronRight, 
  TrendingUp, 
  Calendar, 
  Sparkles, 
  Search, 
  DollarSign, 
  ExternalLink,
  ArrowRight,
  Info,
  HelpCircle,
  FileText
} from 'lucide-react';

interface ProcessingBenchmark {
  formId: string;
  formName: string;
  category: string;
  centers: {
    tsc: string; // Texas
    nsc: string; // Nebraska
    csc: string; // California
    vsc: string; // Vermont
    psc: string; // Potomac
  };
  premiumProcessing: {
    available: boolean;
    timeframe: string;
    fee: number;
    rule: string;
  };
  notes: string;
}

const BENCHMARKS: ProcessingBenchmark[] = [
  {
    formId: 'I-129',
    formName: 'Form I-129 (Petition for Nonimmigrant Worker)',
    category: 'H-1B Specialty Occupation (Cap & Cap-Exempt)',
    centers: {
      tsc: '2.0 - 3.5 Months',
      nsc: '2.5 - 4.0 Months',
      csc: '2.0 - 3.0 Months',
      vsc: '3.0 - 5.0 Months',
      psc: 'N/A'
    },
    premiumProcessing: {
      available: true,
      timeframe: '15 Business Days',
      fee: 2965,
      rule: '8 CFR § 106.4 — USCIS must take action (approval, request for evidence, notice of intent to deny or denial) within 15 business days of receiving the petition and Form I-907.'
    },
    notes: 'Standard processing varies by service center and changes often. Check the official USCIS tool for your receipt number.'
  },
  {
    formId: 'I-129-O1',
    formName: 'Form I-129 (O-1A / O-1B Extraordinary Ability)',
    category: 'O-1 Nonimmigrant Extraordinary Ability',
    centers: {
      tsc: '1.5 - 2.5 Months',
      nsc: '2.0 - 3.5 Months',
      csc: '1.5 - 3.0 Months',
      vsc: '2.5 - 4.5 Months',
      psc: 'N/A'
    },
    premiumProcessing: {
      available: true,
      timeframe: '15 Business Days',
      fee: 2965,
      rule: '8 CFR § 106.4 — the premium processing clock starts when USCIS receives the petition together with Form I-907 and the correct fee.'
    },
    notes: 'California and Texas service centers handle high-volume AI and tech venture O-1 petitions.'
  },
  {
    formId: 'I-140-EB2-NIW',
    formName: 'Form I-140 (Immigrant Petition for Alien Workers)',
    category: 'EB-2 National Interest Waiver (NIW)',
    centers: {
      tsc: '6.5 - 10.5 Months',
      nsc: '7.0 - 11.5 Months',
      csc: 'N/A',
      vsc: 'N/A',
      psc: 'N/A'
    },
    premiumProcessing: {
      available: true,
      timeframe: '45 Business Days',
      fee: 2965,
      rule: '8 CFR § 106.4 — 45 business days for EB-2 NIW and EB-1C multinational manager petitions.'
    },
    notes: 'Texas and Nebraska are the exclusive adjudication hubs for Form I-140 NIW self-petitions.'
  },
  {
    formId: 'I-140-EB1A',
    formName: 'Form I-140 (Immigrant Petition for Alien Workers)',
    category: 'EB-1A Extraordinary Ability & EB-1B Outstanding Researcher',
    centers: {
      tsc: '5.0 - 8.5 Months',
      nsc: '6.0 - 9.5 Months',
      csc: 'N/A',
      vsc: 'N/A',
      psc: 'N/A'
    },
    premiumProcessing: {
      available: true,
      timeframe: '15 Business Days',
      fee: 2965,
      rule: '8 CFR § 106.4 — 15 business day action window.'
    },
    notes: 'With premium processing, USCIS must act on the petition within 15 business days. An approval, a request for evidence or a denial all count as action, and a response to an RFE starts a new clock.'
  },
  {
    formId: 'I-140-PERM',
    formName: 'Form I-140 (Immigrant Petition for Alien Workers)',
    category: 'EB-2 / EB-3 Employer-Sponsored (with Approved PERM)',
    centers: {
      tsc: '4.0 - 7.0 Months',
      nsc: '4.5 - 8.0 Months',
      csc: 'N/A',
      vsc: 'N/A',
      psc: 'N/A'
    },
    premiumProcessing: {
      available: true,
      timeframe: '15 Business Days',
      fee: 2965,
      rule: 'Requires original certified Form ETA-9089 attached.'
    },
    notes: 'Direct hire filings with DOL certified prevailing wages proceed rapidly through Nebraska and Texas.'
  },
  {
    formId: 'I-765-OPT',
    formName: 'Form I-765 (Application for Employment Authorization)',
    category: 'F-1 Post-Completion OPT & STEM OPT 24-Month Extension',
    centers: {
      tsc: '2.5 - 4.5 Months',
      nsc: '3.0 - 5.0 Months',
      csc: '2.5 - 4.0 Months',
      vsc: '3.0 - 5.5 Months',
      psc: '2.5 - 4.0 Months'
    },
    premiumProcessing: {
      available: true,
      timeframe: '30 Business Days',
      fee: 1780,
      rule: '8 CFR § 106.4 — 30 business days for eligible Form I-765 F-1 OPT and STEM OPT requests.'
    },
    notes: 'STEM OPT applicants benefit from an automatic 180-day employment authorization extension while I-765 is pending.'
  },
  {
    formId: 'I-485-EB',
    formName: 'Form I-485 (Application to Register Permanent Residence)',
    category: 'Employment-Based Adjustment of Status (EB-1, EB-2, EB-3)',
    centers: {
      tsc: '8.5 - 14.0 Months',
      nsc: '9.0 - 15.5 Months',
      csc: 'N/A (Field Offices)',
      vsc: 'N/A (Field Offices)',
      psc: 'N/A (National Benefits Center)'
    },
    premiumProcessing: {
      available: false,
      timeframe: 'Not Available for Form I-485',
      fee: 0,
      rule: 'Form I-485 is not eligible for premium processing under 8 CFR § 106.4.'
    },
    notes: 'Processing depends heavily on Visa Bulletin final action priority date cutoff movements.'
  }
];

export default function ProcessingTimesPage() {
  const [selectedCenter, setSelectedCenter] = useState<'all' | 'tsc' | 'nsc' | 'csc' | 'vsc'>('tsc');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedForm, setSelectedForm] = useState<string>('all');

  const filteredBenchmarks = BENCHMARKS.filter((b) => {
    const matchesSearch = b.formName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.formId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesForm = selectedForm === 'all' || b.formId.startsWith(selectedForm);
    return matchesSearch && matchesForm;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-slate-600 mb-8 overflow-x-auto pb-2">
          <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/tools" className="hover:text-slate-900 transition-colors">Tools</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-blue-600 font-semibold">USCIS Service Center Processing Times Hub</span>
        </nav>

        {/* Branded Executive Navy Hero */}
        <div className="bg-gradient-to-br from-slate-900 via-[#0f172a] to-blue-950 text-white rounded-3xl p-6 sm:p-10 mb-8 shadow-sm border border-slate-800">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold uppercase tracking-wider mb-4">
              <Clock className="w-3.5 h-3.5 text-blue-300" />
              Processing Benchmarks &amp; Premium Processing Deadlines (2026)
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-3 leading-tight">
              USCIS Service Center Processing Times
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Planning ranges across the Texas (SRC), Nebraska (LIN), California (WAC), and Vermont (EAC) service centers—plus 15- and 45-business-day premium processing deadlines, fees, and automatic work-authorization extension rules.
            </p>
          </div>
        </div>

        {/* How to read these numbers */}
        <div className="mb-8 bg-white border border-slate-200 border-l-4 border-l-amber-600 rounded-2xl p-5 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2 shadow-xs">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <Info className="w-4 h-4 text-amber-700" />
            How to read these numbers
          </div>
          <p>
            The month ranges below are approximate planning estimates compiled by US Career Solutions. USCIS does not publish them in this format, and real times change often and differ by case. For the current time for your own case, use the official <a href="https://egov.uscis.gov/processing-times/" target="_blank" rel="noopener noreferrer" className="text-[#1D4ED8] font-semibold underline">USCIS Case Processing Times tool</a>. Premium processing deadlines and fees below follow USCIS rules; the fee changed on March 1, 2026. Last reviewed: December 2026.
          </p>
        </div>

        {/* Service Center Selector Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <button
            type="button"
            onClick={() => setSelectedCenter('tsc')}
            className={`p-5 rounded-2xl border text-left transition-all ${
              selectedCenter === 'tsc'
                ? 'bg-blue-50 border-2 border-[#1D4ED8] text-slate-900 shadow-xs'
                : 'bg-white border-slate-200 text-slate-700 hover:border-[#1D4ED8]'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-[#1D4ED8]">SRC / TSC</span>
              <MapPin className="w-4 h-4 text-[#1D4ED8]" />
            </div>
            <div className="font-bold text-sm text-slate-900">Texas Service Center</div>
            <p className="text-xs text-slate-600 mt-1">Dallas / Mesquite, TX</p>
          </button>

          <button
            type="button"
            onClick={() => setSelectedCenter('nsc')}
            className={`p-5 rounded-2xl border text-left transition-all ${
              selectedCenter === 'nsc'
                ? 'bg-blue-50 border-2 border-[#1D4ED8] text-slate-900 shadow-xs'
                : 'bg-white border-slate-200 text-slate-700 hover:border-[#1D4ED8]'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-emerald-700">LIN / NSC</span>
              <MapPin className="w-4 h-4 text-emerald-700" />
            </div>
            <div className="font-bold text-sm text-slate-900">Nebraska Service Center</div>
            <p className="text-xs text-slate-600 mt-1">Lincoln, NE</p>
          </button>

          <button
            type="button"
            onClick={() => setSelectedCenter('csc')}
            className={`p-5 rounded-2xl border text-left transition-all ${
              selectedCenter === 'csc'
                ? 'bg-blue-50 border-2 border-[#1D4ED8] text-slate-900 shadow-xs'
                : 'bg-white border-slate-200 text-slate-700 hover:border-[#1D4ED8]'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-[#1D4ED8]">WAC / CSC</span>
              <MapPin className="w-4 h-4 text-[#1D4ED8]" />
            </div>
            <div className="font-bold text-sm text-slate-900">California Service Center</div>
            <p className="text-xs text-slate-600 mt-1">Laguna Niguel, CA</p>
          </button>

          <button
            type="button"
            onClick={() => setSelectedCenter('vsc')}
            className={`p-5 rounded-2xl border text-left transition-all ${
              selectedCenter === 'vsc'
                ? 'bg-blue-50 border-2 border-[#1D4ED8] text-slate-900 shadow-xs'
                : 'bg-white border-slate-200 text-slate-700 hover:border-[#1D4ED8]'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-amber-700">EAC / VSC</span>
              <MapPin className="w-4 h-4 text-amber-700" />
            </div>
            <div className="font-bold text-sm text-slate-900">Vermont Service Center</div>
            <p className="text-[11px] text-slate-600 mt-1">St. Albans, VT</p>
          </button>
        </div>

        {/* Filter / Search Bar */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 mb-8 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search H-1B, NIW, OPT, I-140..."
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            {['all', 'I-129', 'I-140', 'I-765', 'I-485'].map((form) => (
              <button
                key={form}
                onClick={() => setSelectedForm(form)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedForm === form
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-800'
                }`}
              >
                {form === 'all' ? 'All Forms' : `Form ${form}`}
              </button>
            ))}
          </div>
        </div>

        {/* Processing Times Table / Cards */}
        <div className="space-y-6 mb-16">
          {filteredBenchmarks.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 hover:border-slate-200 rounded-3xl p-6 sm:p-8 transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-6">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 border border-blue-500/20">
                      {item.formId}
                    </span>
                    <span className="text-xs font-bold text-slate-600">
                      {item.formName}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-2">
                    {item.category}
                  </h2>
                  <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
                    {item.notes}
                  </p>
                </div>

                {/* Premium Processing Badge */}
                <div className="shrink-0 bg-slate-50 border border-slate-200 rounded-2xl p-4 min-w-[240px]">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-700 mb-1">
                    <Zap className="w-3.5 h-3.5" />
                    Form I-907 Premium Processing
                  </div>
                  {item.premiumProcessing.available ? (
                    <div>
                      <div className="text-sm font-black text-slate-900">
                        {item.premiumProcessing.timeframe}
                      </div>
                      <div className="text-[11px] text-slate-600 mt-1">
                        Fee: <strong>${item.premiumProcessing.fee.toLocaleString()}</strong>
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs text-slate-600">
                      Not eligible for Premium Processing
                    </div>
                  )}
                </div>
              </div>

              {/* Service Center Timeline Comparison Matrix */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-200">
                <div className={`p-4 rounded-2xl border ${selectedCenter === 'tsc' ? 'bg-blue-500/10 border-blue-500/40' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-[11px] font-mono text-slate-600 mb-1">Texas (TSC / SRC)</div>
                  <div className="text-sm font-bold text-slate-900">{item.centers.tsc}</div>
                </div>

                <div className={`p-4 rounded-2xl border ${selectedCenter === 'nsc' ? 'bg-emerald-500/10 border-emerald-500/40' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-[11px] font-mono text-slate-600 mb-1">Nebraska (NSC / LIN)</div>
                  <div className="text-sm font-bold text-slate-900">{item.centers.nsc}</div>
                </div>

                <div className={`p-4 rounded-2xl border ${selectedCenter === 'csc' ? 'bg-purple-500/10 border-purple-500/40' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-[11px] font-mono text-slate-600 mb-1">California (CSC / WAC)</div>
                  <div className="text-sm font-bold text-slate-900">{item.centers.csc}</div>
                </div>

                <div className={`p-4 rounded-2xl border ${selectedCenter === 'vsc' ? 'bg-amber-500/10 border-amber-500/40' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-[11px] font-mono text-slate-600 mb-1">Vermont (VSC / EAC)</div>
                  <div className="text-sm font-bold text-slate-900">{item.centers.vsc}</div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* E-E-A-T Statutory Inquiries & FAQ Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white border border-slate-200 rounded-3xl p-8 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-700" />
              When Can You File an "Outside Normal Processing Times" e-Request?
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              You can usually submit a case inquiry (e-Request) only when your case is <strong>outside normal processing time</strong>, meaning your receipt date is earlier than the case-inquiry date that the USCIS Case Processing Times tool shows for your form and office.
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              If your case is pending beyond standard benchmarks, you can also contact the <strong>USCIS Ombudsman’s Office (DHS Form 7001)</strong> for statutory administrative assistance after submitting an e-Request.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-8 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
              Automatic Employment Extension (8 CFR § 274a.12)
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Timely-filed renewal applications for certain nonimmigrant statuses receive automatic employment authorization while the petition is pending:
            </p>
            <ul className="text-xs text-slate-600 space-y-2 list-disc pl-5">
              <li><strong>H-1B Extension with Same Employer:</strong> Automatic 240 days of continuous work authorization (8 CFR § 274a.12(b)(20)).</li>
              <li><strong>STEM OPT 24-Month Extension:</strong> Automatic 180 days of continued employment authorization while Form I-765 is adjudicated (8 CFR § 214.2(f)(11)).</li>
            </ul>
          </div>
        </div>

        {/* Premium processing FAQ and sources */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 space-y-5 mb-16">
          <h2 className="text-lg font-bold text-slate-900">Premium processing: common questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600 leading-relaxed">
            <div className="space-y-1">
              <h3 className="font-bold text-slate-900">Calendar days or business days?</h3>
              <p>Business days. USCIS changed premium processing from 15 calendar days to 15 business days on April 1, 2024, and the 30- and 45-day periods are business days too.</p>
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-slate-900">What does premium processing cost in 2026?</h3>
              <p>For Form I-129 (H-1B, O-1, TN and most other classifications) and Form I-140, the fee rose from $2,805 to $2,965 for requests postmarked on or after March 1, 2026. The fee is in addition to the normal filing fees.</p>
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-slate-900">Does it guarantee approval?</h3>
              <p>No. USCIS must act within the deadline, but the action can be an approval, a request for evidence or a denial. If USCIS sends an RFE, the clock restarts after your response.</p>
            </div>
          </div>
          <ul className="text-xs text-slate-600 list-disc pl-5 space-y-1">
            <li><a href="https://uscis.gov/forms/how-do-i-request-premium-processing" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">USCIS: How do I request premium processing?</a></li>
            <li><a href="https://www.federalregister.gov/documents/2026/01/12/2026-00321/adjustment-to-premium-processing-fees" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Federal Register: Adjustment to premium processing fees (effective March 1, 2026)</a></li>
            <li><a href="https://egov.uscis.gov/processing-times/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">USCIS Case Processing Times tool</a></li>
          </ul>
          <p className="text-[11px] text-slate-600">General information, not legal advice. Fees and rules change; confirm on the USCIS site before you file.</p>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: [
                  {
                    '@type': 'Question',
                    name: 'What is the USCIS premium processing fee in 2026?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'For Form I-129 (H-1B, O-1, TN) and Form I-140 (EB-1A, EB-2 NIW, EB-3), the premium processing fee is $2,965 for requests postmarked on or after March 1, 2026.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Does USCIS premium processing guarantee visa approval?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'No. Premium processing guarantees an adjudicative action (approval, RFE, or denial) within the statutory business-day window, not guaranteed approval.',
                    },
                  },
                ],
              }),
            }}
          />
        </div>

      </div>
    </div>
  );
}
