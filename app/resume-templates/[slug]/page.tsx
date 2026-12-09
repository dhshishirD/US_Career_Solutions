import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Download,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ChevronRight,
  FileText,
  Mail,
} from 'lucide-react';
import {
  US_RESUME_TEMPLATES,
  getResumeTemplateBySlug,
} from '@/lib/us-resume-templates';
import { getCoverLettersForResume } from '@/lib/cover-letters-data';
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

  const mergedKeywords = Array.from(
    new Set([
      ...tpl.keywords,
      'us resume format',
      'us resume template',
      'american cv sample',
      'ats friendly resume',
      'free resume template word',
      'cv for usa jobs',
      `${tpl.shortTitle.toLowerCase()} resume`,
      `${tpl.shortTitle.toLowerCase()} cv example`,
    ])
  );

  return {
    title: tpl.seoTitle,
    description: tpl.seoDescription,
    keywords: mergedKeywords,
    alternates: {
      canonical: `https://www.uscareersolutions.online/resume-templates/${tpl.slug}`,
    },
    openGraph: {
      title: tpl.seoTitle,
      description: tpl.seoDescription,
      url: `https://www.uscareersolutions.online/resume-templates/${tpl.slug}`,
      siteName: 'US Career Solutions',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: tpl.seoTitle,
      description: tpl.seoDescription,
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

  const atsKeywords = tpl.skillGroups
    .flatMap((g) => g.items.split(','))
    .map((s) => s.trim())
    .filter(Boolean);

  const relatedTemplates = [
    ...US_RESUME_TEMPLATES.filter((t) => t.slug !== tpl.slug && t.category === tpl.category),
    ...US_RESUME_TEMPLATES.filter((t) => t.slug !== tpl.slug && t.category !== tpl.category),
  ].slice(0, 6);

  const matchingCoverLetters = getCoverLettersForResume(tpl.slug, tpl.category);

  const faqs = [
    {
      q: `Is this ${tpl.shortTitle} template ATS-friendly?`,
      a: `Yes. It is structured for ${tpl.atsSystems} using clean section headings, standard typography, and scannable bullet points so applicant tracking systems parse 100% of your experience.`,
    },
    {
      q: `Should I download the Word (.docx) or PDF version for US applications?`,
      a: `Download the free .docx file to customize your bullets in Microsoft Word or Google Docs. Submit .docx when an employer portal asks for Word, or click Save / Print PDF to export a clean ${tpl.pageFormat} PDF when emailing recruiters or professors directly.`,
    },
    {
      q: `What personal details should I leave off a US-style ${tpl.shortTitle} resume?`,
      a: `For standard US corporate portals, omit date of birth, marital status, nationality, passport/ID numbers, and signature. ${
        tpl.hasPhoto
          ? 'This smart layout includes an optional headshot slot for creative or global remote roles, while corporate US ATS portals prefer no photo.'
          : 'This US format intentionally excludes photos to comply with US hiring standards.'
      }`,
    },
  ];

  const pageUrl = `https://www.uscareersolutions.online/resume-templates/${tpl.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.uscareersolutions.online' },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'US Resume Templates',
            item: 'https://www.uscareersolutions.online/resume-templates',
          },
          { '@type': 'ListItem', position: 3, name: tpl.title, item: pageUrl },
        ],
      },
      {
        '@type': 'DigitalDocument',
        name: tpl.title,
        description: tpl.seoDescription,
        url: pageUrl,
        isAccessibleForFree: true,
        encodingFormat: [
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          'application/pdf',
        ],
        keywords: tpl.keywords.join(', '),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb + Top Nav */}
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="hover:text-blue-700">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/resume-templates" className="hover:text-blue-700 font-medium text-slate-700">
            US Resume Templates
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 font-semibold truncate max-w-[220px] sm:max-w-none">
            {tpl.shortTitle}
          </span>
        </nav>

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
        <div className="space-y-2 max-w-2xl">
          <Link
            href="/resume-templates"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All {US_RESUME_TEMPLATES.length} US CV &amp; Resume Formats
          </Link>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {tpl.title} — Free Sample (.docx &amp; PDF)
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">{tpl.description}</p>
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
          <a
            href={`/api/resume-templates/${tpl.slug}?format=txt`}
            className="px-3.5 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
            title="Plain-Text ATS Paste-Ready (.txt)"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            ATS .txt
          </a>
          <a
            href={`/api/resume-templates/${tpl.slug}?format=tex`}
            className="px-3.5 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
            title="Overleaf / LaTeX A4 (.tex)"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            LaTeX .tex
          </a>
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
            <h2 className="text-sm font-bold text-slate-900">US Hiring Standards Check</h2>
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

          {matchingCoverLetters.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700">
                <Mail className="w-4 h-4" />
                Matching Cover &amp; Application Letters
              </div>
              <div className="space-y-2">
                {matchingCoverLetters.map((cl) => (
                  <Link
                    key={cl.slug}
                    href={`/cover-letters/${cl.slug}`}
                    className="block rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 p-3 transition-colors"
                  >
                    <div className="text-xs font-bold text-slate-900">{cl.shortTitle}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {cl.category} · .docx &amp; .txt
                    </div>
                  </Link>
                ))}
              </div>
              <Link
                href="/cover-letters"
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline pt-1"
              >
                Browse All Cover Letters <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
            <h2 className="text-sm font-bold text-slate-900">Need a Custom US CV Rewrite?</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Want an expert to convert your current CV into this US ATS format with tailored impact bullets and a matching cover letter?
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

      {/* Rich SEO Keyword Cluster & Guide Section */}
      <div className="print:hidden space-y-8">
        <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-sm space-y-8">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              How to Format a {tpl.shortTitle} Resume for USA Jobs (2026)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              American employers and university committees expect a crisp <strong>{tpl.pageFormat}</strong>{' '}
              document tailored to <strong>{tpl.atsSystems}</strong>. This free{' '}
              <strong>{tpl.styleTag}</strong> format keeps headings predictable, prioritizes quantified
              achievements over generic job descriptions, and avoids graphics or personal biodata that
              trigger ATS parsing errors.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900">
              Top ATS Keywords to Include for {tpl.shortTitle}
            </h3>
            <div className="flex flex-wrap gap-2">
              {atsKeywords.map((kw) => (
                <span
                  key={kw}
                  className="px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700"
                >
                  {kw}
                </span>
              ))}
            </div>
            <p className="text-xs text-slate-500 pt-1">
              Tip: Paste your tailored resume and target job description into our{' '}
              <Link href="/tools/ats-scanner" className="text-blue-700 font-semibold hover:underline">
                Free US ATS Resume Scanner
              </Link>{' '}
              before submitting.
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-base font-bold text-slate-900">
              Frequently Asked Questions: {tpl.shortTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {faqs.map((item) => (
                <div key={item.q} className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-1.5">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">{item.q}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Internal Linking Topic Cluster */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              Related US Resume &amp; CV Templates
            </h2>
            <Link
              href="/resume-templates"
              className="text-xs font-semibold text-blue-700 hover:underline inline-flex items-center gap-1"
            >
              View All {US_RESUME_TEMPLATES.length} <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedTemplates.map((rel) => (
              <Link
                key={rel.slug}
                href={`/resume-templates/${rel.slug}`}
                className="rounded-2xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/30 p-4 transition-colors space-y-1.5"
              >
                <div className="flex items-center justify-between text-[10px] font-bold">
                  <span className="text-blue-700">{rel.styleTag}</span>
                  <span className="text-slate-400">{rel.pageFormat}</span>
                </div>
                <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span className="truncate">{rel.shortTitle}</span>
                </div>
                <p className="text-xs text-slate-600 line-clamp-2">{rel.description}</p>
              </Link>
            ))}
          </div>

          {matchingCoverLetters.length > 0 && (
            <div className="pt-5 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-sm font-extrabold text-slate-900">
                  Pair This CV With a Matching Cover / Application Letter
                </h3>
                <Link
                  href="/cover-letters"
                  className="text-xs font-semibold text-indigo-700 hover:underline inline-flex items-center gap-1"
                >
                  All Cover Letters <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {matchingCoverLetters.map((cl) => (
                  <Link
                    key={cl.slug}
                    href={`/cover-letters/${cl.slug}`}
                    className="rounded-2xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 p-4 transition-colors space-y-1"
                  >
                    <div className="text-[10px] font-bold text-indigo-700">{cl.category}</div>
                    <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                      <span className="truncate">{cl.shortTitle}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 line-clamp-2">{cl.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>

        <StarterPackAlertCard defaultTrack="GRA/GTA Scholarships" />
        <NativeAdSlot />
      </div>
    </div>
  );
}
