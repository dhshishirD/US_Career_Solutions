import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Download,
  CheckCircle2,
  FileText,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import {
  US_RESUME_TEMPLATES,
  getResumeTemplateBySlug,
} from '@/lib/us-resume-templates';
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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/resume-templates"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to All 10 US Resume Formats
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
            {tpl.category}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
            {tpl.pageFormat} · {tpl.atsSystems}
          </span>
        </div>
      </div>

      {/* Top Action Header */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5">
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
          <Link
            href="/tools/ats-scanner"
            className="px-4 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4 text-blue-600" />
            Test in ATS Scanner
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Full US Letter Sample Preview */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-5 text-slate-800">
          <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-100 pb-3">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-600">
              <FileText className="w-3.5 h-3.5 text-blue-600" />
              Live US Sample Preview ({tpl.pageFormat})
            </span>
            <span>No photo · Single column · ATS Safe</span>
          </div>

          <div className="text-center space-y-1 pb-3 border-b border-slate-200">
            <div className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {tpl.sampleHeader.name}
            </div>
            <div className="text-xs sm:text-sm font-semibold text-blue-800">
              {tpl.sampleHeader.headline}
            </div>
            <div className="text-xs text-slate-500">{tpl.sampleHeader.contactLine}</div>
          </div>

          <section className="space-y-1.5">
            <h2 className="text-xs font-extrabold tracking-wider uppercase text-blue-900 border-b border-blue-900/30 pb-1">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{tpl.summary}</p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-xs font-extrabold tracking-wider uppercase text-blue-900 border-b border-blue-900/30 pb-1">
              Core Skills
            </h2>
            <div className="space-y-1 text-xs sm:text-sm">
              {tpl.skillGroups.map((sg) => (
                <p key={sg.label}>
                  <strong className="text-slate-900">{sg.label}:</strong>{' '}
                  <span className="text-slate-700">{sg.items}</span>
                </p>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xs font-extrabold tracking-wider uppercase text-blue-900 border-b border-blue-900/30 pb-1">
              {tpl.experienceHeading}
            </h2>
            {tpl.experiences.map((exp, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
                  <strong className="text-slate-900">{exp.role}</strong>
                  <span className="font-semibold text-slate-600">{exp.dates}</span>
                </div>
                <div className="flex flex-wrap justify-between gap-2 text-xs italic text-slate-600">
                  <span>{exp.organization}</span>
                  <span>{exp.location}</span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 pt-1">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="space-y-2">
            <h2 className="text-xs font-extrabold tracking-wider uppercase text-blue-900 border-b border-blue-900/30 pb-1">
              Education
            </h2>
            {tpl.education.map((edu, idx) => (
              <div key={idx} className="space-y-0.5 text-xs sm:text-sm">
                <div className="flex flex-wrap justify-between gap-2">
                  <strong className="text-slate-900">{edu.degree}</strong>
                  <span className="font-semibold text-slate-600">{edu.year}</span>
                </div>
                <div className="italic text-slate-600 text-xs">
                  {edu.institution} — {edu.location}
                </div>
                {edu.details && <div className="text-xs text-slate-500">{edu.details}</div>}
              </div>
            ))}
          </section>

          <section className="space-y-1.5">
            <h2 className="text-xs font-extrabold tracking-wider uppercase text-blue-900 border-b border-blue-900/30 pb-1">
              {tpl.extraSectionTitle}
            </h2>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700">
              {tpl.extraItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        {/* Right Sidebar: Tips + CTA */}
        <div className="lg:col-span-4 space-y-6">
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
            <div className="pt-3 border-t border-slate-100">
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

      <StarterPackAlertCard defaultTrack="GRA/GTA Scholarships" />

      <NativeAdSlot />
    </div>
  );
}
