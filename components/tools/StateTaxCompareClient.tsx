'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  ArrowLeftRight, 
  DollarSign, 
  Building2, 
  ShieldCheck, 
  MapPin, 
  Percent, 
  HelpCircle,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  ExternalLink,
  Info
} from 'lucide-react';
import { US_STATES_DATA, StateData } from '@/lib/states-data';

export default function StateTaxComparePage() {
  const statesList = Object.values(US_STATES_DATA);
  const [stateACode, setStateACode] = useState('california');
  const [stateBCode, setStateBCode] = useState('texas');
  const [salaryInput, setSalaryInput] = useState<number>(150000);

  const stateA = US_STATES_DATA[stateACode] || statesList[0];
  const stateB = US_STATES_DATA[stateBCode] || statesList[1];

  // Progressive/Flat State Tax Estimator Helper
  const calculateStateTax = (state: StateData, salary: number) => {
    if (state.code === 'TX' || state.code === 'WA' || state.code === 'FL') {
      return 0;
    }
    if (state.code === 'MA') return salary * 0.05;
    if (state.code === 'IL') return salary * 0.0495;
    if (state.code === 'NC') return salary * 0.045;
    if (state.code === 'GA') return salary * 0.0539;
    if (state.code === 'VA') return salary * 0.055;
    if (state.code === 'NY') return salary * 0.065; // Average state effective
    if (state.code === 'CA') {
      if (salary <= 100000) return salary * 0.06;
      if (salary <= 200000) return salary * 0.082;
      return salary * 0.093;
    }
    return salary * 0.05;
  };

  const calculateFederalTax = (salary: number) => {
    // 2026 Estimated Federal Tax for Single Filer
    if (salary <= 50000) return salary * 0.10;
    if (salary <= 100000) return 4800 + (salary - 50000) * 0.18;
    if (salary <= 200000) return 13800 + (salary - 100000) * 0.23;
    return 36800 + (salary - 200000) * 0.30;
  };

  const calculateFica = (salary: number) => {
    // 6.2% Social Security (capped at ~168k) + 1.45% Medicare
    const ssCap = 168600;
    const ssTax = Math.min(salary, ssCap) * 0.062;
    const medicareTax = salary * 0.0145;
    return ssTax + medicareTax;
  };

  const comparison = useMemo(() => {
    const fedTax = calculateFederalTax(salaryInput);
    const ficaTax = calculateFica(salaryInput);

    const taxA = calculateStateTax(stateA, salaryInput);
    const netA = salaryInput - fedTax - ficaTax - taxA;

    const taxB = calculateStateTax(stateB, salaryInput);
    const netB = salaryInput - fedTax - ficaTax - taxB;

    const netDifference = netB - netA;
    const rentDifferenceAnnual = (parseInt(stateB.stats.medianRent.replace(/[^0-9]/g, '')) - parseInt(stateA.stats.medianRent.replace(/[^0-9]/g, ''))) * 12;
    const totalAdvantageAnnual = (netB - netA) - rentDifferenceAnnual; // positive means state B wins

    return {
      fedTax,
      ficaTax,
      taxA,
      netA,
      monthlyA: netA / 12,
      effectiveRateA: ((fedTax + ficaTax + taxA) / salaryInput * 100).toFixed(1),
      taxB,
      netB,
      monthlyB: netB / 12,
      effectiveRateB: ((fedTax + ficaTax + taxB) / salaryInput * 100).toFixed(1),
      netDifference,
      rentDifferenceAnnual,
      totalAdvantageAnnual,
    };
  }, [stateA, stateB, salaryInput]);

  // WebApplication Schema
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'US State Tax & Relocation Take-Home Pay Comparison Calculator',
    url: 'https://www.uscareersolutions.online/tools/state-tax-compare',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
    description: 'Compare side-by-side net take-home pay, state income tax, housing costs, and H-1B visa sponsors between any two US states.'
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Navigation */}
        <nav className="flex items-center gap-2 text-sm text-slate-600 mb-8 font-medium">
          <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/jobs" className="hover:text-slate-900 transition-colors">Jobs</Link>
          <span>/</span>
          <Link href="/jobs/states" className="hover:text-slate-900 transition-colors">States</Link>
          <span>/</span>
          <span className="text-blue-600">State Tax & Relocation Comparison</span>
        </nav>

        {/* Branded Executive Navy Hero */}
        <div className="bg-gradient-to-br from-slate-900 via-[#0f172a] to-blue-950 text-white rounded-3xl p-6 sm:p-10 mb-8 shadow-sm border border-slate-800">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold mb-4">
              <ArrowLeftRight className="w-3.5 h-3.5 text-blue-300" />
              <span>Interactive US Relocation &amp; State Tax Simulator (2026)</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-3 leading-tight">
              US State Income Tax &amp; Take-Home Salary Comparison Tool
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Compare net take-home pay, state tax rates (e.g., 0% in Texas vs 13.3% in California), median rent, and active H-1B sponsors side by side.
            </p>
          </div>
        </div>

        {/* Controls Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 mb-10 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            {/* State A Select */}
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                State A (Base Location)
              </label>
              <select
                value={stateACode}
                onChange={(e) => setStateACode(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-bold focus:outline-none focus:border-blue-500 transition-colors"
              >
                {statesList.map(s => (
                  <option key={s.slug} value={s.slug}>
                    {s.name} ({s.code}) — {s.stats.stateIncomeTax}
                  </option>
                ))}
              </select>
            </div>

            {/* State B Select */}
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                State B (Comparison Location)
              </label>
              <select
                value={stateBCode}
                onChange={(e) => setStateBCode(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-bold focus:outline-none focus:border-blue-500 transition-colors"
              >
                {statesList.map(s => (
                  <option key={s.slug} value={s.slug}>
                    {s.name} ({s.code}) — {s.stats.stateIncomeTax}
                  </option>
                ))}
              </select>
            </div>

            {/* Annual Salary Input */}
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                Annual Gross Salary ($ USD)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-slate-600 font-bold">$</span>
                <input
                  type="number"
                  step="5000"
                  min="30000"
                  max="1000000"
                  value={salaryInput}
                  onChange={(e) => setSalaryInput(Number(e.target.value) || 0)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-4 py-3 text-slate-900 font-bold focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Result Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {/* Card State A */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-100 text-slate-600">
                  {stateA.code}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">{stateA.name}</h2>
              </div>
              <span 
                className="text-xs font-bold px-3 py-1 rounded-full border"
                style={{ borderColor: `${stateA.badgeColor}40`, color: stateA.badgeColor, backgroundColor: `${stateA.badgeColor}15` }}
              >
                {stateA.stats.h1bApprovalRank}
              </span>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 mb-6">
              <span className="text-xs text-slate-600 font-medium block">Net Annual Take-Home</span>
              <span className="text-3xl sm:text-4xl font-black text-emerald-700">
                ${Math.round(comparison.netA).toLocaleString()}
              </span>
              <span className="text-xs text-slate-600 block mt-1">
                ${Math.round(comparison.monthlyA).toLocaleString()} / month • {comparison.effectiveRateA}% Effective Tax
              </span>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-slate-200">
                <span className="text-slate-600">Estimated State Income Tax</span>
                <span className="font-bold text-rose-600">
                  {comparison.taxA === 0 ? '$0 (Exempt)' : `-$${Math.round(comparison.taxA).toLocaleString()}`}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-200">
                <span className="text-slate-600">Federal Tax + FICA</span>
                <span className="font-bold text-slate-600">
                  -${Math.round(comparison.fedTax + comparison.ficaTax).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-200">
                <span className="text-slate-600">Median Monthly Rent</span>
                <span className="font-bold text-slate-900">{stateA.stats.medianRent}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-600">Top Tech Hub</span>
                <span className="font-bold text-blue-600">{stateA.keyHubs[0]}</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200">
              <Link 
                href={`/jobs/states/${stateA.slug}`}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
              >
                <span>View Full {stateA.name} Visa Guide</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card State B */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-100 text-slate-600">
                  {stateB.code}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">{stateB.name}</h2>
              </div>
              <span 
                className="text-xs font-bold px-3 py-1 rounded-full border"
                style={{ borderColor: `${stateB.badgeColor}40`, color: stateB.badgeColor, backgroundColor: `${stateB.badgeColor}15` }}
              >
                {stateB.stats.h1bApprovalRank}
              </span>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 mb-6">
              <span className="text-xs text-slate-600 font-medium block">Net Annual Take-Home</span>
              <span className="text-3xl sm:text-4xl font-black text-emerald-700">
                ${Math.round(comparison.netB).toLocaleString()}
              </span>
              <span className="text-xs text-slate-600 block mt-1">
                ${Math.round(comparison.monthlyB).toLocaleString()} / month • {comparison.effectiveRateB}% Effective Tax
              </span>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-slate-200">
                <span className="text-slate-600">Estimated State Income Tax</span>
                <span className="font-bold text-rose-600">
                  {comparison.taxB === 0 ? '$0 (Exempt)' : `-$${Math.round(comparison.taxB).toLocaleString()}`}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-200">
                <span className="text-slate-600">Federal Tax + FICA</span>
                <span className="font-bold text-slate-600">
                  -${Math.round(comparison.fedTax + comparison.ficaTax).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-200">
                <span className="text-slate-600">Median Monthly Rent</span>
                <span className="font-bold text-slate-900">{stateB.stats.medianRent}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-600">Top Tech Hub</span>
                <span className="font-bold text-blue-600">{stateB.keyHubs[0]}</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200">
              <Link 
                href={`/jobs/states/${stateB.slug}`}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
              >
                <span>View Full {stateB.name} Visa Guide</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Key Takeaway Verdict Box */}
        <div className="bg-gradient-to-r from-blue-50 via-slate-50 to-indigo-50 border border-blue-500/30 rounded-3xl p-8 mb-12 shadow-xl">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-blue-500/20 text-blue-600 border border-blue-500/30 flex-shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Relocation Financial Verdict</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
                On a <strong className="text-slate-900">${salaryInput.toLocaleString()}</strong> salary, moving from <strong className="text-blue-600">{stateA.name}</strong> to <strong className="text-emerald-700">{stateB.name}</strong> results in:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div>
                  <span className="text-xs text-slate-600 block font-medium">Net Take-Home Difference</span>
                  <span className={`text-lg font-bold ${comparison.netDifference >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                    {comparison.netDifference >= 0 ? `+ $${Math.round(comparison.netDifference).toLocaleString()} / year in ${stateB.name}` : `- $${Math.round(Math.abs(comparison.netDifference)).toLocaleString()} / year in ${stateB.name}`}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-600 block font-medium">Annual Rent Savings</span>
                  <span className={`text-lg font-bold ${comparison.rentDifferenceAnnual <= 0 ? 'text-emerald-700' : 'text-slate-700'}`}>
                    {comparison.rentDifferenceAnnual < 0 ? `Save $${Math.round(Math.abs(comparison.rentDifferenceAnnual)).toLocaleString()} / yr in ${stateB.name}` : `+$${Math.round(comparison.rentDifferenceAnnual).toLocaleString()} / yr higher rent in ${stateB.name}`}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Official Sources & FAQ */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="text-lg font-bold text-slate-900">State Tax &amp; Cost-of-Living Methodology</h2>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            This comparison pairs estimated state income tax rates with federal withholding and local rent benchmarks. For exact federal brackets, see{' '}
            <a href="https://www.irs.gov/filing/federal-income-tax-rates-and-brackets" target="_blank" rel="noopener noreferrer" className="text-[#1D4ED8] font-medium underline">
              IRS Federal Tax Brackets (irs.gov)
            </a>{' '}
            and{' '}
            <a href="https://www.bls.gov/oes/" target="_blank" rel="noopener noreferrer" className="text-[#1D4ED8] font-medium underline">
              BLS Occupational Wage Statistics (bls.gov)
            </a>, or run a full paycheck breakdown in our{' '}
            <Link href="/tools/salary-tax-calculator" className="text-[#1D4ED8] font-semibold underline">
              50-State Salary Tax Calculator
            </Link>.
          </p>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: [
                  {
                    '@type': 'Question',
                    name: 'Which US states have 0% state income tax for tech and healthcare workers?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Texas, Washington, Florida, Nevada, Tennessee, South Dakota, Wyoming, Alaska, and New Hampshire do not levy a state wage income tax, though property and sales taxes still apply.',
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
