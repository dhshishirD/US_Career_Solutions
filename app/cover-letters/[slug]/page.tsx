import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Download,
  CheckCircle2,
  Sparkles,
  FileText,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import {
  US_COVER_LETTERS,
  getCoverLetterBySlug,
} from '@/lib/cover-letters-data';
import { getResumeTemplateBySlug } from '@/lib/us-resume-templates';
import UsCoverLetterSheet from '@/components/UsCoverLetterSheet';
import PrintPdfButton from '@/components/PrintPdfButton';

export function generateStaticParams() {
  return US_COVER_LETTERS.map((cl) => ({ slug: cl.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cl = getCoverLetterBySlug(slug);
  if (!cl) return {};

  return {
    title: `${cl.seoTitle} | US Career Solutions`,
    description: cl.seoDescription,
    keywords: cl.keywords,
    alternates: {
      canonical: `https://www.uscareersolutions.online/cover-letters/${cl.slug}`,
    },
  };
}

export default async function CoverLetterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cl = getCoverLetterBySlug(slug);
  if (!cl) notFound();

  const relatedResume = getResumeTemplateBySlug(cl.relatedResumeSlug);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <nav className="flex items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-800">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/cover-letters" className="hover:text-slate-800">Cover Letters</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-slate-900 truncate max-w-[260px]">{cl.shortTitle}</span>
        </nav>

        <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">
          {cl.category} · {cl.toneTag}
        </span>
      </div>

      {/* Header Actions */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5 print:hidden">
        <div className="space-y-2 max-w-2xl">
          <Link
            href="/cover-letters"
            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All {US_COVER_LETTERS.length} US Cover &amp; Application Letters
          </Link>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {cl.title}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">{cl.description}</p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <a
            href={`/api/cover-letters/${cl.slug}`}
            className="px-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-sm"
          >
            <Download className="w-4 h-4" />
            Download Free .docx
          </a>
          <PrintPdfButton slug={cl.slug} />
          <a
            href={`/api/cover-letters/${cl.slug}?format=txt`}
            className="px-3.5 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            Plain Text .txt
          </a>
          <Link
            href="/tools/outreach-gen"
            className="px-4 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4 text-indigo-600" />
            Customize with AI
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div id="us-resume-print-sheet" className="lg:col-span-8">
          <UsCoverLetterSheet letter={cl} />
        </div>

        <div className="lg:col-span-4 space-y-6 print:hidden">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
            <h2 className="text-sm font-bold text-slate-900">Writing &amp; Submission Tips</h2>
            <ul className="space-y-2.5">
              {cl.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {relatedResume && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700">
                <FileText className="w-4 h-4" />
                Matching A4 CV Template
              </div>
              <h3 className="text-sm font-bold text-slate-900">{relatedResume.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{relatedResume.description}</p>
              <Link
                href={`/resume-templates/${relatedResume.slug}`}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
              >
                Open Matching Resume <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
