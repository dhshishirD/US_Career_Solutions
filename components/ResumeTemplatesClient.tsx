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
import UsResumeSheet from '@/components/UsResumeSheet';
import StarterPackAlertCard from '@/components/StarterPackAlertCard';
import NativeAdSlot from '@/components/NativeAdSlot';
import { trackAction } from '@/lib/track-client';

const CATEGORIES = [
  'All',
  'Tech & Remote',
  'Academic & GRA/PhD',
  'Creative & Photo',
  'Healthcare & Nursing',
  'Business & Finance',
  'Engineering & Ops',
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
        t.styleTag.toLowerCase().includes(q) ||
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
              Free US Resume &amp; CV Library ({US_RESUME_TEMPLATES.length} Styles)
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              {US_RESUME_TEMPLATES.length} Best-Searched US Styled CV &amp; Resume Formats (.docx &amp; PDF)
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Choose from Classic ATS, Smart 2-Column Creative, Optional-Photo, Navy Executive Band,
              Clinical Teal, and Ivy-League Academic Serif styles — preview free and download as
              editable Word (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">.docx</code>) or
              print-ready <strong>PDF</strong>.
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
        <div className="mt-7 pt-6 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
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

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search role, photo, creative, NCLEX, GRA..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Template Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((tpl) => (
          <div
            key={tpl.slug}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden"
          >
            {/* Distinct Mini Visual Preview */}
            <Link
              href={`/resume-templates/${tpl.slug}`}
              className="block bg-slate-100/80 border-b border-slate-200 p-4 group"
            >
              <UsResumeSheet template={tpl} mini />
              <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500 px-0.5">
                <span>{tpl.pageFormat}</span>
                <span className="text-blue-700 font-semibold group-hover:underline">
                  Preview &amp; Save PDF →
                </span>
              </div>
            </Link>

            {/* Card Info & Actions */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-bold">
                    {tpl.styleTag}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold">
                    {tpl.category}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold">
                    <CheckCircle2 className="w-3 h-3" />
                    {tpl.atsSystems.split(' · ')[0]}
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
                  Preview / PDF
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

      {/* US Resume Format & ATS FAQ (SEO) */}
      <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-sm space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            US Resume Format &amp; American CV FAQ (2026)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Everything international and US applicants need to know before applying to USA jobs or universities.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">What is the standard US resume format?</h3>
            <p>
              A standard US resume uses <strong>US Letter (8.5&quot; × 11&quot;)</strong> paper, reverse-chronological
              experience, quantified impact bullets, and <strong>no photo, date of birth, marital status, or ID numbers</strong>.
              Most professionals keep it to 1 page (2 pages for 10+ years or academic CVs).
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">Should I download .docx or PDF for USA jobs?</h3>
            <p>
              Every template here gives you both. Use <strong>.docx</strong> when an employer portal asks for an editable
              Word file (or when tailoring keywords in Microsoft Word / Google Docs), and export a clean{' '}
              <strong>PDF</strong> when emailing recruiters or professors directly.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">What is the difference between a US Resume and an Academic CV?</h3>
            <p>
              For US corporate, tech, nursing, and remote roles, submit a 1-page <strong>US Resume</strong>. For MS/PhD
              admissions, GRA/GTA assistantships, or Postdoc roles, submit a 2–3 page{' '}
              <strong>Academic CV</strong> listing research, publications, and teaching.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">When should I use a resume with a photo?</h3>
            <p>
              For large US corporate portals (Workday, Greenhouse, iCIMS), always use a photo-free ATS layout. For
              client-facing creative/marketing portfolios or international remote startups, our{' '}
              <strong>With Photo · Smart</strong> templates give a clean optional headshot layout.
            </p>
          </div>
        </div>
      </section>

      <NativeAdSlot />
    </div>
  );
}
