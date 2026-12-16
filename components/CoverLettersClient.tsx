'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Mail,
  Download,
  Eye,
  Search,
  Copy,
  Check,
  X,
  ExternalLink,
  Sparkles,
  FileText,
} from 'lucide-react';
import { US_COVER_LETTERS, UsCoverLetterTemplate } from '@/lib/cover-letters-data';
import UsCoverLetterSheet from '@/components/UsCoverLetterSheet';
import { trackAction } from '@/lib/track-client';

const CATEGORIES = [
  'All',
  'Job & Visa Track',
  'Academic & Scholarship',
  'Immigration Support',
] as const;

export default function CoverLettersClient() {
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [quickPreview, setQuickPreview] = useState<UsCoverLetterTemplate | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return US_COVER_LETTERS.filter((c) => {
      const matchCat = category === 'All' || c.category === category;
      const matchQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.toneTag.toLowerCase().includes(q) ||
        c.keywords.some((k) => k.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [category, query]);

  const copyLetterText = (cl: UsCoverLetterTemplate) => {
    const full = [
      cl.senderHeader.name,
      cl.senderHeader.contactLine,
      '',
      cl.dateLine,
      '',
      ...cl.recipientBlock,
      '',
      `Subject: ${cl.subjectLine}`,
      '',
      cl.salutation,
      '',
      ...cl.paragraphs,
      '',
      cl.closing,
      cl.signatureName,
    ].join('\n');
    navigator.clipboard.writeText(full);
    setCopiedSlug(cl.slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold uppercase tracking-wider">
              <Mail className="w-3.5 h-3.5" />
              US Cover Letters &amp; Application Letters ({US_COVER_LETTERS.length} Templates)
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Free US Cover Letters &amp; Application Letter Templates (.docx &amp; .txt)
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Download US Letter Word (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">.docx</code>) or
              plain-text (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">.txt</code>) letters for
              US tech jobs, Remote USD (W-8BEN), Schedule A Nursing, H-2A/H-2B trades, GRA/GTA professors, SOPs, and EB-2 NIW petitions.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href="/tools/outreach-gen"
              className="px-4 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              AI Outreach Generator
            </Link>
            <Link
              href="/resume-templates"
              className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-blue-600" />
              US CV Library
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search (e.g. W-8BEN, GRA, RN, H-2A)..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((cl) => (
          <div
            key={cl.slug}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold">
                  {cl.category}
                </span>
                <span className="text-[11px] font-medium text-slate-500">{cl.toneTag}</span>
              </div>

              <h2 className="text-base font-extrabold text-slate-900 leading-snug">
                {cl.title}
              </h2>

              <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                {cl.description}
              </p>

              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-[11px] text-slate-600 space-y-1">
                <div className="font-semibold text-slate-800 truncate">{cl.subjectLine}</div>
                <p className="line-clamp-2 text-slate-500">{cl.paragraphs[0]}</p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setQuickPreview(cl)}
                className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center gap-1"
              >
                <Eye className="w-3.5 h-3.5" />
                Preview
              </button>
              <a
                href={`/api/cover-letters/${cl.slug}`}
                onClick={() => trackAction('cover_letter_download', `/cover-letters/${cl.slug}`)}
                className="px-3 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold inline-flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                .docx
              </a>
              <button
                type="button"
                onClick={() => copyLetterText(cl)}
                className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center gap-1"
              >
                {copiedSlug === cl.slug ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
              <Link
                href={`/cover-letters/${cl.slug}`}
                className="ml-auto text-xs font-semibold text-indigo-700 hover:underline inline-flex items-center gap-1"
              >
                Full Page <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Preview Modal */}
      {quickPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${quickPreview.title}`}
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setQuickPreview(null)}
        >
          <div
            className="bg-slate-50 rounded-3xl border border-slate-200 max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-indigo-900 text-white text-[10px] font-bold">
                    {quickPreview.category}
                  </span>
                  <span className="text-xs text-slate-500">{quickPreview.toneTag}</span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">
                  {quickPreview.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`/api/cover-letters/${quickPreview.slug}`}
                  className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download .docx
                </a>
                <a
                  href={`/api/cover-letters/${quickPreview.slug}?format=txt`}
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold"
                >
                  .txt
                </a>
                <Link
                  href={`/cover-letters/${quickPreview.slug}`}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  Full Page <ExternalLink className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setQuickPreview(null)}
                  className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600"
                  aria-label="Close preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto bg-slate-100/80">
              <UsCoverLetterSheet letter={quickPreview} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
