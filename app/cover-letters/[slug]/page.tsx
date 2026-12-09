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
import {
  US_RESUME_TEMPLATES,
  getResumeTemplateBySlug,
} from '@/lib/us-resume-templates';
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

  const url = `https://www.uscareersolutions.online/cover-letters/${cl.slug}`;
  return {
    title: cl.seoTitle,
    description: cl.seoDescription,
    keywords: cl.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: cl.seoTitle,
      description: cl.seoDescription,
      url,
      siteName: 'US Career Solutions',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: cl.seoTitle,
      description: cl.seoDescription,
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
  const relatedLetters = [
    ...US_COVER_LETTERS.filter((c) => c.slug !== cl.slug && c.category === cl.category),
    ...US_COVER_LETTERS.filter((c) => c.slug !== cl.slug && c.category !== cl.category),
  ].slice(0, 6);

  const companionResumes = relatedResume
    ? [
        relatedResume,
        ...US_RESUME_TEMPLATES.filter(
          (r) => r.slug !== relatedResume.slug && r.category === relatedResume.category
        ),
      ].slice(0, 3)
    : US_RESUME_TEMPLATES.slice(0, 3);

  const faqs = [
    {
      q: `Should I submit this ${cl.shortTitle} as a .docx, PDF, or plain text?`,
      a: `Use the free .docx file to customize placeholders in Microsoft Word or Google Docs. Export an A4 PDF when attaching to an email or portal upload, or use the .txt download when pasting directly into Workday, Greenhouse, or an email body.`,
    },
    {
      q: `How long should a ${cl.shortTitle.startsWith('US') ? cl.shortTitle : `US ${cl.shortTitle}`} be?`,
      a: `Keep standard US job cover letters and professor inquiry emails concise—around 180 to 300 words on a single A4 page. Formal Statements of Purpose (SOPs) or EB-2 NIW recommendation letters may run 1 to 2 pages depending on program or counsel guidelines.`,
    },
    {
      q: `What should I avoid including in a US application letter?`,
      a: `Avoid repeating your entire resume word-for-word, personal biodata (date of birth, marital status, passport number), or unverified claims. Focus on 2–3 measurable outcomes and clear availability or work-authorization framing.`,
    },
  ];

  const pageUrl = `https://www.uscareersolutions.online/cover-letters/${cl.slug}`;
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
            name: 'US Cover Letters',
            item: 'https://www.uscareersolutions.online/cover-letters',
          },
          { '@type': 'ListItem', position: 3, name: cl.title, item: pageUrl },
        ],
      },
      {
        '@type': 'DigitalDocument',
        name: cl.title,
        description: cl.seoDescription,
        url: pageUrl,
        isAccessibleForFree: true,
        encodingFormat: [
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          'text/plain',
          'application/pdf',
        ],
        keywords: cl.keywords.join(', '),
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-800">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/cover-letters" className="hover:text-slate-800 font-medium text-slate-700">
            US Cover Letters
          </Link>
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
            {cl.title} — Free Sample (.docx &amp; .txt)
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
            <div className="pt-3 border-t border-slate-100">
              <a
                href={`/api/cover-letters/${cl.slug}`}
                className="w-full py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                Download Editable .docx
              </a>
            </div>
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

      {/* Rich SEO Guide, Keyword Cluster & Internal Linking */}
      <div className="print:hidden space-y-8">
        <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-sm space-y-8">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              How to Structure a {cl.shortTitle} for US Applications (2026)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Hiring managers, university professors, and review committees scan{' '}
              <strong>{cl.category}</strong> letters in seconds. This free A4{' '}
              <strong>{cl.toneTag}</strong> format leads with a clear subject line, anchors your
              strongest quantified achievement in the first two paragraphs, and states your work
              authorization or timeline cleanly so your attached CV gets read in full.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900">
              Target Keywords &amp; Phrases for {cl.shortTitle}
            </h3>
            <div className="flex flex-wrap gap-2">
              {cl.keywords.map((kw) => (
                <span
                  key={kw}
                  className="px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700"
                >
                  {kw}
                </span>
              ))}
            </div>
            <p className="text-xs text-slate-500 pt-1">
              Need a custom LinkedIn message or cold email? Try our{' '}
              <Link href="/tools/outreach-gen" className="text-indigo-700 font-semibold hover:underline">
                US Recruiter &amp; Professor Outreach Generator
              </Link>{' '}
              or check your resume match in the{' '}
              <Link href="/tools/ats-scanner" className="text-blue-700 font-semibold hover:underline">
                Free ATS Resume Scanner
              </Link>
              .
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-base font-bold text-slate-900">
              Frequently Asked Questions: {cl.shortTitle}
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
        <section className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                Related US Cover &amp; Application Letters
              </h2>
              <Link
                href="/cover-letters"
                className="text-xs font-semibold text-indigo-700 hover:underline inline-flex items-center gap-1"
              >
                View All {US_COVER_LETTERS.length} Letters <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {relatedLetters.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/cover-letters/${rel.slug}`}
                  className="p-3.5 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 transition-colors"
                >
                  <div className="text-[11px] font-bold text-indigo-700">{rel.category}</div>
                  <div className="text-xs font-bold text-slate-900 mt-0.5">{rel.shortTitle}</div>
                  <div className="text-[11px] text-slate-500 truncate mt-0.5">{rel.toneTag}</div>
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-sm font-extrabold text-slate-900">
                Companion A4 US Resume &amp; CV Templates
              </h3>
              <Link
                href="/resume-templates"
                className="text-xs font-semibold text-blue-700 hover:underline inline-flex items-center gap-1"
              >
                Browse All {US_RESUME_TEMPLATES.length} Resumes <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {companionResumes.map((res) => (
                <Link
                  key={res.slug}
                  href={`/resume-templates/${res.slug}`}
                  className="p-3.5 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 transition-colors"
                >
                  <div className="text-[11px] font-bold text-blue-700">{res.styleTag}</div>
                  <div className="text-xs font-bold text-slate-900 mt-0.5">{res.shortTitle}</div>
                  <div className="text-[11px] text-slate-500 truncate mt-0.5">{res.pageFormat}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
