'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';
import { getCurrentUser, GoogleUserProfile } from '@/lib/user-vault';
import { openInquiryWidget } from '@/components/FloatingMessageWidget';

type NavLink = {
  href: string;
  label: string;
  description?: string;
};

const JOBS_LINKS: NavLink[] = [
  { href: '/jobs', label: 'All US & Remote Jobs', description: 'Search visa-sponsored & W-8BEN roles' },
  { href: '/companies', label: 'Top 200 US Employers', description: 'Direct ATS radar & visa sponsorship hubs' },
  { href: '/jobs/cap-exempt-directory', label: 'Cap-Exempt H-1B', description: 'Universities & nonprofit research labs' },
  { href: '/jobs/nursing-schedule-a-directory', label: 'Nursing & Healthcare', description: 'Direct Schedule A EB-3 Green Card' },
  { href: '/jobs/seasonal-h2-directory', label: 'H-2A / H-2B Seasonal', description: 'Certified seasonal US employers' },
  { href: '/landing/us-remote-jobs-w8ben', label: 'US Remote (W-8BEN)', description: 'Global remote USD contractor roles' },
  { href: '/jobs/states', label: '50-State Salary Radar', description: 'Prevailing wages by US state' },
];

const SCHOLARSHIP_LINKS: NavLink[] = [
  { href: '/scholarships', label: 'All Scholarships & GRA/GTA', description: 'Funded MS & PhD assistantships' },
  { href: '/scholarships/fee-waiver-directory', label: 'Fee Waiver Directory', description: 'Universities with $0 application fee' },
  { href: '/tools/scholarship-predictor', label: 'Funding Predictor', description: 'Estimate assistantship eligibility' },
];

const RESUME_LETTER_LINKS: NavLink[] = [
  { href: '/resume-templates', label: 'US CV Library (43 Free)', description: 'A4 .docx, .txt, LaTeX .tex & PDF formats' },
  { href: '/cover-letters', label: 'Cover & Application Letters (10)', description: 'Tech, W-8BEN, OPT, RN, H-2A, GRA & EB-2 NIW' },
  { href: '/tools/ats-scanner', label: 'ATS Resume Scanner', description: 'Score match rate & missing US keywords' },
  { href: '/tools/outreach-gen', label: 'Recruiter & Professor Outreach', description: 'AI cold emails & LinkedIn messages' },
];

