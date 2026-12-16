import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import AdSlot from '@/components/AdSlot';
import { 
  Calculator, 
  FileText, 
  Compass, 
  Award, 
  Clock, 
  DollarSign, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  Search,
  CheckCircle2
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Free US Visa, Salary & Immigration Compliance Tools (2026)',
  description: 'Access our suite of 14 free statutory immigration diagnostic tools: J-1 2-Year Rule Waiver Advisor, US Paycheck & Tax Calculator, ATS Resume Scanner, EB-2 NIW Evaluator, W-8BEN Validator, and LCA Prevailing Wage Search.',
  alternates: {
    canonical: 'https://www.uscareersolutions.online/tools',
  },
  openGraph: {
    title: 'Free US Visa, Salary & Immigration Compliance Tools | US Career Solutions',
    description: 'Statutory immigration calculators, waiver advisors, and ATS scanners for international professionals.',
    url: 'https://www.uscareersolutions.online/tools',
    siteName: 'US Career Solutions',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free US Visa, Salary & Immigration Compliance Tools (2026)',
    description: 'H-1B sponsor checker, US salary tax calculator, EB-1A/EB-2 NIW evaluators, and ATS scanner.',
  },
};

const TOOLS = [
  {
    title: 'EB-1A & O-1A Extraordinary Ability Scorer',
    path: '/tools/eb1a-o1-evaluator',
    badge: '8 CFR § 204.5(h)',
    badgeColor: 'bg-amber-500/10 text-amber-700 border-amber-500/20',
    description: '10-criterion diagnostic engine built on 8 CFR § 204.5(h)(3) & § 214.2(o). Audit Kazarian two-step merits risk and export a 1-click legal action filing memo.',
    icon: Award,
    iconBg: 'bg-amber-500/10 text-amber-700 border-amber-500/20',
    features: ['10-Prong Evidentiary Wizard', 'Kazarian Step 2 Merits Audit', 'RFE Vulnerability Scorer', '1-Click Statutory Filing Memo']
  },
  {
    title: 'USCIS Service Center Processing Times Hub',
    path: '/tools/processing-times',
    badge: 'LIVE BENCHMARKS (2026)',
    badgeColor: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    description: 'Track official adjudication times across Texas (SRC), Nebraska (LIN), California (WAC), and Vermont (EAC) service centers for H-1B, O-1, EB-2, and OPT.',
    icon: Clock,
    iconBg: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    features: ['Texas vs. Nebraska Benchmarks', '15-Business-Day Premium Clock Guide', 'Automatic 180/240 Day Extension Rules', 'Outside Normal Processing e-Request Guide']
  },
  {
    title: 'J-1 Visa 2-Year Rule (212e) Waiver Advisor',
    path: '/tools/j1-waiver-advisor',
    badge: 'INA § 212(e) WAIVER',
    badgeColor: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20',
    description: 'Diagnose whether INA § 212(e) applies to your DS-2019, evaluate all 5 waiver bases (No Objection, IGA, Conrad 30), and generate a Form DS-3035 filing plan.',
    icon: Compass,
    iconBg: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20',
    features: ['DS-2019 Skills List Checker', '5-Way Waiver Comparator', '50-State Conrad 30 Directory', '1-Click Action Memo']
  },
  {
    title: 'U.S. Paycheck & State Tax Calculator',
    path: '/tools/salary-tax-calculator',
    badge: 'IRC § 1441 COMPLIANT',
    badgeColor: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    description: 'Calculate net take-home pay across all 50 states with Federal, FICA, State, and Form W-8BEN 0% international contractor tax treaty withholding.',
    icon: Calculator,
    iconBg: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    features: ['50-State Income Tax Schedules', 'W-8BEN Treaty Rates', 'FICA & Medicare Breakdown', 'Net Take-Home Estimator']
  },
  {
    title: 'AI ATS Resume Compatibility Scanner',
    path: '/tools/ats-scanner',
    badge: '100% FREE AI CHECKER',
    badgeColor: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
    description: 'Scan your resume against real US job descriptions to beat Workday, Taleo, and Greenhouse recruiter filters with instant match scoring.',
    icon: FileText,
    iconBg: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
    features: ['Keyword Density Analysis', 'Section Header Audit', '1-Page US Standard Check', 'Formatting Error Detector']
  },
  {
    title: 'EB-2 NIW Green Card Evaluator',
    path: '/tools/eb2-niw-evaluator',
    badge: 'USCIS DHANASAR TEST',
    badgeColor: 'bg-amber-500/10 text-amber-700 border-amber-500/20',
    description: 'Evaluate your profile against the 3 Dhanasar prongs for direct self-petition Green Card without employer sponsorship or PERM certification.',
    icon: Award,
    iconBg: 'bg-amber-500/10 text-amber-700 border-amber-500/20',
    features: ['Dhanasar 3-Prong Scorer', 'Substantial Merit Checker', 'National Importance Rating', 'Self-Petition Readiness Score']
  },
  {
    title: 'STEM OPT 60-Day Grace Period Calculator',
    path: '/tools/opt-grace-period-calculator',
    badge: '8 CFR § 214.2(f) VERIFIED',
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    description: 'Track cumulative unemployment days (90/150 day limits), Form I-983 filing deadlines, and H-1B Cap-Gap extension timelines with zero status violations.',
    icon: Clock,
    iconBg: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    features: ['Unemployment Day Counter', 'Cap-Gap Extension Clock', 'Form I-983 Milestone Alerts', 'Status Violation Shield']
  },
  {
    title: 'DOL LCA Prevailing Wage & Salary Explorer',
    path: '/tools/lca-salary-search',
    badge: 'CERTIFIED DOL DATA',
    badgeColor: 'bg-rose-500/10 text-rose-600 border-rose-500/20',
    description: 'Search official Department of Labor prevailing wages across 50 states for H-1B, H-2A, H-2B, and EB-3 direct-hire employer filings.',
    icon: DollarSign,
    iconBg: 'bg-rose-500/10 text-rose-600 border-rose-500/20',
    features: ['OEWS Level 1-4 Wage Schedules', 'State AEWR Farm Benchmarks', 'H-1B Wage Compliance Check', 'Direct Sponsor Transparency']
  },
  {
    title: 'IRS Form W-8BEN Treaty & Payout Validator',
    path: '/tools/w8ben-validator',
    badge: 'IRS FORM W-8BEN',
    badgeColor: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20',
    description: 'Verify 0% US tax withholding eligibility, tax treaty articles by country, and Wise/Deel remote USD payout compliance.',
    icon: ShieldCheck,
    iconBg: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20',
    features: ['Country Tax Treaty Lookup', '0% Withholding Check', 'Contractor Compliance Guide', 'Invoice Readiness']
  },
  {
    title: 'H-1B & Cap-Exempt Sponsor Checker',
    path: '/tools/visa-checker',
    badge: 'SPONSOR VERIFIER',
    badgeColor: 'bg-blue-500/10 text-blue-700 border-blue-500/20',
    description: 'Check whether a US employer has historical H-1B filings or qualifies as a Cap-Exempt hospital or university sponsor.',
    icon: Search,
    iconBg: 'bg-blue-500/10 text-blue-700 border-blue-500/20',
    features: ['Cap-Exempt Classification', 'Historical LCA Volume', 'Approval Rate Benchmark', 'Direct ATS Links']
  },
  {
    title: '50-State Take-Home & Cost Comparison',
    path: '/tools/state-tax-compare',
    badge: '50-STATE DATA',
    badgeColor: 'bg-indigo-500/10 text-indigo-700 border-indigo-500/20',
    description: 'Compare net salary after state income tax and living costs across California, Texas, New York, Washington, and more.',
    icon: Calculator,
    iconBg: 'bg-indigo-500/10 text-indigo-700 border-indigo-500/20',
    features: ['Side-by-Side State Tax', 'No-Income-Tax States', 'Net Monthly Take-Home', 'Offer Comparison']
  },
  {
    title: 'Recruiter & Professor Outreach Generator',
    path: '/tools/outreach-gen',
    badge: 'EMAIL SCRIPTS',
    badgeColor: 'bg-purple-500/10 text-purple-700 border-purple-500/20',
    description: 'Generate concise, high-response cold emails for US hiring managers, Cap-Exempt recruiters, and R1 university professors.',
    icon: Sparkles,
    iconBg: 'bg-purple-500/10 text-purple-700 border-purple-500/20',
    features: ['Professor GRA/GTA Pitch', 'Recruiter Follow-Up', 'W-8BEN Contractor Note', 'Under-200-Word Format']
  },
  {
    title: 'US University Funding & Fee Waiver Comparator',
    path: '/tools/compare-universities',
    badge: 'R1 UNIVERSITIES',
    badgeColor: 'bg-sky-500/10 text-sky-700 border-sky-500/20',
    description: 'Compare GRA/GTA stipends, tuition waivers, GRE requirements, and $0 application fee policies across top US universities.',
    icon: Compass,
    iconBg: 'bg-sky-500/10 text-sky-700 border-sky-500/20',
    features: ['Stipend Comparison', 'Tuition Waiver Rules', 'Fee Waiver Policies', 'Priority Deadlines']
  },
  {
    title: 'Graduate Scholarship & Assistantship Predictor',
    path: '/tools/scholarship-predictor',
    badge: 'FUNDING MATCHER',
    badgeColor: 'bg-amber-500/10 text-amber-700 border-amber-500/20',
    description: 'Estimate your competitiveness for funded US Master’s and Ph.D. assistantships based on GPA, test scores, and research output.',
    icon: Award,
    iconBg: 'bg-amber-500/10 text-amber-700 border-amber-500/20',
    features: ['GRA/GTA Readiness Score', 'Target School Tiering', 'Funding Gap Analysis', 'SOP Checklist']
  }
];

