import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Download,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import {
  US_RESUME_TEMPLATES,
  getResumeTemplateBySlug,
} from '@/lib/us-resume-templates';
import UsResumeSheet from '@/components/UsResumeSheet';
import PrintPdfButton from '@/components/PrintPdfButton';
import NativeAdSlot from '@/components/NativeAdSlot';
import StarterPackAlertCard from '@/components/StarterPackAlertCard';

export function generateStaticParams() {
  return US_RESUME_TEMPLATES.map((tpl) => ({ slug: tpl.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tpl = getResumeTemplateBySlug(slug);
  if (!tpl) return {};

  return {
    title: tpl.seoTitle,
    description: tpl.seoDescription,
    keywords: tpl.keywords,
    alternates: {
      canonical: `https://www.uscareersolutions.online/resume-templates/${tpl.slug}`,
    },
    openGraph: {
      title: tpl.seoTitle,
      description: tpl.seoDescription,
      url: `https://www.uscareersolutions.online/resume-templates/${tpl.slug}`,
      type: 'article',
    },
  };
}

export default async function ResumeTemplateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tpl = getResumeTemplateBySlug(slug);
  if (!tpl) notFound();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Link
          href="/resume-templates"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to All {US_RESUME_TEMPLATES.length} US Resume Formats
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-slate-900 text-white text-xs font-bold">
            {tpl.styleTag}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
            {tpl.category}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
            {tpl.pageFormat} · {tpl.atsSystems}
          </span>
        </div>
      </div>

      {/* Top Action Header */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5 print:hidden">
        <div className="space-y-1.5 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {tpl.title}
          </h1>
          <p className="text-sm text-slate-600">{tpl.description}</p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <a
            href={`/api/resume-templates/${tpl.slug}`}
            className="px-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-sm"
          >
            <Download className="w-4 h-4" />
            Download Free .docx
          </a>
          <PrintPdfButton slug={tpl.slug} />
          <Link
            href="/tools/ats-scanner"
            className="px-4 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4 text-blue-600" />
            ATS Scanner
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Full US Letter Sample Preview (Printed cleanly on Save PDF) */}
        <div id="us-resume-print-sheet" className="lg:col-span-8">
          <UsResumeSheet template={tpl} />
        </div>

        {/* Right Sidebar: Tips + CTA */}
        <div className="lg:col-span-4 space-y-6 print:hidden">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-slate-900">US Hiring Standards Check</h3>
            <ul className="space-y-2.5">
              {tpl.usTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <a
                href={`/api/resume-templates/${tpl.slug}`}
                className="w-full py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                Download Editable .docx
              </a>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Need a Custom Rewrite?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Want an expert to convert your current CV into this US ATS format with tailored impact bullets?
            </p>
            <Link
              href="/services"
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
            >
              View US CV Services <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="print:hidden space-y-8">
        <StarterPackAlertCard defaultTrack="GRA/GTA Scholarships" />
        <NativeAdSlot />
      </div>
    </div>
  );
}
