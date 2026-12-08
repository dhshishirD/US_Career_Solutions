'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  FileText,
  Download,
  Eye,
  Search,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { US_RESUME_TEMPLATES } from '@/lib/us-resume-templates';
import StarterPackAlertCard from '@/components/StarterPackAlertCard';
import NativeAdSlot from '@/components/NativeAdSlot';
import { trackAction } from '@/lib/track-client';

const CATEGORIES = [
  'All',
  'Tech & Remote',
  'Academic & GRA/PhD',
  'Healthcare & Nursing',
  'Business & Finance',
  'F-1 / New Grad',
] as const;

export default function ResumeTemplatesClient() {
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return US_RESUME_TEMPLATES.filter((t) => {
      const matchCat = category === 'All' || t.category === category;
      const matchQuery =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.atsSystems.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5" />
              Free US Resume &amp; CV Library (2026)
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              10 Best-Searched US Styled CV &amp; Resume Samples (.docx)
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Preview real US-standard single-column formats and download editable Microsoft Word (
              <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">.docx</code>) templates
              free — built for Workday, Greenhouse, university GRA/GTA professors, and US hospital HR.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href="/tools/ats-scanner"
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Scan Your Resume Free
            </Link>
            <Link
              href="/services"
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              1-on-1 CV Rewrite <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Search + Category Pills */}
        <div className="mt-7 pt-6 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  category === cat
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat === 'All' ? `All (${US_RESUME_TEMPLATES.length})` : cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search role, NCLEX, GRA, OPT..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* 10 Template Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((tpl) => (
          <div
            key={tpl.slug}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden"
          >
            {/* Mini US Letter Live Paper Preview */}
            <Link
              href={`/resume-templates/${tpl.slug}`}
              className="block bg-slate-50 border-b border-slate-200 p-4 group"
            >
              <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm text-[9px] leading-snug text-slate-700 space-y-1.5 group-hover:border-blue-300 transition-colors">
                <div className="text-center border-b border-slate-200 pb-1.5">
                  <div className="font-bold text-[10px] text-slate-900 tracking-wide">
                    {tpl.sampleHeader.name}
                  </div>
                  <div className="text-[8.5px] font-semibold text-blue-700 truncate">
                    {tpl.sampleHeader.headline}
                  </div>
                </div>
                <div>
                  <div className="font-bold text-[8px] text-blue-900 uppercase border-b border-blue-900/20 pb-0.5 mb-0.5">
                    Summary
                  </div>
                  <p className="line-clamp-2 text-slate-600">{tpl.summary}</p>
                </div>
                <div>
                  <div className="font-bold text-[8px] text-blue-900 uppercase border-b border-blue-900/20 pb-0.5 mb-0.5">
                    {tpl.experienceHeading}
                  </div>
                  <div className="font-semibold text-slate-800 truncate">
                    {tpl.experiences[0]?.role} — {tpl.experiences[0]?.organization}
                  </div>
                  <p className="line-clamp-2 text-slate-500">
                    • {tpl.experiences[0]?.bullets[0]}
                  </p>
                </div>
                <div className="pt-1 flex items-center justify-between text-[8px] text-slate-400">
                  <span>{tpl.pageFormat}</span>
                  <span className="text-blue-600 font-semibold group-hover:underline">
                    View Full Sample →
                  </span>
                </div>
              </div>
            </Link>

            {/* Card Info & Actions */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold">
                    {tpl.category}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold">
                    <CheckCircle2 className="w-3 h-3" />
                    {tpl.atsSystems}
                  </span>
                </div>

                <h2 className="text-base font-bold text-slate-900 leading-snug">
                  <Link href={`/resume-templates/${tpl.slug}`} className="hover:text-blue-700">
                    {tpl.title}
                  </Link>
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">{tpl.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <Link
                  href={`/resume-templates/${tpl.slug}`}
                  className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Preview Sample
                </Link>
                <a
                  href={`/api/resume-templates/${tpl.slug}`}
                  onClick={() => trackAction('resume_template_download', `/resume-templates/${tpl.slug}`)}
                  className="px-3 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  Free .docx
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Starter Pack + Weekly Alerts */}
      <StarterPackAlertCard defaultTrack="GRA/GTA Scholarships" />

      <NativeAdSlot />
    </div>
  );
}
