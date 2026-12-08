import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-50 text-slate-600 border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pb-10">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <img
                src="/icon.svg"
                alt="US Career Solutions"
                width={28}
                height={28}
                className="w-7 h-7 rounded-lg border border-slate-200 object-cover"
              />
              <span className="text-base font-bold text-slate-900 tracking-tight">
                US<span className="text-blue-600">Career</span>Solutions
              </span>
            </Link>
            <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
              Verified US visa-sponsored jobs, remote USD contractor roles, fully funded university scholarships, and practical career tools.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-slate-500">
              <a
                href="https://wa.me/8801981505761?text=Hi%20US%20Career%20Solutions%2C%20I%20need%20assistance"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900 transition-colors"
              >
                WhatsApp Support
              </a>
              <span className="text-slate-300">·</span>
              <a
                href="https://t.me/usacareeroppurtunity"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900 transition-colors"
              >
                Telegram
              </a>
              <span className="text-slate-300">·</span>
              <a
                href="https://www.facebook.com/profile.php?id=61573335766965"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900 transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Jobs & Directories */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-3">
              Jobs &amp; Directories
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/jobs" className="hover:text-slate-900 transition-colors">
                  All US &amp; Remote Jobs
                </Link>
              </li>
              <li>
                <Link href="/jobs/cap-exempt-directory" className="hover:text-slate-900 transition-colors">
                  Cap-Exempt H-1B
                </Link>
              </li>
              <li>
                <Link href="/jobs/nursing-schedule-a-directory" className="hover:text-slate-900 transition-colors">
                  Nursing Schedule A
                </Link>
              </li>
              <li>
                <Link href="/jobs/seasonal-h2-directory" className="hover:text-slate-900 transition-colors">
                  H-2A / H-2B Seasonal
                </Link>
              </li>
              <li>
                <Link href="/landing/us-remote-jobs-w8ben" className="hover:text-slate-900 transition-colors">
                  US Remote (W-8BEN)
                </Link>
              </li>
              <li>
                <Link href="/jobs/states" className="hover:text-slate-900 transition-colors">
                  50-State Salary Radar
                </Link>
              </li>
            </ul>
          </div>

          {/* Scholarships & Guides */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-3">
              Scholarships &amp; Guides
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/scholarships" className="hover:text-slate-900 transition-colors">
                  USA Scholarships &amp; GRA/GTA
                </Link>
              </li>
              <li>
                <Link href="/scholarships/fee-waiver-directory" className="hover:text-slate-900 transition-colors">
                  Application Fee Waivers
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-slate-900 transition-colors">
                  Career &amp; Visa Guides
                </Link>
              </li>
              <li>
                <Link href="/community" className="hover:text-slate-900 transition-colors">
                  Community &amp; Peer Feed
                </Link>
              </li>
              <li>
                <Link href="/talent" className="hover:text-slate-900 transition-colors">
                  Talent Board
                </Link>
              </li>
              <li>
                <Link href="/recruiters" className="hover:text-slate-900 transition-colors">
                  For Recruiters
                </Link>
              </li>
            </ul>
          </div>

          {/* Tools & Services */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-3">
              Tools &amp; Services
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/tools" className="hover:text-slate-900 transition-colors">
                  All Free Tools
                </Link>
              </li>
              <li>
                <Link href="/tools/ats-scanner" className="hover:text-slate-900 transition-colors">
                  ATS Resume Scanner
                </Link>
              </li>
              <li>
                <Link href="/tools/salary-tax-calculator" className="hover:text-slate-900 transition-colors">
                  Salary &amp; Tax Calculator
                </Link>
              </li>
              <li>
                <Link href="/tools/visa-checker" className="hover:text-slate-900 transition-colors">
                  Visa Sponsor Checker
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-slate-900 transition-colors">
                  1-on-1 Career Services
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-slate-900 transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} US Career Solutions. Independent career &amp; scholarship platform.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/about" className="hover:text-slate-900 transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-slate-900 transition-colors">
              Contact
            </Link>
            <Link href="/disclaimer" className="hover:text-slate-900 transition-colors">
              Disclaimer
            </Link>
            <Link href="/privacy" className="hover:text-slate-900 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-slate-900 transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
