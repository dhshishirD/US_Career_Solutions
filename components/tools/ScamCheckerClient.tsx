'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldAlert, CheckCircle2, AlertTriangle, ExternalLink } from 'lucide-react';

type CheckItem = {
  id: string;
  label: string;
  severity: 'critical' | 'warning';
  note: string;
};

const RED_FLAGS: CheckItem[] = [
  {
    id: 'upfront_fee',
    label: 'They ask for money for an H-1B/H-2A/H-2B visa, interview slot, or "registration fee"',
    severity: 'critical',
    note: 'Under US law, employers—not workers—must pay required H-1B/PERM/H-2A/H-2B petition and legal fees.',
  },
  {
    id: 'free_email',
    label: 'The recruiter contacts you only from @gmail.com, @yahoo.com, or personal WhatsApp/Telegram',
    severity: 'critical',
    note: 'Legitimate US employers use official company domains and ATS portals (Workday, Greenhouse, Lever).',
  },
  {
    id: 'guaranteed_visa',
    label: 'They promise a "100% guaranteed US visa" or "no interview required" job offer',
    severity: 'critical',
    note: 'Only a US consular officer or USCIS can approve a visa; no employer or agent can guarantee approval.',
  },
  {
    id: 'crypto_wire',
    label: 'They ask for payment via crypto, gift cards, Western Union, or personal mobile wallet',
    severity: 'critical',
    note: 'Irreversible payment methods are a classic hallmark of overseas recruitment scams.',
  },
  {
    id: 'no_ats',
    label: 'The job is NOT listed on the employer’s official careers website',
    severity: 'warning',
    note: 'Always verify that the role ID exists directly on the hospital, university, or company career page.',
  },
  {
    id: 'no_interview',
    label: 'You received an "offer letter" after a text-only chat or without a live video interview',
    severity: 'warning',
    note: 'US employers conduct structured live technical/clinical interviews before issuing any offer.',
  },
];