export default function ToolsDirectoryPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Official Compliance & Diagnostic Suite
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 mb-6">
            Free US Visa, Salary & <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400">Immigration Tools</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-500 leading-relaxed">
            Statutory calculators, waiver diagnostic wizards, and AI scanners built on official USCIS, Department of Labor (DOL), and IRS regulatory schedules.
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <div 
                key={tool.path}
                className="bg-white border border-slate-200 hover:border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all hover:shadow-2xl hover:shadow-blue-500/5 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-3 rounded-2xl border ${tool.iconBg}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-[10px] font-bold px-3 py-1 rounded-full border ${tool.badgeColor}`}>
                      {tool.badge}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-3">
                    {tool.title}
                  </h2>

                  <p className="text-sm text-slate-500 leading-relaxed mb-6">
                    {tool.description}
                  </p>

                  <div className="space-y-2.5 mb-8 border-t border-slate-200 pt-6">
                    {tool.features.map((f, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={tool.path}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-blue-500/20 transition-all group-hover:scale-[1.02]"
                >
                  <span>Launch Tool Free</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            );
          })}
        </div>

        <AdSlot />

        {/* Verified Data Note */}
        <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 text-center max-w-4xl mx-auto shadow-sm">
          <div className="inline-flex p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 mb-5">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
            Free Career &amp; Immigration Calculators
          </h3>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-6">
            Built directly from public US Department of Labor, IRS, and USCIS schedules so international students and job seekers can benchmark salaries, tax treaties, and timelines without paywalls.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 border-t border-slate-200 pt-6">
            <span className="flex items-center gap-1.5">✓ 20 CFR § 655 Protected</span>
            <span className="flex items-center gap-1.5">✓ IRC § 1441 Compliant</span>
            <span className="flex items-center gap-1.5">✓ USCIS INA § 212(e) Schedules</span>
          </div>
        </div>

      </div>
    </div>
  );
}
