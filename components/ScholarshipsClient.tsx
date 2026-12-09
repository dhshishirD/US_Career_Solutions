'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import NativeAdSlot from '@/components/NativeAdSlot';
import StarterPackAlertCard from '@/components/StarterPackAlertCard';
import { 
  GraduationCap, 
  DollarSign, 
  Calendar, 
  MapPin, 
  ExternalLink, 
  CheckCircle2, 
  BookOpen, 
  MessageCircle, 
  ArrowRight,
  Sparkles,
  Award,
  Share2,
  Copy,
  Check,
  X,
  Search,
  RotateCw
} from 'lucide-react';
import { USA_SCHOLARSHIPS, USAScholarship } from '@/lib/scholarships-data';
import OrgLogo from '@/components/OrgLogo';

function SearchParamsSync({ onChange }: { onChange: (params: URLSearchParams) => void }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    onChange(new URLSearchParams(searchParams.toString()));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);
  return null;
}

export default function ScholarshipsClient() {
  // SEO note: useSearchParams() lives in the tiny <SearchParamsSync> child below, wrapped in its own
  // Suspense boundary. When the page itself called it, Next.js skipped server rendering and crawlers
  // received only a "Loading" fallback. Now the full content is in the initial HTML.
  const [selectedDegree, setSelectedDegree] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState<number>(10);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [scholarships] = useState<USAScholarship[]>(USA_SCHOLARSHIPS);
  const [activeShareId, setActiveShareId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  // Apply URL query params (including in-page navigation from the Trending Directory links).
  const applySearchParams = (params: URLSearchParams) => {
    const q = params.get('search') || params.get('q') || '';
    const deg = params.get('degree') || 'all';
    setSearchQuery(q);
    setSelectedDegree(deg);
  };

  const handleManualSync = async () => {
    setIsSyncing(true);
    setSyncMessage('Checking for newly added funding programs...');
    try {
      const res = await fetch('/api/cron/sync-scholarships');
      const data = await res.json();
      if (!res.ok) {
        setSyncMessage('Could not check for updates right now. Confirm deadlines on each official portal.');
      } else if (data.success) {
        setSyncMessage(`Check complete. ${data.totalActiveScholarships} programs are currently listed. Confirm deadlines on each official portal.`);
      } else {
        setSyncMessage('No new programs found. Confirm deadlines on each official portal.');
      }
    } catch {
      setSyncMessage('Could not check for updates right now. Confirm deadlines on each official portal.');
    } finally {
      setIsSyncing(false);
      setTimeout(() => setSyncMessage(null), 5000);
    }
  };

  const filtered = scholarships.filter(s => {
    if (selectedDegree !== 'all' && !s.degreeLevel.toLowerCase().includes(selectedDegree.toLowerCase())) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match = 
        s.name.toLowerCase().includes(q) ||
        s.university.toLowerCase().includes(q) ||
        s.field.toLowerCase().includes(q) ||
        s.location.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  const handleCopyLink = (id: string, name: string, university: string) => {
    const text = `🎓 US Scholarship / Assistantship: ${name} at ${university} (Full Tuition Waiver + Living Salary) 👉 https://www.uscareersolutions.online/scholarships`;
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Suspense fallback={null}>
        <SearchParamsSync onChange={applySearchParams} />
      </Suspense>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200 text-indigo-800 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-4 shadow-sm">
          <GraduationCap className="w-4 h-4 text-indigo-600" />
          Funding for International Graduate Students
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
          Scholarships for International Students <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
            Assistantships &amp; Fee Waivers in the USA
          </span>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
          Many US universities fund international graduate students through <strong>assistantships, which can cover tuition and pay a monthly stipend</strong>, and through scholarships and fellowships. Funding varies by university, program and year, so always confirm the details in the official offer. Browse the listings below, then use the guides to plan your application.
        </p>

        {/* New Fall 2026 Fee Waiver Spotlight Banner */}
        <div className="mt-6 inline-flex items-center gap-3 p-2 pl-4 pr-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-950 text-xs sm:text-sm font-semibold shadow-sm hover:border-emerald-400 transition-all">
          <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Applying for Fall 2026 / Spring 2027? Get $0 Application Fee Waiver Codes & GRE Exemptions:</span>
          <Link
            href="/scholarships/fee-waiver-directory"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shrink-0"
          >
            <span>Explore Fee Waivers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Sub-Navigation Bar (Yocket-inspired section tabs) */}
      <nav
        aria-label="Scholarship sections"
        className="mb-8 border-b border-slate-200 flex items-center gap-6 overflow-x-auto whitespace-nowrap text-xs sm:text-sm font-semibold"
      >
        <a href="#overview" className="py-3 border-b-2 border-slate-900 text-slate-900">
          Overview &amp; GRA/GTA
        </a>
        <a href="#universities" className="py-3 border-b-2 border-transparent text-slate-500 hover:text-slate-900 transition-colors">
          Top US Universities
        </a>
        <a href="#programs" className="py-3 border-b-2 border-transparent text-slate-500 hover:text-slate-900 transition-colors">
          Funding Programs ({filtered.length})
        </a>
        <Link href="/tools/scholarship-predictor" className="py-3 border-b-2 border-transparent text-slate-500 hover:text-slate-900 transition-colors">
          3-Step Matcher
        </Link>
        <Link href="/scholarships/fee-waiver-directory" className="py-3 border-b-2 border-transparent text-slate-500 hover:text-slate-900 transition-colors">
          $0 Fee Waivers
        </Link>
        <a href="#faq" className="py-3 border-b-2 border-transparent text-slate-500 hover:text-slate-900 transition-colors">
          Funding FAQ
        </a>
      </nav>

      {/* Key Highlights Callout */}
      <div id="overview" className="mb-8 rounded-2xl bg-blue-50/60 border border-blue-200/80 p-5 sm:p-6">
        <div className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-3">
          Key Highlights for International Applicants
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-700">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <span><strong>Full Tuition + Stipend:</strong> GRA/GTA roles typically pay $1,800–$3,500/mo plus tuition remission.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <span><strong>Priority Deadlines:</strong> Fall funding cutoffs usually close between <strong>Dec 1 and Feb 1</strong>.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <span><strong>F-1 Visa Work Limit:</strong> Assistantships are structured around the 20 hrs/week on-campus cap.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <span><strong>GRE &amp; Fee Waivers:</strong> 70%+ of STEM MS/PhD programs waive GRE, and many offer $0 fee codes.</span>
          </li>
        </ul>
      </div>

      {/* Educational Explainer Box: How GRA/GTA Works */}
      <div className="mb-8 bg-white rounded-2xl border border-indigo-200 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center gap-6">
        <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0 border border-indigo-100">
          <Award className="w-7 h-7" />
        </div>
        <div className="flex-grow">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            How graduate assistantships work
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
            Unlike other countries where universities charge massive tuition, US departments hire graduate students as <strong>Graduate Research Assistants (GRA)</strong> or <strong>Teaching Assistants (GTA)</strong>. Depending on the offer, the university may cover part or all of your tuition and pay a stipend. Funding is more common in research-based PhD programs and is not guaranteed in every program.
          </p>
        </div>
        <div className="shrink-0 flex flex-col sm:flex-row gap-2">
          <Link
            href="/guides/study-usa-zero-tuition-graduate-assistantship"
            className="inline-flex items-center justify-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white shadow transition-all whitespace-nowrap"
          >
            <span>GTA Application Guide</span> <ArrowRight className="w-3.5 h-3.5 text-indigo-400" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow transition-all whitespace-nowrap"
          >
            <span>Get SOP & Email Help</span> <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Featured University Fellowship Hubs (High-Intent SEO Links) */}
      <div id="universities" className="mb-10 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-full mb-2 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Dedicated Institutional Hubs
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Fully Funded Graduate Assistantships by Top US University
            </h2>
          </div>
          <Link
            href="/scholarships/fee-waiver-directory"
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors self-start sm:self-auto"
          >
            <span>Application Fee Waivers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { name: 'Purdue University', slug: 'purdue-university', stipend: '$24k-$34k', state: 'Indiana' },
            { name: 'Stanford University', slug: 'stanford-university', stipend: '$45k-$52k', state: 'California' },
            { name: 'MIT', slug: 'massachusetts-institute-of-technology', stipend: '$42k-$48k', state: 'Mass.' },
            { name: 'Georgia Tech', slug: 'georgia-tech', stipend: '$26k-$36k', state: 'Georgia' },
            { name: 'UIUC', slug: 'uiuc', stipend: '$25k-$35k', state: 'Illinois' },
            { name: 'Texas A&M', slug: 'texas-am-university', stipend: '$22k-$32k', state: 'Texas' },
            { name: 'UC Berkeley', slug: 'uc-berkeley', stipend: '$32k-$44k', state: 'California' },
            { name: 'Univ. of Michigan', slug: 'university-of-michigan', stipend: '$34k-$42k', state: 'Michigan' },
            { name: 'Columbia Univ.', slug: 'columbia-university', stipend: '$45k/yr', state: 'New York' },
            { name: 'Johns Hopkins', slug: 'johns-hopkins-university', stipend: '$38k-$46k', state: 'Maryland' },
            { name: 'Caltech', slug: 'caltech', stipend: '$44k/yr', state: 'California' },
            { name: 'Harvard Univ.', slug: 'harvard-university', stipend: '$46k/yr', state: 'Mass.' },
          ].map((uni) => (
            <Link
              key={uni.slug}
              href={`/scholarships/university/${uni.slug}`}
              className="p-3 rounded-xl bg-slate-50 hover:bg-blue-50/60 border border-slate-200/80 hover:border-blue-300 transition-all group"
            >
              <div className="text-xs font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-1">
                {uni.name}
              </div>
              <div className="text-[11px] font-mono text-emerald-700 font-semibold mt-1">
                {uni.stipend}
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">
                {uni.state}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Live Counter & Sync Toolbar */}
      <div id="programs" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-slate-700">
            Showing <span className="text-indigo-600 font-black">{filtered.length}</span> verified funding programs
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Verified Feeds
          </span>
        </div>

        <button
          onClick={handleManualSync}
          disabled={isSyncing}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-indigo-600 bg-white hover:bg-indigo-50 px-3.5 py-2 rounded-xl border border-slate-200 hover:border-indigo-300 transition-all shadow-sm self-start sm:self-auto"
        >
          <RotateCw className={`w-3.5 h-3.5 text-indigo-500 ${isSyncing ? 'animate-spin' : ''}`} />
          {isSyncing ? 'Checking Portals...' : 'Sync Fresh Scholarships'}
        </button>
      </div>

      {/* Sync Toast Notification */}
      {syncMessage && (
        <div className="mb-6 p-3.5 bg-indigo-50 border border-indigo-200 text-indigo-900 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-sm animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
          {syncMessage}
        </div>
      )}

      {/* Search Input Bar */}
      <div className="mb-6">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by university, scholarship name, or field (e.g. Stanford, Harvard, Engineering, Public Health, Berea)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
          />
        </div>
      </div>

      {/* Degree Filters */}
      <div className="flex items-center justify-center sm:justify-start gap-2 mb-8 flex-wrap">
        {[
          { id: 'all', label: 'All Funding Programs' },
          { id: 'Masters & PhD', label: 'Masters & PhD Assistantships' },
          { id: 'PhD Only', label: 'PhD Direct Fellowships' },
          { id: 'Masters Only', label: 'Masters Scholarships' },
          { id: 'Undergraduate', label: 'Undergraduate / General' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedDegree(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedDegree === tab.id
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Scholarships Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {filtered.slice(0, visibleCount).map((item) => (
          <div
            key={item.id}
            className="usc-card-hover bg-white rounded-2xl border border-slate-200 border-t-2 border-t-[#2563EB] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between relative"
          >
            <div className="p-5 sm:p-6 space-y-4">
              {/* Top Org Header + Deadline + Share */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <OrgLogo name={item.university} url={item.officialUrl} />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#0F172A] truncate">{item.university}</div>
                    <div className="text-[11px] text-slate-500 truncate">{item.location}</div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[11px] font-semibold text-[#0284C7] whitespace-nowrap">
                    ✓ {item.deadline}
                  </span>
                  <button
                    onClick={() => setActiveShareId(activeShareId === item.id ? null : item.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-[#2563EB] hover:bg-blue-50 transition-colors"
                    title="Share scholarship"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Share Box Popup */}
              {activeShareId === item.id && (
                <div className="mb-3 p-3 bg-slate-900 text-white rounded-xl shadow-xl flex items-center justify-between gap-2 text-xs animate-in fade-in">
                  <span className="font-bold text-slate-300">Share:</span>
                  <div className="flex items-center gap-2">
                    <a
                      href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`🎓 US Scholarship / Assistantship: ${item.name} at ${item.university} 👉 https://www.uscareersolutions.online/scholarships`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 font-bold text-white"
                    >
                      WhatsApp
                    </a>
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://www.uscareersolutions.online/scholarships')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-500 font-bold text-white"
                    >
                      Facebook
                    </a>
                    <button
                      onClick={() => handleCopyLink(item.id, item.name, item.university)}
                      className="px-2 py-1 rounded bg-slate-700 hover:bg-slate-600 font-bold text-white flex items-center gap-1"
                    >
                      {copiedId === item.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      {copiedId === item.id ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <button onClick={() => setActiveShareId(null)} className="text-slate-400 hover:text-white">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Title & Description */}
              <div>
                <h2 className="text-base sm:text-[17px] font-bold text-[#0F172A] tracking-tight leading-snug">
                  {item.name}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1.5 line-clamp-2">
                  {item.description}
                </p>
              </div>

              {/* Option B 3-Box Spec Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="bg-slate-50 rounded-xl px-3 py-2">
                  <div className="text-slate-400 font-medium">Funding</div>
                  <div className="font-bold text-[#0F172A] mt-0.5 truncate">{item.fundingCoverage}</div>
                </div>
                <div className="bg-slate-50 rounded-xl px-3 py-2">
                  <div className="text-slate-400 font-medium">Stipend</div>
                  <div className="font-semibold text-[#0284C7] mt-0.5 truncate">{item.stipendAmount || 'Tuition Waiver'}</div>
                </div>
                <div className="bg-slate-50 rounded-xl px-3 py-2 col-span-2 sm:col-span-1">
                  <div className="text-slate-400 font-medium">Degree</div>
                  <div className="font-semibold text-[#0F172A] mt-0.5 truncate">{item.degreeLevel}</div>
                </div>
              </div>

              {/* Key Requirements List */}
              <div>
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Key Requirements:
                </div>
                <ul className="space-y-1">
                  {item.requirements.slice(0, 3).map((req, idx) => (
                    <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7] shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Quiet Option B Action Footer */}
            <div className="bg-slate-50/90 border-t border-slate-200/80 px-5 sm:px-6 py-3 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3 font-semibold text-slate-700">
                <Link href="/resume-templates/graduate-research-assistant-cv" className="hover:text-[#2563EB] whitespace-nowrap">
                  GRA/GTA CV
                </Link>
                <span className="text-slate-300">|</span>
                <Link href="/cover-letters/gra-gta-professor-application-letter" className="hover:text-[#2563EB] whitespace-nowrap">
                  Inquiry Letter
                </Link>
              </div>

              <a
                href={item.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-xl shadow transition-colors"
              >
                Official Portal <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {filtered.length > visibleCount && (
        <div className="mb-14 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 10)}
            className="px-6 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#0284C7] text-[#0F172A] hover:text-[#2563EB] text-xs font-bold shadow-2xs transition-all"
          >
            See 10 More Scholarships ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}

      {/* No Results Empty State */}
      {filtered.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 mb-16">
          <GraduationCap className="w-12 h-12 text-slate-400 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900">No scholarships match your query</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Try adjusting your search terms or degree filters to explore other fully-funded US opportunities.
          </p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedDegree('all'); }}
            className="mt-4 text-xs font-bold text-indigo-600 hover:text-indigo-700 underline"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Bottom Conversion Banner */}
      <div className="bg-slate-50 border border-slate-200 text-slate-900 rounded-2xl p-8 sm:p-10 shadow-sm text-center max-w-4xl mx-auto">
        <Sparkles className="w-7 h-7 text-blue-600 mx-auto mb-3" />
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Need a Professional Academic SOP or Cold Email for Professors?
        </h2>
        <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto mt-2 leading-relaxed">
          Our team reviews your research profile, refines your Statement of Purpose (SOP), and crafts high-converting outreach emails to secure Graduate Research Assistantships.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/services"
            className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-sm transition-colors flex items-center gap-2"
          >
            Book SOP Review & Guidance <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="https://wa.me/8801981505761?text=Hi%20US%20Career%20Solutions%2C%20I%20want%20SOP%20guidance"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold transition-colors flex items-center gap-2"
          >
            Chat with an Advisor
          </a>
        </div>
      </div>

      <div className="mt-10">
        <StarterPackAlertCard defaultTrack="GRA/GTA Scholarships" />
      </div>

      <NativeAdSlot />

      {/* Comprehensive Editorial & Academic Guide */}
      <div className="mt-16 bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm space-y-8 text-slate-700">
        <div className="border-b border-slate-100 pb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 font-bold text-xs uppercase tracking-wider mb-2">
            <GraduationCap className="w-4 h-4 text-indigo-600" />
            US Higher Education Financial Intelligence
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            How International Students Find Funding at US Universities
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Understanding Graduate Teaching Assistantships (GTA), Graduate Research Assistantships (GRA), full tuition remission, and living stipends.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm leading-relaxed">
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-black">1</span>
              The Mechanics of Graduate Assistantships (GTA vs. GRA)
            </h3>
            <p>
              In the United States, doctoral (PhD) and research-oriented Master’s (MS) programs in STEM, Economics, and Humanities are predominantly funded through academic assistantships rather than personal student loans:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
              <li><strong>Graduate Teaching Assistantship (GTA):</strong> In exchange for assisting professors with undergraduate course instruction, grading, and laboratory supervision (typically 20 hours/week), the university provides a 100% full tuition waiver plus a monthly living stipend ($22,000–$36,000/yr).</li>
              <li><strong>Graduate Research Assistantship (GRA):</strong> Funded by external federal research grants (NSF, NIH, DARPA, DOE) secured by faculty Principal Investigators (PIs). Students conduct thesis research while receiving full tuition remission and living support.</li>
              <li><strong>Institutional Fellowships & Scholarships:</strong> Merit-based awards that require no teaching or research service hours, often awarded to top-tier incoming graduate cohorts.</li>
              <li><strong>University Health Insurance Remission:</strong> Over 90% of certified graduate assistant appointments include fully subsidized comprehensive university health insurance.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-black">2</span>
              F-1 Visa Financial Solvency & Application Fee Waiver Protocol
            </h3>
            <p>
              Securing admission with a verified assistantship solves the most challenging hurdle of the US student visa process:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
              <li><strong>Form I-20 Financial Guarantee:</strong> When funding covers the cost of attendance, the university’s Designated School Official (DSO) notes the institutional scholarship directly on Form I-20. This can help document the financial support a consular officer asks for.</li>
              <li><strong>Application Fee Waivers (Save $1,500+):</strong> Many US graduate schools offer $0 application fee promo codes for attending virtual open houses, departmental webinars, or submitting diversity statements.</li>
              <li><strong>GRE Waivers:</strong> Over 70% of accredited US STEM graduate programs have made GRE general tests optional or permanently waived, significantly reducing application barriers.</li>
            </ul>
          </div>
        </div>

        {/* Comparison Table: GTA vs GRA vs GA */}
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 font-semibold">Assistantship Type</th>
                <th className="py-3 px-4 font-semibold">Typical Coverage</th>
                <th className="py-3 px-4 font-semibold">Monthly Stipend</th>
                <th className="py-3 px-4 font-semibold">Key Requirement</th>
                <th className="py-3 px-4 font-semibold">Priority Window</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">GRA (Research)</td>
                <td className="py-3 px-4">Full tuition + health plan</td>
                <td className="py-3 px-4 font-medium text-emerald-700">$2,000–$3,500/mo</td>
                <td className="py-3 px-4">Faculty PI grant match (STEM / PhD / Thesis MS)</td>
                <td className="py-3 px-4">Dec 1 – Jan 15</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">GTA (Teaching)</td>
                <td className="py-3 px-4">Full tuition + health plan</td>
                <td className="py-3 px-4 font-medium text-emerald-700">$1,800–$3,000/mo</td>
                <td className="py-3 px-4">Strong TOEFL/IELTS Speaking or campus ITA test</td>
                <td className="py-3 px-4">Dec 1 – Feb 1</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">GA (Admin / Service)</td>
                <td className="py-3 px-4">Partial/full tuition waiver</td>
                <td className="py-3 px-4 font-medium text-slate-800">$1,200–$2,200/mo</td>
                <td className="py-3 px-4">Campus HR / Workday application after admit</td>
                <td className="py-3 px-4">Feb – May</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div id="faq" className="border-t border-slate-100 pt-6 space-y-4">
          <h3 className="text-base font-bold text-slate-900">
            Frequently Asked Questions on US Graduate Funding
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
              <div className="font-semibold text-slate-900">Are mandatory university fees covered by a tuition waiver?</div>
              <p className="text-slate-600 leading-relaxed">
                Not always. Many public universities waive 100% of instructional tuition but still bill mandatory campus, technology, or international fees ($500–$2,000/year). Always check your offer letter line by line.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
              <div className="font-semibold text-slate-900">How do Big Ten &amp; public universities (UIUC, Purdue, TAMU) compare?</div>
              <p className="text-slate-600 leading-relaxed">
                Major public research universities typically offer 50% FTE (20 hrs/week) appointments with full tuition remission, subsidized health insurance, and stipends adjusted to local living costs ($24k–$35k/yr).
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-6 space-y-4">
          <h3 className="text-base font-bold text-slate-900">
            Official Resources &amp; Next Steps
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Listings link to official university pages (.edu) where available. Amounts and deadlines change, so check the university's own page before you apply.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/scholarships/fee-waiver-directory" className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1">
              Explore Fall 2026 Fee Waiver Directory →
            </Link>
            <span className="text-slate-300">•</span>
            <Link href="/guides/study-usa-zero-tuition-graduate-assistantship" className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1">
              Graduate Assistantships: How to Apply →
            </Link>
            <span className="text-slate-300">•</span>
            <Link href="/guides/us-university-application-fee-waiver-list-2026" className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1">
              Application Fee Waiver Guide →
            </Link>
            <span className="text-slate-300">•</span>
            <Link href="/guides/stem-opt-24-month-extension-form-i983-guide-2026" className="text-xs font-bold text-slate-700 hover:underline flex items-center gap-1">
              STEM OPT After Graduation →
            </Link>
            <span className="text-slate-300">•</span>
            <Link href="/tools/scholarship-predictor" className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1">
              Test Scholarship Odds Predictor →
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}
