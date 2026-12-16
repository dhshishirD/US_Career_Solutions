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
  ChevronDown,
  X,
  ExternalLink,
} from 'lucide-react';
import { US_RESUME_TEMPLATES, UsResumeTemplate } from '@/lib/us-resume-templates';
import UsResumeSheet from '@/components/UsResumeSheet';
import StarterPackAlertCard from '@/components/StarterPackAlertCard';
import NativeAdSlot from '@/components/NativeAdSlot';
import { trackAction } from '@/lib/track-client';

const CATEGORIES = [
  'All',
  'Executive & 2-Page Senior',
  'Tech & Remote',
  'Academic & GRA/PhD',
  'Creative & Photo',
  'Healthcare & Nursing',
  'Education & Teaching',
  'Business & Finance',
  'Legal, HR & Medical',
  'Sales & Customer Service',
  'Engineering & Ops',
  'F-1 / New Grad',
] as const;

const INITIAL_VISIBLE = 9;

export default function ResumeTemplatesClient() {
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const [quickPreview, setQuickPreview] = useState<UsResumeTemplate | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return US_RESUME_TEMPLATES.filter((t) => {
      const matchCat = category === 'All' || t.category === category;
      const matchQuery =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.styleTag.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q)) ||
        t.atsSystems.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  const isFiltering = category !== 'All' || query.trim().length > 0;
  const displayed = isFiltering ? filtered : filtered.slice(0, visibleCount);
  const remaining = Math.max(0, filtered.length - displayed.length);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5" />
              Free US Resume &amp; CV Library ({US_RESUME_TEMPLATES.length} Formats)
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              {US_RESUME_TEMPLATES.length} Free US Resume Templates &amp; American CV Formats (.docx &amp; PDF)
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              ATS-friendly US Letter resumes, Jake&apos;s CS style, USAJOBS federal formats, Creative 2-Column,
              Optional-Photo, and Ivy-League Academic CVs. Hover any card to preview or download editable Word (
              <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">.docx</code>) and{' '}
              <strong>PDF</strong> free.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href="/tools/ats-scanner"
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Free ATS Scanner
            </Link>
            <Link
              href="/services"
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              1-on-1 US CV Rewrite <ArrowRight className="w-3.5 h-3.5" />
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
                onClick={() => {
                  setCategory(cat);
                  setVisibleCount(INITIAL_VISIBLE);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  category === cat
                    ? 'bg-blue-700 text-white border-blue-700 shadow-sm'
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
              placeholder="Search Jake's, USAJOBS, photo, nurse..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Template Grid */}
      {displayed.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
          <p className="text-sm font-semibold text-slate-800">No matching US resume templates found.</p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
            className="px-4 py-2 rounded-xl bg-blue-700 text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((tpl) => (
            <div
              key={tpl.slug}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-200 hover:-translate-y-0.5 transition-all duration-200 flex flex-col overflow-hidden"
            >
              {/* Polished Hover-Over CV Preview */}
              <div className="relative bg-gradient-to-b from-slate-100 to-slate-50 border-b border-slate-200 p-4 group">
                <div className="h-[172px] overflow-hidden rounded-lg transition-transform duration-200 group-hover:scale-[1.02]">
                  <UsResumeSheet template={tpl} mini />
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-slate-900/45 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 p-4">
                  <button
                    type="button"
                    onClick={() => {
                      setQuickPreview(tpl);
                      trackAction('resume_quick_preview', `/resume-templates/${tpl.slug}`);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-white text-slate-900 hover:bg-blue-50 text-xs font-bold shadow-md inline-flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5 text-blue-700" />
                    Quick Preview
                  </button>
                  <Link
                    href={`/resume-templates/${tpl.slug}`}
                    className="px-3.5 py-2 rounded-xl bg-blue-700 text-white hover:bg-blue-800 text-xs font-bold shadow-md inline-flex items-center gap-1.5"
                  >
                    Full Sample &amp; PDF
                  </Link>
                </div>

                <div className="mt-2.5 flex items-center justify-between text-[10px] text-slate-500 px-0.5">
                  <span className="font-medium">{tpl.pageFormat}</span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                    <CheckCircle2 className="w-3 h-3" />
                    {tpl.atsSystems.split(' · ')[0]} Safe
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-bold">
                      {tpl.styleTag}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold">
                      {tpl.category}
                    </span>
                  </div>

                  <h2 className="text-base font-bold text-slate-900 leading-snug">
                    <Link href={`/resume-templates/${tpl.slug}`} className="hover:text-blue-700">
                      {tpl.title}
                    </Link>
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {tpl.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setQuickPreview(tpl);
                      trackAction('resume_quick_preview', `/resume-templates/${tpl.slug}`);
                    }}
                    className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Quick Preview
                  </button>
                  <a
                    href={`/api/resume-templates/${tpl.slug}`}
                    onClick={() => trackAction('resume_template_download', `/resume-templates/${tpl.slug}`)}
                    className="px-3 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Free .docx
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* See More / Pagination Controls */}
      {!isFiltering && remaining > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 9)}
            className="px-6 py-3 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 shadow-sm text-xs sm:text-sm font-bold text-slate-900 inline-flex items-center gap-2"
          >
            See More US Templates ({remaining} more)
            <ChevronDown className="w-4 h-4 text-blue-700" />
          </button>
          <button
            type="button"
            onClick={() => setVisibleCount(filtered.length)}
            className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold"
          >
            Show All {filtered.length}
          </button>
        </div>
      )}

      {/* Starter Pack + Weekly Alerts */}
      <StarterPackAlertCard defaultTrack="GRA/GTA Scholarships" />

      {/* US Resume Format & ATS FAQ (SEO) */}
      <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-sm space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            US Resume Format &amp; American CV Guide (2026)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Built for international applicants, F-1 OPT grads, GRA/GTA candidates, and US job seekers.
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
            <h3 className="font-bold text-slate-900">Should I download Word (.docx) or PDF for USA jobs?</h3>
            <p>
              Use editable <strong>Word (.docx)</strong> when an employer portal requests a Word document or when tailoring
              keywords for Workday, Greenhouse, or USAJOBS. Export a clean <strong>PDF</strong> when emailing recruiters
              or university professors directly.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">US Resume vs. Academic CV vs. Biodata</h3>
            <p>
              For US corporate, tech, nursing, and remote W-8BEN roles, submit a 1-page <strong>US Resume</strong>. For MS/PhD
              admissions, GRA/GTA assistantships, or Postdoc roles, submit a 2–3 page{' '}
              <strong>Academic CV</strong> listing research, publications, and teaching.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">When should I use a resume with a photo?</h3>
            <p>
              For large US corporate portals (Workday, Taleo, iCIMS), always use a photo-free ATS layout. For
              client-facing creative/marketing portfolios or international remote startups, our{' '}
              <strong>With Photo · Smart</strong> templates give a clean optional headshot layout.
            </p>
          </div>
        </div>

        {/* Crawlable Internal Link Directory for All 26 Templates */}
        <div className="pt-6 border-t border-slate-100 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            Direct Links to All {US_RESUME_TEMPLATES.length} US Resume &amp; CV Samples
          </h3>
          <div className="flex flex-wrap gap-2">
            {US_RESUME_TEMPLATES.map((tpl) => (
              <Link
                key={tpl.slug}
                href={`/resume-templates/${tpl.slug}`}
                className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-[11px] font-medium text-slate-700 hover:text-blue-700 transition-colors"
              >
                {tpl.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <NativeAdSlot />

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
                  <span className="px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-bold">
                    {quickPreview.styleTag}
                  </span>
                  <span className="text-xs text-slate-500">{quickPreview.pageFormat}</span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">
                  {quickPreview.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`/api/resume-templates/${quickPreview.slug}`}
                  onClick={() =>
                    trackAction('resume_template_download', `/resume-templates/${quickPreview.slug}`)
                  }
                  className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download .docx
                </a>
                <a
                  href={`/api/resume-templates/${quickPreview.slug}?format=txt`}
                  onClick={() =>
                    trackAction('resume_template_download_txt', `/resume-templates/${quickPreview.slug}`)
                  }
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold inline-flex items-center gap-1"
                  title="Plain-Text ATS Paste-Ready (.txt)"
                >
                  .txt
                </a>
                <a
                  href={`/api/resume-templates/${quickPreview.slug}?format=tex`}
                  onClick={() =>
                    trackAction('resume_template_download_tex', `/resume-templates/${quickPreview.slug}`)
                  }
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold inline-flex items-center gap-1"
                  title="Overleaf / LaTeX US Letter (.tex)"
                >
                  .tex
                </a>
                <Link
                  href={`/resume-templates/${quickPreview.slug}`}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  Full Page &amp; Save PDF <ExternalLink className="w-3.5 h-3.5" />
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
              <UsResumeSheet template={quickPreview} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