const TOOLS_LINKS: NavLink[] = [
  { href: '/tools', label: 'All Career Tools', description: 'Browse all 14 free US career tools' },
  { href: '/tools/ats-scanner', label: 'ATS Resume Scanner', description: 'Check resume match & keywords' },
  { href: '/tools/salary-tax-calculator', label: 'Salary & Tax Calculator', description: 'Federal & state take-home pay' },
  { href: '/tools/lca-salary-search', label: 'LCA Wage Search', description: 'Certified H-1B prevailing wages' },
  { href: '/tools/visa-checker', label: 'Visa Sponsor Checker', description: 'Check company sponsorship history' },
  { href: '/tools/processing-times', label: 'USCIS Processing Times', description: 'Current petition wait estimates' },
  { href: '/tools/eb2-niw-evaluator', label: 'EB-2 NIW Evaluator', description: 'Dhanasar 3-prong self-check' },
  { href: '/tools/w8ben-validator', label: 'W-8BEN Validator', description: '0% US tax withholding check' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>('jobs');
  const [currentUser, setCurrentUser] = useState<GoogleUserProfile | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setCurrentUser(getCurrentUser());
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const toggleDropdown = (name: string) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  const closeAll = () => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Brand */}
          <Link href="/" onClick={closeAll} className="flex items-center gap-2.5 shrink-0">
            <img
              src="/icon.svg"
              alt="US Career Solutions"
              width={32}
              height={32}
              className="w-8 h-8 rounded-lg border border-slate-200 object-cover"
            />
            <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap">
              US<span className="text-blue-600">Career</span>Solutions
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {/* Jobs */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown('jobs')}
                aria-expanded={activeDropdown === 'jobs'}
                className={`px-3 py-2 text-sm font-medium rounded-lg inline-flex items-center gap-1 transition-colors ${
                  activeDropdown === 'jobs'
                    ? 'bg-slate-100 text-slate-900'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <span>Jobs</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    activeDropdown === 'jobs' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {activeDropdown === 'jobs' && (
                <div className="usc-dropdown-enter absolute left-0 mt-2 w-[440px] bg-white rounded-xl shadow-lg border border-slate-200 p-2 grid grid-cols-2 gap-1 z-50">
                  {JOBS_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      className="p-2.5 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="text-sm font-semibold text-slate-900">{item.label}</div>
                      {item.description && (
                        <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                          {item.description}
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Scholarships */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown('scholarships')}
                aria-expanded={activeDropdown === 'scholarships'}
                className={`px-3 py-2 text-sm font-medium rounded-lg inline-flex items-center gap-1 transition-colors ${
                  activeDropdown === 'scholarships'
                    ? 'bg-slate-100 text-slate-900'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <span>Scholarships</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    activeDropdown === 'scholarships' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {activeDropdown === 'scholarships' && (
                <div className="usc-dropdown-enter absolute left-0 mt-2 w-72 bg-white rounded-xl shadow-lg border border-slate-200 p-2 space-y-1 z-50">
                  {SCHOLARSHIP_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      className="block p-2.5 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="text-sm font-semibold text-slate-900">{item.label}</div>
                      {item.description && (
                        <div className="text-xs text-slate-500 mt-0.5">{item.description}</div>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* CV & Letters */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown('cvletters')}
                aria-expanded={activeDropdown === 'cvletters'}
                className={`px-3 py-2 text-sm font-medium rounded-lg inline-flex items-center gap-1 transition-colors ${
                  activeDropdown === 'cvletters'
                    ? 'bg-slate-100 text-slate-900'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <span>CV &amp; Letters</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    activeDropdown === 'cvletters' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {activeDropdown === 'cvletters' && (
                <div className="usc-dropdown-enter absolute left-0 mt-2 w-[440px] bg-white rounded-2xl shadow-xl border border-slate-200/90 p-2.5 grid grid-cols-2 gap-1 z-50">
                  {RESUME_LETTER_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      className="p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                      <div className="text-sm font-semibold text-slate-900">{item.label}</div>
                      {item.description && (
                        <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                          {item.description}
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Tools */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown('tools')}
                aria-expanded={activeDropdown === 'tools'}
                className={`px-3 py-2 text-sm font-medium rounded-lg inline-flex items-center gap-1 transition-colors ${
                  activeDropdown === 'tools'
                    ? 'bg-slate-100 text-slate-900'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <span>Tools</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    activeDropdown === 'tools' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {activeDropdown === 'tools' && (
                <div className="usc-dropdown-enter absolute left-0 mt-2 w-[440px] bg-white rounded-xl shadow-lg border border-slate-200 p-2 grid grid-cols-2 gap-1 z-50">
                  {TOOLS_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      className="p-2.5 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="text-sm font-semibold text-slate-900">{item.label}</div>
                      {item.description && (
                        <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                          {item.description}
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/guides"
              onClick={closeAll}
              className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
            >
              Guides
            </Link>

            <Link
              href="/community"
              onClick={closeAll}
              className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
            >
              Community
            </Link>

            <button
              type="button"
              onClick={() => {
                closeAll();
                openInquiryWidget();
              }}
              className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
            >
              Message Us
            </button>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/pricing"
              onClick={closeAll}
              className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg transition-colors"
            >
              Pricing
            </Link>

            {currentUser ? (
              <Link
                href="/dashboard"
                onClick={closeAll}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 bg-slate-50 text-sm font-medium text-slate-900 transition-colors"
              >
                <img
                  src={currentUser.picture}
                  alt={currentUser.name}
                  className="w-5 h-5 rounded-full object-cover"
                />
                <span className="truncate max-w-[100px]">{currentUser.name.split(' ')[0]}</span>
              </Link>
            ) : (
              <Link
                href="/apply/choose-plan"
                onClick={closeAll}
                className="px-3.5 py-2 rounded-lg border border-slate-200 hover:border-slate-300 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
              >
                Sign In
              </Link>
            )}

            <Link
              href="/jobs"
              onClick={closeAll}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0284C7] hover:from-[#1D4ED8] hover:to-[#0369A1] text-white text-sm font-semibold shadow-sm transition-all"
            >
              Find Jobs
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="px-4 py-4 space-y-3">
            {/* Jobs Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setMobileSection(mobileSection === 'jobs' ? null : 'jobs')}
                className="w-full flex items-center justify-between py-2 text-sm font-semibold text-slate-900"
              >
                <span>Jobs</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    mobileSection === 'jobs' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileSection === 'jobs' && (
                <div className="pl-3 space-y-1 border-l border-slate-200 mt-1">
                  {JOBS_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      className="block py-2 text-sm text-slate-600 hover:text-slate-900"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* CV & Letters Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileSection(mobileSection === 'cvletters' ? null : 'cvletters')
                }
                className="w-full flex items-center justify-between py-2 text-sm font-semibold text-slate-900"
              >
                <span>CV &amp; Letters</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    mobileSection === 'cvletters' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileSection === 'cvletters' && (
                <div className="pl-3 space-y-1 border-l border-slate-200 mt-1">
                  {RESUME_LETTER_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      className="block py-2 text-sm text-slate-600 hover:text-slate-900"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Scholarships Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileSection(mobileSection === 'scholarships' ? null : 'scholarships')
                }
                className="w-full flex items-center justify-between py-2 text-sm font-semibold text-slate-900"
              >
                <span>Scholarships</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    mobileSection === 'scholarships' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileSection === 'scholarships' && (
                <div className="pl-3 space-y-1 border-l border-slate-200 mt-1">
                  {SCHOLARSHIP_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      className="block py-2 text-sm text-slate-600 hover:text-slate-900"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Tools Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setMobileSection(mobileSection === 'tools' ? null : 'tools')}
                className="w-full flex items-center justify-between py-2 text-sm font-semibold text-slate-900"
              >
                <span>Tools</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    mobileSection === 'tools' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileSection === 'tools' && (
                <div className="pl-3 space-y-1 border-l border-slate-200 mt-1">
                  {TOOLS_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      className="block py-2 text-sm text-slate-600 hover:text-slate-900"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-1 space-y-1 border-t border-slate-100">
              <Link
                href="/guides"
                onClick={closeAll}
                className="block py-2.5 text-sm font-semibold text-slate-900"
              >
                Guides
              </Link>
              <Link
                href="/community"
                onClick={closeAll}
                className="block py-2.5 text-sm font-semibold text-slate-900"
              >
                Community
              </Link>
              <button
                type="button"
                onClick={() => {
                  closeAll();
                  openInquiryWidget();
                }}
                className="block w-full text-left py-2.5 text-sm font-semibold text-slate-900"
              >
                Message Us
              </button>
              <Link
                href="/pricing"
                onClick={closeAll}
                className="block py-2.5 text-sm font-semibold text-slate-900"
              >
                Pricing
              </Link>
            </div>

            <div className="pt-3 border-t border-slate-200 grid grid-cols-2 gap-2">
              {currentUser ? (
                <Link
                  href="/dashboard"
                  onClick={closeAll}
                  className="py-2.5 px-3 rounded-lg border border-slate-200 text-center text-sm font-semibold text-slate-900"
                >
                  Dashboard
                </Link>
              ) : (
                <Link
                  href="/apply/choose-plan"
                  onClick={closeAll}
                  className="py-2.5 px-3 rounded-lg border border-slate-200 text-center text-sm font-semibold text-slate-700"
                >
                  Sign In
                </Link>
              )}
              <Link
                href="/jobs"
                onClick={closeAll}
                className="py-2.5 px-3 rounded-lg bg-slate-900 text-white text-center text-sm font-semibold"
              >
                Find Jobs
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
