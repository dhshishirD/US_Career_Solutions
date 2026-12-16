'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import NativeAdSlot from '@/components/NativeAdSlot';
import StarterPackAlertCard from '@/components/StarterPackAlertCard';
import { 
  Search, 
  Filter, 
  RotateCw, 
  Briefcase, 
  CheckCircle2, 
  ShieldCheck, 
  Globe2, 
  X,
  AlertCircle,
  MapPin,
  BookmarkCheck
} from 'lucide-react';
import JobCard from '@/components/JobCard';
import { JobPosting, VisaSponsorshipType, JobCategory } from '@/lib/types';
import { INITIAL_JOBS } from '@/lib/jobs-data';

function SearchParamsSync({ onChange }: { onChange: (params: URLSearchParams) => void }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    onChange(new URLSearchParams(searchParams.toString()));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);
  return null;
}

// SEO note: useSearchParams() lives only in <SearchParamsSync> inside its own Suspense boundary.
// When the page component called it directly, Next.js skipped server rendering and crawlers
// received only the "Loading US Jobs..." fallback instead of the heading and job list.
function JobsContent() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSponsorship, setSelectedSponsorship] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [remoteOnly, setRemoteOnly] = useState<boolean>(false);
  const [minSalary, setMinSalary] = useState<number>(0);
  const [jobs, setJobs] = useState<JobPosting[]>(INITIAL_JOBS);
  const [visibleCount, setVisibleCount] = useState(12);
  const [isLoading, setIsLoading] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [savedCount, setSavedCount] = useState(0);

  const refreshSavedCount = () => {
    try {
      const stored = localStorage.getItem('tracked_applications');
      const apps = stored ? JSON.parse(stored) : [];
      setSavedCount(Array.isArray(apps) ? apps.length : 0);
    } catch {
      setSavedCount(0);
    }
  };

  useEffect(() => {
    refreshSavedCount();
  }, []);

  // Sync state whenever URL query params change (e.g. from Trending Directory links)
  const applySearchParams = (params: URLSearchParams) => {
    setSearchQuery(params.get('q') || '');
    setSelectedSponsorship(params.get('sponsorship') || 'all');
    setRemoteOnly(params.get('remote') === 'true');
    setSelectedCategory(params.get('category') || 'all');
  };

  const fetchJobs = async (query = searchQuery, sponsor = selectedSponsorship, cat = selectedCategory, remote = remoteOnly, salary = minSalary) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (sponsor !== 'all') params.set('sponsorship', sponsor);
      if (cat !== 'all') params.set('category', cat);
      if (remote) params.set('remote', 'true');
      if (salary > 0) params.set('minSalary', salary.toString());

      const res = await fetch(`/api/jobs?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setJobs(data.jobs || []);
        setVisibleCount(12);
      }
    } catch (err) {
      console.error('Error fetching jobs:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs(searchQuery, selectedSponsorship, selectedCategory, remoteOnly, minSalary);
  }, [searchQuery, selectedSponsorship, selectedCategory, remoteOnly, minSalary]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchJobs();
  };

  const handleManualSync = async () => {
    setSyncMessage('Checking public US job feeds and ATS endpoints...');
    try {
      const res = await fetch('/api/cron/sync-jobs');
      const data = await res.json();
      if (!res.ok) {
        setSyncMessage('Could not sync right now. Please try again later.');
      } else if (data.success) {
        setSyncMessage(`Sync complete! ${data.newlyIngested} fresh opportunities added. Total active: ${data.totalActiveJobs}`);
        fetchJobs();
      } else {
        setSyncMessage('No new opportunities found.');
      }
    } catch {
      setSyncMessage('Could not sync right now. Please try again later.');
    }
    setTimeout(() => setSyncMessage(null), 5000);
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedSponsorship('all');
    setSelectedCategory('all');
    setRemoteOnly(false);
    setMinSalary(0);
  };

  const hasActiveFilters = searchQuery !== '' || selectedSponsorship !== 'all' || selectedCategory !== 'all' || remoteOnly || minSalary > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Suspense fallback={null}>
        <SearchParamsSync onChange={applySearchParams} />
      </Suspense>
      
      {/* Clean Executive Jobs Header */}
      <div className="bg-white rounded-2xl border border-slate-200 border-t-2 border-t-[#2563EB] p-6 sm:p-7 shadow-xs space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold text-[#0284C7] uppercase tracking-wider mb-1">
              Verified Dated Opportunities · Direct Official Apply
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight">
              Verified US &amp; Remote USD Jobs
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Dated, source-verified openings auto-expired after 30 days—each paired with a matching US Letter CV &amp; Cover Letter.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 self-start md:self-center">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-[#1E3A8A] transition-all"
              title="Open your saved jobs & application tracker"
            >
              <BookmarkCheck className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Saved{savedCount > 0 ? ` (${savedCount})` : ''}</span>
            </Link>

            <button
              onClick={handleManualSync}
              className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[#0F172A] transition-all"
              title="Fetch latest job postings from live feeds"
            >
              <RotateCw className="w-3.5 h-3.5 text-[#2563EB]" />
              Sync Fresh Jobs
            </button>
          </div>
        </div>

        {/* Search + Track Filter Tabs */}
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search role, company, skill, or US state (e.g. React, RN, Texas, W-8BEN)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[#0F172A] text-xs sm:text-sm placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#1E3A8A] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
          >
            Search
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { label: 'All Verified Roles', value: 'all' },
            { label: 'US Citizen / Direct Hire', value: 'U.S. Citizen / GC (Direct Hire)' },
            { label: 'Remote USD (W-8BEN)', value: 'US Remote (Contractor/W-8BEN)' },
            { label: 'Cap-Exempt H-1B', value: 'Cap-Exempt H-1B' },
            { label: 'Schedule A Nurse (EB-3)', value: 'Schedule A EB-3 Nurse' },
            { label: 'OPT / STEM OPT', value: 'OPT/CPT Friendly' },
            { label: 'H-2A / H-2B Seasonal', value: 'H2_SEASONAL' },
          ].map((tab) => {
            const active = selectedSponsorship === tab.value && (tab.value !== 'all' || minSalary === 0);
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => {
                  setSelectedSponsorship(tab.value);
                  setSelectedCategory('all');
                  if (tab.value === 'all') setMinSalary(0);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                  active
                    ? 'bg-gradient-to-r from-[#2563EB] to-[#0284C7] text-white shadow-2xs'
                    : 'bg-slate-50 border border-slate-200 text-slate-700 hover:border-[#0284C7]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMinSalary(minSalary >= 140000 ? 0 : 140000);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              minSalary >= 140000
                ? 'bg-[#0F172A] text-white shadow-2xs'
                : 'bg-amber-50 border border-amber-200 text-amber-900 hover:border-amber-400'
            }`}
          >
            $140k+ Senior
          </button>
        </div>

        {/* Compact Track Hubs & State Radar Strip */}
        <div className="pt-3 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-[#0F172A]">Track Hubs:</span>
            <Link href="/jobs/track/remote-usd-w8ben" className="hover:text-[#2563EB]">Remote W-8BEN</Link>
            <Link href="/jobs/track/cap-exempt-h1b" className="hover:text-[#2563EB]">Cap-Exempt H-1B</Link>
            <Link href="/jobs/track/schedule-a-nursing" className="hover:text-[#2563EB]">Nursing EB-3</Link>
            <Link href="/jobs/track/h2a-h2b-seasonal" className="hover:text-[#2563EB]">H-2A / H-2B</Link>
            <Link href="/jobs/track/f1-opt-stem" className="hover:text-[#2563EB]">OPT / STEM</Link>
          </div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-semibold text-[#0F172A]">Top States:</span>
            {['california', 'texas', 'new-york', 'washington', 'massachusetts'].map((st) => (
              <Link key={st} href={`/jobs/states/${st}`} className="uppercase hover:text-[#2563EB] font-medium">
                {st === 'new-york' ? 'NY' : st === 'california' ? 'CA' : st === 'texas' ? 'TX' : st === 'washington' ? 'WA' : 'MA'}
              </Link>
            ))}
            <Link href="/jobs/states" className="text-[#2563EB] font-semibold hover:underline">
              All 10 States →
            </Link>
          </div>
        </div>
      </div>

      {syncMessage && (
        <div className="my-4 p-3 bg-blue-50 border border-blue-200 text-blue-800 text-xs sm:text-sm rounded-xl flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-blue-600 shrink-0" />
          {syncMessage}
        </div>
      )}

      {/* Main Layout: Filters Sidebar + Job Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-8">
        
        {/* Filters Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-6">
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Filter className="w-4 h-4 text-blue-600" />
                Filter Positions
              </span>
              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                >
                  Reset all
                </button>
              )}
            </div>

            {/* Visa Sponsorship Filter */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                Visa / Work Eligibility
              </label>
              <div className="space-y-2">
                {[
                  { value: 'all', label: 'All Eligibility Types' },
                  { value: 'U.S. Citizen / GC (Direct Hire)', label: 'U.S. Citizen / Permanent Resident (Direct Hire)' },
                  { value: 'H-1B Sponsor', label: 'H-1B Visa Sponsor' },
                  { value: 'Cap-Exempt H-1B', label: 'Cap-Exempt H-1B (No Lottery)' },
                  { value: 'Schedule A EB-3 Nurse', label: 'Schedule A EB-3 Nurse (Green Card)' },
                  { value: 'H-2A Agricultural Visa', label: 'H-2A Agricultural Visa (Free Housing)' },
                  { value: 'H-2B Seasonal Visa', label: 'H-2B Seasonal Visa (Hospitality/Resorts)' },
                  { value: 'J-1 Summer Work / Hospitality', label: 'J-1 Summer Work / Exchange' },
                  { value: 'OPT/CPT Friendly', label: 'OPT / STEM OPT Friendly' },
                  { value: 'US Remote (Contractor/W-8BEN)', label: 'Global Remote (W-8BEN)' },
                ].map(opt => (
                  <label 
                    key={opt.value} 
                    className={`flex items-center gap-2 text-xs p-2 rounded-lg cursor-pointer transition-colors ${
                      selectedSponsorship === opt.value 
                        ? 'bg-blue-50 text-blue-800 font-semibold' 
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="sponsorship"
                      value={opt.value}
                      checked={selectedSponsorship === opt.value}
                      onChange={(e) => setSelectedSponsorship(e.target.value)}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                Job Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                <option value="all">All Job Categories</option>
                <option value="Software & Tech">Software &amp; Tech</option>
                <option value="Data, AI Training & Annotation">Data, AI Training &amp; Annotation</option>
                <option value="Customer Support & Helpdesk">Customer Support &amp; Helpdesk</option>
                <option value="Virtual Assistant & Admin">Virtual Assistant &amp; Admin</option>
                <option value="Healthcare & Nursing">Healthcare &amp; Nursing (Schedule A)</option>
                <option value="Engineering">Engineering</option>
                <option value="Business & Finance">Business &amp; Finance</option>
                <option value="Marketing & Sales">Marketing &amp; Sales</option>
                <option value="Agricultural & Farming">Agricultural &amp; Farming (H-2A)</option>
                <option value="Hospitality, Resorts & Seasonal">Hospitality &amp; Seasonal (H-2B)</option>
                <option value="Operations & Other">Operations &amp; Other</option>
              </select>
            </div>

            {/* Remote Toggle */}
            <div className="pt-2 border-t border-slate-100">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remoteOnly}
                  onChange={(e) => setRemoteOnly(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                <span className="text-xs font-medium text-slate-700">
                  Remote Opportunities Only
                </span>
              </label>
            </div>

            {/* Minimum Salary Filter */}
            <div className="pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-2">
                <span>Minimum Salary (USD)</span>
                <span className="text-blue-600">
                  {minSalary > 0 ? `$${minSalary.toLocaleString()}/yr` : 'Any'}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="180000"
                step="15000"
                value={minSalary}
                onChange={(e) => setMinSalary(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>$0</span>
                <span>$90k</span>
                <span>$180k+</span>
              </div>
            </div>

          </div>
        </div>

        {/* Jobs Results Column */}
        <div className="lg:col-span-3 space-y-4">
          {/* Statutory Worker Anti-Scam Notice */}
          <div className="p-3.5 bg-slate-50 border-l-2 border-l-[#0284C7] rounded-r-xl text-xs text-slate-700 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#0F172A]">Verified Worker Protections (DOL 20 CFR § 655.135):</span> Employers &amp; recruiters are prohibited by US federal law from charging recruitment, placement, or visa processing fees to H-2A and H-2B workers.
            </div>
          </div>

          {/* Active filter chips */}
          {hasActiveFilters && (
            <div className="flex items-center gap-2 flex-wrap text-xs pt-1">
              <span className="text-slate-400">Active filters:</span>
              {searchQuery && (
                <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full">
                  "{searchQuery}"
                  <button onClick={() => { setSearchQuery(''); fetchJobs(); }}><X className="w-3 h-3" /></button>
                </span>
              )}
              {selectedSponsorship !== 'all' && (
                <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full">
                  {selectedSponsorship}
                  <button onClick={() => setSelectedSponsorship('all')}><X className="w-3 h-3" /></button>
                </span>
              )}
              {selectedCategory !== 'all' && (
                <span className="inline-flex items-center gap-1 bg-purple-50 text-purple-700 px-2.5 py-1 rounded-full">
                  {selectedCategory}
                  <button onClick={() => setSelectedCategory('all')}><X className="w-3 h-3" /></button>
                </span>
              )}
              {remoteOnly && (
                <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
                  Remote Only
                  <button onClick={() => setRemoteOnly(false)}><X className="w-3 h-3" /></button>
                </span>
              )}
            </div>
          )}

          {/* Results Summary Bar */}
          <div className="flex items-center justify-between text-xs text-slate-500 py-1">
            <span>Showing <strong>{jobs.length}</strong> active opportunities</span>
            <span>Sorted by: <strong>Newest First</strong></span>
          </div>

          {/* Job List */}
          {isLoading ? (
            <div className="py-20 text-center text-slate-400">
              <RotateCw className="w-8 h-8 animate-spin mx-auto text-blue-600 mb-3" />
              Loading verified positions...
            </div>
          ) : jobs.length > 0 ? (
            <div className="space-y-4">
              {jobs.slice(0, visibleCount).map(job => (
                <JobCard key={job.id} job={job} onSaveToggle={() => refreshSavedCount()} />
              ))}
              {jobs.length > visibleCount && (
                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 12)}
                    className="px-6 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#0284C7] text-[#0F172A] hover:text-[#2563EB] text-xs font-bold shadow-2xs transition-all"
                  >
                    See 12 More Opportunities ({jobs.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
              <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-800">No matching jobs found</h3>
              <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
                Try loosening your filters or resetting your search keywords to see more opportunities.
              </p>
              <button
                onClick={clearAllFilters}
                className="mt-4 px-4 py-2 text-xs font-semibold bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100"
              >
                Reset All Filters
              </button>
            </div>
          )}

        </div>

      </div>

      <div className="mt-10">
        <StarterPackAlertCard defaultTrack="Cap-Exempt H-1B" />
      </div>

      <NativeAdSlot />

      {/* Comprehensive Editorial & Statutory Guide */}
      <div className="mt-16 bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm space-y-8 text-slate-700">
        <div className="border-b border-slate-100 pb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-bold text-xs uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            Institutional Career Intelligence
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Complete Guide to USA Jobs with Visa Sponsorship & Remote USD Employment
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Statutory criteria, visa categories (H-1B, Cap-Exempt, Schedule A, O-1, L-1, H-2A/B), and IRS Form W-8BEN international contractor rules.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm leading-relaxed">
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-black">1</span>
              Understanding the 6 Primary US Work Visa Pathways
            </h3>
            <p>
              Securing employment in the United States as an international applicant requires matching your educational credentials and professional background with the appropriate statutory visa classification:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
              <li><strong>H-1B Specialty Occupation Visa (INA § 101(a)(15)(H)(i)(b)):</strong> Requires a minimum of a US Bachelor’s degree (or foreign equivalent) in a directly related specialty field. Subject to an annual statutory quota of 65,000 standard cap + 20,000 advanced US degree master’s cap.</li>
              <li><strong>Cap-Exempt H-1B (INA § 214(g)(5)):</strong> Employment at accredited institutions of higher education, non-profit research organizations, and teaching hospitals is exempt from the annual lottery cap and can be filed year-round.</li>
              <li><strong>EB-3 Schedule A Permanent Green Card (20 CFR § 656.5):</strong> Professional Registered Nurses and Physical Therapists bypass the individual Department of Labor PERM labor certification process under current rules. The Department of Labor has proposed eliminating Schedule A (not final), so confirm the current status before relying on this route.</li>
              <li><strong>O-1A Extraordinary Ability Visa (8 CFR § 214.2(o)):</strong> For individuals with demonstrated sustained national or international acclaim in sciences, technology, business, or education (often leveraged by PhDs and startup founders).</li>
              <li><strong>L-1 Intra-Company Transferee (INA § 101(a)(15)(L)):</strong> For multinational managers, executives (L-1A), or specialized knowledge personnel (L-1B) transferring to a US branch after 1 continuous year abroad.</li>
              <li><strong>H-2A & H-2B Seasonal Visas (20 CFR § 655):</strong> Temporary non-immigrant visas for agricultural harvest labor and seasonal hospitality/seafood workers with mandatory free housing and travel reimbursement.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-black">2</span>
              How International Remote Contractors Work Legally (Form W-8BEN)
            </h3>
            <p>
              Non-US citizens living in their home countries do not need an H-1B visa, US work authorization, or a Green Card to work for American corporations. Under US tax law:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
              <li><strong>IRS Form W-8BEN:</strong> Non-resident aliens performing 100% of their professional services outside the US submit Form W-8BEN to certify their foreign tax residency.</li>
              <li><strong>0% US Withholding Tax (IRC § 862(a)(3)):</strong> Compensation for services performed physically outside the United States is classified as Foreign-Source Income and is completely exempt from US federal tax withholding.</li>
              <li><strong>No US Corporate Payroll Liability:</strong> The hiring US company does not pay US FICA, Medicare, or state unemployment taxes on offshore independent contractors, making international remote hiring friction-free.</li>
              <li><strong>Direct ACH Payments:</strong> Remote contractors receive gross USD earnings into multi-currency digital accounts (such as Wise) with zero intermediate wire deductions.</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-6 space-y-4">
          <h3 className="text-base font-bold text-slate-900">
            How US Career Solutions Verifies & Curates Job Opportunities
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Our career intelligence technology aggregates active job postings directly from corporate Applicant Tracking Systems (ATS) including Workday, Greenhouse, Lever, SmartRecruiters, and Taleo. Every listing is cross-referenced against historical <strong>US Department of Labor Form ETA-9035 (LCA)</strong> filings and USCIS employer sponsorship disclosure data to assign confidence scores (High, Medium, Verified Direct) before publication.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/jobs/cap-exempt-directory" className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1">
              Browse Cap-Exempt Employers →
            </Link>
            <span className="text-slate-300">•</span>
            <Link href="/jobs/nursing-schedule-a-directory" className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1">
              Browse Schedule A Hospital Direct-Hires →
            </Link>
            <span className="text-slate-300">•</span>
            <Link href="/tools/w8ben-validator" className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1">
              Validate Form W-8BEN Compliance →
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}

export default function JobsClient() {
  return <JobsContent />;
}
