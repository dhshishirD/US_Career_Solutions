import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#0284C7] text-white border-t border-[#1E40AF] mt-auto print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 pb-12">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <img
                src="/icon.svg"
                alt="US Career Solutions"
                width={30}
                height={30}
                className="w-7.5 h-7.5 rounded-lg border border-white/20 object-cover bg-[#0F172A]"
              />
              <span className="text-base font-bold text-white tracking-tight">
                US<span className="text-[#FCD34D]">Career</span>Solutions
              </span>
            </Link>
            <p className="text-sm text-blue-100 max-w-sm leading-relaxed">
              Verified US visa-sponsored jobs, remote USD contractor roles, fully funded university scholarships, US Letter resume templates, and practical career tools.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-blue-100">
              <a
                href="https://wa.me/8801981505761?text=Hi%20US%20Career%20Solutions%2C%20I%20need%20assistance"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FCD34D] transition-colors"
              >
                WhatsApp Support
              </a>
              <span className="text-blue-300/60">·</span>
              <a
                href="https://t.me/usacareeroppurtunity"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FCD34D] transition-colors"
              >
                Telegram
              </a>
              <span className="text-blue-300/60">·</span>
              <a
                href="https://www.facebook.com/profile.php?id=61573335766965"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FCD34D] transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Jobs & Directories */}
          <div>
            <h4 className="text-xs font-semibold text-[#FCD34D] uppercase tracking-wider mb-3.5">
              Jobs &amp; Directories
            </h4>
            <ul className="space-y-2.5 text-sm text-blue-100">
              <li>
                <Link href="/jobs" className="hover:text-white transition-colors">
                  All US &amp; Remote Jobs
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-white transition-colors">
                  Top 200 US Employers
                </Link>
              </li>
              <li>
                <Link href="/jobs/cap-exempt-directory" className="hover:text-white transition-colors">
                  Cap-Exempt H-1B
                </Link>
              </li>
              <li>
                <Link href="/jobs/nursing-schedule-a-directory" className="hover:text-white transition-colors">
                  Nursing Schedule A
                </Link>
              </li>
              <li>
                <Link href="/jobs/seasonal-h2-directory" className="hover:text-white transition-colors">
                  H-2A / H-2B Seasonal
                </Link>
              </li>
              <li>
                <Link href="/landing/us-remote-jobs-w8ben" className="hover:text-white transition-colors">
                  US Remote (W-8BEN)
                </Link>
              </li>
              <li>
                <Link href="/jobs/states" className="hover:text-white transition-colors">
                  50-State Salary Radar
                </Link>
              </li>
            </ul>
          </div>

          {/* CVs & Letters */}
          <div>
            <h4 className="text-xs font-semibold text-[#FCD34D] uppercase tracking-wider mb-3.5">
              CVs &amp; Letters
            </h4>
            <ul className="space-y-2.5 text-sm text-blue-100">
              <li>
                <Link href="/resume-templates" className="hover:text-white transition-colors">
                  43 US Letter CV Templates
                </Link>
              </li>
              <li>
                <Link href="/cover-letters" className="hover:text-white transition-colors">
                  10 Cover &amp; App Letters
                </Link>
              </li>
              <li>
                <Link href="/tools/ats-scanner" className="hover:text-white transition-colors">
                  ATS Resume Scanner
                </Link>
              </li>
              <li>
                <Link href="/tools/outreach-gen" className="hover:text-white transition-colors">
                  Outreach Generator
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Message Us on WhatsApp
                </Link>
              </li>
            </ul>
          </div>

          {/* Scholarships & Guides */}
          <div>
            <h4 className="text-xs font-semibold text-[#FCD34D] uppercase tracking-wider mb-3.5">
              Scholarships &amp; Guides
            </h4>
            <ul className="space-y-2.5 text-sm text-blue-100">
              <li>
                <Link href="/scholarships" className="hover:text-white transition-colors">
                  USA Scholarships &amp; GRA/GTA
                </Link>
              </li>
              <li>
                <Link href="/scholarships/fee-waiver-directory" className="hover:text-white transition-colors">
                  Application Fee Waivers
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-white transition-colors">
                  Career &amp; Visa Guides
                </Link>
              </li>
              <li>
                <Link href="/community" className="hover:text-white transition-colors">
                  Community &amp; Peer Feed
                </Link>
              </li>
              <li>
                <Link href="/talent" rel="nofollow" className="hover:text-white transition-colors">
                  Talent Board
                </Link>
              </li>
              <li>
                <Link href="/recruiters" rel="nofollow" className="hover:text-white transition-colors">
                  For Recruiters
                </Link>
              </li>
            </ul>
          </div>

          {/* Tools & Plans */}
          <div>
            <h4 className="text-xs font-semibold text-[#FCD34D] uppercase tracking-wider mb-3.5">
              Tools &amp; Plans
            </h4>
            <ul className="space-y-2.5 text-sm text-blue-100">
              <li>
                <Link href="/tools" className="hover:text-white transition-colors">
                  All 14 Free Tools
                </Link>
              </li>
              <li>
                <Link href="/tools/salary-tax-calculator" className="hover:text-white transition-colors">
                  Salary &amp; Tax Calculator
                </Link>
              </li>
              <li>
                <Link href="/tools/lca-salary-search" className="hover:text-white transition-colors">
                  H-1B LCA Salary Search
                </Link>
              </li>
              <li>
                <Link href="/tools/w8ben-validator" className="hover:text-white transition-colors">
                  W-8BEN Tax Validator
                </Link>
              </li>
              <li>
                <Link href="/tools/opt-grace-period-calculator" className="hover:text-white transition-colors">
                  OPT Grace Period Calculator
                </Link>
              </li>
              <li>
                <Link href="/tools/j1-waiver-advisor" className="hover:text-white transition-colors">
                  J-1 Waiver Advisor
                </Link>
              </li>
              <li>
                <Link href="/tools/state-tax-compare" className="hover:text-white transition-colors">
                  US State Tax Compare
                </Link>
              </li>
              <li>
                <Link href="/tools/visa-checker" className="hover:text-white transition-colors">
                  Visa Sponsor Checker
                </Link>
              </li>
              <li>
                <Link href="/tools/eb2-niw-evaluator" className="hover:text-white transition-colors">
                  EB-2 NIW Evaluator
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-100">
          <p>© {new Date().getFullYear()} US Career Solutions. Independent career &amp; scholarship platform.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/about" className="hover:text-[#FCD34D] transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-[#FCD34D] transition-colors">
              Contact
            </Link>
            <Link href="/disclaimer" className="hover:text-[#FCD34D] transition-colors">
              Disclaimer
            </Link>
            <Link href="/privacy" className="hover:text-[#FCD34D] transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[#FCD34D] transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