export default function ScamCheckerClient() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const criticalCount = RED_FLAGS.filter((f) => f.severity === 'critical' && checked[f.id]).length;
  const warningCount = RED_FLAGS.filter((f) => f.severity === 'warning' && checked[f.id]).length;

  const verdict =
    criticalCount > 0
      ? {
          level: 'High Scam Risk — Do Not Pay or Share Documents',
          tone: 'border-rose-200 bg-rose-50 text-rose-900',
          desc: 'One or more critical red flags were triggered. Stop communication and do not send money, passport scans, or bank details.',
        }
      : warningCount > 0
      ? {
          level: 'Caution — Verify Directly on Official Employer Portal',
          tone: 'border-amber-200 bg-amber-50 text-amber-900',
          desc: 'Confirm the job posting directly on the company’s official website and check their H-1B LCA history before proceeding.',
        }
      : {
          level: 'No Red Flags Selected Yet',
          tone: 'border-slate-200 bg-slate-50 text-slate-900',
          desc: 'Check any warning signs that match the job offer or recruiter message you received.',
        };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Branded Executive Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-[#0f172a] to-blue-950 text-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-800">
        <div className="inline-flex items-center gap-1.5 bg-rose-500/15 border border-rose-400/30 text-rose-200 px-3 py-1 rounded-full text-xs font-semibold mb-3">
          <ShieldAlert className="w-3.5 h-3.5 text-rose-300" />
          Applicant Safety &amp; Fraud Verification Tool
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
          How to Check If a US Job Offer Is Legit or Fake
        </h1>
        <p className="text-sm sm:text-base text-slate-200 mt-2.5 leading-relaxed">
          Audit any US job offer letter, overseas recruiting agency, or H-1B / H-2A / H-2B visa message in 30 seconds before sharing passport documents or paying any fee.
        </p>
      </div>

      {/* Verdict Box */}
      <div className={`rounded-2xl border p-5 sm:p-6 space-y-1.5 ${verdict.tone}`}>
        <div className="flex items-center gap-2 text-base font-bold">
          {criticalCount > 0 ? (
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          )}
          <span>{verdict.level}</span>
        </div>
        <p className="text-xs sm:text-sm leading-relaxed opacity-90">{verdict.desc}</p>
      </div>

      {/* Checklist */}
      <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 shadow-sm">
        {RED_FLAGS.map((flag) => {
          const isChecked = !!checked[flag.id];
          return (
            <label
              key={flag.id}
              className="flex items-start gap-3.5 p-4 sm:p-5 cursor-pointer hover:bg-slate-50/70 transition-colors"
            >
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => toggle(flag.id)}
                className="mt-1 w-4 h-4 rounded border-slate-300 text-slate-900 shrink-0"
              />
              <div className="space-y-1">
                <div className="text-sm font-semibold text-slate-900">{flag.label}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{flag.note}</p>
              </div>
            </label>
          );
        })}
      </div>

      {/* Official Verification Links */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'How to check if a job offer or offer letter is legit or fake?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Verify four signals: (1) the email comes from the company’s real corporate domain (not Gmail/Yahoo/WhatsApp), (2) you had a live video/voice interview, (3) no upfront payment is requested for visa processing, training, or equipment, and (4) the employer’s H-1B/H-2A/H-2B sponsorship record appears on official US DOL FLAG or USCIS databases.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Do legitimate US employers ever charge a fee for a visa or offer letter?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'No. Under US federal law, H-1B, H-2A, and H-2B petition filing fees must be paid by the sponsoring employer—any recruiter asking for bKash, wire, crypto, or gift cards for an offer letter is running a scam.',
                  },
                },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'HowTo',
              name: 'How to Check If a US Job Offer Is Legit or Fake',
              step: [
                {
                  '@type': 'HowToStep',
                  name: 'Verify the sender corporate domain',
                  text: 'Confirm the email comes from the employer’s official domain rather than @gmail.com, @yahoo.com, or WhatsApp.',
                },
                {
                  '@type': 'HowToStep',
                  name: 'Confirm the role on the official careers portal',
                  text: 'Search the job title or requisition ID directly on the company’s official website.',
                },
                {
                  '@type': 'HowToStep',
                  name: 'Check DOL / USCIS sponsorship history',
                  text: 'Verify prior H-1B, H-2A, or H-2B filings on the US DOL FLAG portal or USCIS H-1B Employer Data Hub.',
                },
                {
                  '@type': 'HowToStep',
                  name: 'Enforce the zero-fee rule',
                  text: 'Reject any offer asking for upfront visa, registration, or training fees—US law requires employers to pay petition fees.',
                },
              ],
            }),
          }}
        />
        <h2 className="text-base font-bold text-[#0F172A]">
          How to Check If a Job Offer Letter Is Genuine or Fake
        </h2>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          If you are wondering <strong>how to check if a job offer is legit</strong> or <strong>how to check if an offer letter is real or fake</strong>, never rely on a PDF logo alone. Cross-check the company domain in our{' '}
          <Link href="/tools/visa-checker" className="text-blue-700 font-semibold hover:underline">
            H-1B Sponsor Checker
          </Link>{' '}
          and official US government portals below:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <Link
            href="/tools/visa-checker"
            className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-600 font-semibold text-slate-900 flex items-center justify-between"
          >
            <span>Check Sponsor History</span>
            <span>→</span>
          </Link>
          <a
            href="https://flag.dol.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-600 font-semibold text-slate-900 flex items-center justify-between"
          >
            <span>US DOL FLAG Portal</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-600" />
          </a>
          <a
            href="https://www.uscis.gov/scams-fraud-and-misconduct/avoid-scams/common-scams"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-600 font-semibold text-slate-900 flex items-center justify-between"
          >
            <span>USCIS Scam Alerts</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-600" />
          </a>
        </div>
      </div>
    </div>
  );
}
