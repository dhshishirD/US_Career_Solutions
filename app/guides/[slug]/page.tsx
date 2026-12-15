import AdSlot from '@/components/AdSlot';
import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { 
  Clock, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles,
  Zap,
  ArrowRight
} from 'lucide-react';
import { MASTER_GUIDES, getGuideBySlug } from '@/lib/guides-data';
import GuideInteractiveFeatures from './GuideInteractiveFeatures';
import LiveCounterBadge from '@/components/LiveCounterBadge';
import { GUIDE_EDITORIAL_PACKS } from '@/lib/editorial-packs';
import { EditorialPreviewsSection, EditorialDownloadsAndCta } from '@/components/EditorialTemplateShowcase';
import { TARGET_COMPANIES_SEED } from '@/lib/target-companies-seed';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return MASTER_GUIDES.map(guide => ({
    slug: guide.slug
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return {
      title: 'Guide Not Found | US Career Solutions'
    };
  }

  const editorialPack = GUIDE_EDITORIAL_PACKS[guide.slug];

  return {
    title: guide.title,
    description: guide.excerpt,
    ...(guide.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: guide.title,
      description: guide.excerpt,
      type: 'article',
      url: `https://www.uscareersolutions.online/guides/${guide.slug}`,
      siteName: 'US Career Solutions',
      publishedTime: guide.publishedDate,
      ...(editorialPack ? { images: [{ url: editorialPack.collageImage, width: 1200, height: 630, alt: editorialPack.collageCaption }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.title,
      description: guide.excerpt,
      ...(editorialPack ? { images: [editorialPack.collageImage] } : {}),
    },
    alternates: {
      canonical: `https://www.uscareersolutions.online/guides/${guide.slug}`,
    }
  };
}

export default async function GuideDetailPage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const editorialPack = GUIDE_EDITORIAL_PACKS[guide.slug];

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    'headline': guide.title,
    'description': guide.excerpt,
    ...(editorialPack ? { 'image': [editorialPack.collageImage] } : {}),
    'datePublished': guide.publishedDate,
    'dateModified': guide.updatedDate,
    'keywords': guide.keywords.join(', '),
    'author': {
      '@type': 'Organization',
      'name': guide.author.name,
      'url': 'https://www.uscareersolutions.online'
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'US Career Solutions',
      'url': 'https://www.uscareersolutions.online',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://www.uscareersolutions.online/icon.svg'
      }
    },
    'mainEntityOfPage': `https://www.uscareersolutions.online/guides/${guide.slug}`
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': 'https://www.uscareersolutions.online'
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'Guides & Intelligence',
        'item': 'https://www.uscareersolutions.online/guides'
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': guide.title,
        'item': `https://www.uscareersolutions.online/guides/${guide.slug}`
      }
    ]
  };

  const faqJsonLd = guide.faqs && guide.faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': guide.faqs.map(faq => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  } : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* Back Link */}
      <div className="mb-6">
        <Link 
          href="/guides"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to All Guides
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Main Content Column (8 cols) */}
        <div className="lg:col-span-8">
          
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-block bg-blue-50 text-blue-800 text-xs font-bold uppercase px-3 py-1 rounded-md border border-blue-200">
                {guide.category}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                Fact-Checked & Verified
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight mb-4">
              {guide.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {guide.subtitle}
            </p>

            {/* Author, Meta & Summarise with AI Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 pt-6 mt-6 border-t border-slate-100">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-semibold text-slate-800">{guide.author.name}</span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {guide.readTime}
                </span>
                <span>·</span>
                <span>Updated {new Date(guide.publishedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                <LiveCounterBadge kind="view" counterKey={`/guides/${guide.slug}`} />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-slate-400">Summarise with AI:</span>
                {[
                  { name: 'ChatGPT', url: `https://chatgpt.com/?q=${encodeURIComponent(`Summarize this guide from US Career Solutions: https://www.uscareersolutions.online/guides/${guide.slug}`)}` },
                  { name: 'Perplexity', url: `https://www.perplexity.ai/search?q=${encodeURIComponent(`Summarize https://www.uscareersolutions.online/guides/${guide.slug}`)}` },
                  { name: 'Claude', url: `https://claude.ai/new?q=${encodeURIComponent(`Summarize this guide: https://www.uscareersolutions.online/guides/${guide.slug}`)}` },
                ].map((ai) => (
                  <a
                    key={ai.name}
                    href={ai.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded-full border border-slate-200 bg-white hover:border-slate-300 text-[11px] font-semibold text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    {ai.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Branded 1200x630 Collage as First Image for Social & Google Image Search */}
          {editorialPack && (
            <figure className="mb-8 border border-slate-200 overflow-hidden bg-slate-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={editorialPack.collageImage}
                alt={editorialPack.collageCaption}
                width={1200}
                height={630}
                className="w-full h-auto block"
              />
            </figure>
          )}

          {/* Key Highlights Box */}
          <div className="mb-8 rounded-2xl bg-blue-50/60 border border-blue-200/80 p-5 sm:p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">
              Key Highlights
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
              {guide.excerpt}
            </p>
            {guide.tableOfContents.length > 0 && (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600">
                {guide.tableOfContents.slice(0, 4).map((toc) => (
                  <li key={toc.id} className="flex items-center gap-1.5">
                    <span className="text-blue-600 font-bold">›</span>
                    <a href={`#${toc.id}`} className="hover:text-blue-700 hover:underline truncate">
                      {toc.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Article HTML Content (split at middle <h2> for a clean in-article ad) */}
          {(() => {
            const h2Matches = [...guide.contentHtml.matchAll(/<h2\b/gi)];
            if (h2Matches.length >= 3) {
              const splitIdx = h2Matches[Math.floor(h2Matches.length / 2)].index ?? -1;
              if (splitIdx > 0) {
                const firstHalf = guide.contentHtml.slice(0, splitIdx);
                const secondHalf = guide.contentHtml.slice(splitIdx);
                return (
                  <>
                    <div
                      className="guide-article-content max-w-none"
                      dangerouslySetInnerHTML={{ __html: firstHalf }}
                    />
                    <AdSlot />
                    <div
                      className="guide-article-content max-w-none"
                      dangerouslySetInnerHTML={{ __html: secondHalf }}
                    />
                  </>
                );
              }
            }
            return (
              <div
                className="guide-article-content max-w-none"
                dangerouslySetInnerHTML={{ __html: guide.contentHtml }}
              />
            );
          })()}

          {/* Editorial Sample Previews + Grouped .docx Downloads & Service CTA */}
          {editorialPack && (
            <>
              <EditorialPreviewsSection pack={editorialPack} />
              <EditorialDownloadsAndCta pack={editorialPack} />
            </>
          )}

          {/* Contextual Top-200 Employer Hubs */}
          {(guide.slug === 'top-cap-exempt-h1b-sponsors-list-2026' ||
            guide.slug === 'pass-workday-greenhouse-ats-resume-2026') && (
            <section className="my-8 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-slate-900">
                  {guide.slug === 'top-cap-exempt-h1b-sponsors-list-2026'
                    ? 'Cap-Exempt Hospital & University ATS Hubs'
                    : 'Direct Workday & Greenhouse Employer ATS Hubs'}
                </h2>
                <Link href="/companies" className="text-xs font-bold text-blue-600 hover:underline">
                  All 200 Companies →
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                {TARGET_COMPANIES_SEED.filter((c) =>
                  guide.slug === 'top-cap-exempt-h1b-sponsors-list-2026'
                    ? c.sector === 'cap_exempt_hospital_uni'
                    : c.ats_type === 'greenhouse' || c.ats_type === 'workday'
                )
                  .slice(0, 12)
                  .map((c) => (
                    <Link
                      key={c.slug}
                      href={`/companies/${c.slug}`}
                      className="px-3 py-2 rounded-lg bg-white border border-slate-200 hover:border-blue-400 font-semibold text-slate-800 hover:text-blue-700 truncate"
                    >
                      {c.name}
                    </Link>
                  ))}
              </div>
            </section>
          )}

          {/* Embedded Interactive Tool CTA Card */}
          <div className="my-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="max-w-md">
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-200 block mb-1">
                Recommended Free Tool:
              </span>
              <h3 className="text-xl font-black text-white mb-2">
                {guide.relatedTool.name}
              </h3>
              <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                {guide.relatedTool.description}
              </p>
            </div>

            <Link
              href={guide.relatedTool.link}
              className="px-6 py-3 text-xs sm:text-sm font-extrabold bg-white text-blue-900 hover:bg-blue-50 rounded-xl shadow-md transition-all whitespace-nowrap inline-flex items-center gap-1.5"
            >
              {guide.relatedTool.buttonText}
            </Link>
          </div>

          <AdSlot />

          {/* Interactive Share, FAQ Accordion & Community Features */}
          <GuideInteractiveFeatures 
            guideTitle={guide.title}
            guideSlug={guide.slug}
            faqs={guide.faqs}
          />

        </div>

        {/* Sidebar (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Table of Contents Sticky Card */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sticky top-24 shadow-sm">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-4 flex items-center justify-between">
              <span>Table of Contents</span>
              <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold">Jump</span>
            </h3>
            <ul className="space-y-2 text-xs">
              {guide.tableOfContents.map((item) => (
                <li key={item.id}>
                  <a 
                    href={`#${item.id}`}
                    className="text-slate-600 hover:text-blue-600 font-medium transition-colors block py-0.5 hover:translate-x-0.5 transform duration-150"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <h4 className="text-xs font-bold text-slate-900 mb-2">Need Direct 1-on-1 Guidance?</h4>
              <p className="text-[11px] text-slate-600 mb-3 leading-relaxed">
                Book a personalized strategy session with our US career concierge on WhatsApp.
              </p>
              <a
                href="https://wa.me/8801981505761?text=Hi%2C%20I%20read%20your%20guide%20and%20need%201-on-1%20US%20career%20guidance"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow block transition-colors"
              >
                Chat on WhatsApp (Instant)
              </a>
            </div>
          </div>

          <AdSlot variant="sidebar" />

          {/* Related Guides for Internal SEO */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Related Guides
            </h3>
            <ul className="divide-y divide-slate-100 text-xs">
              {MASTER_GUIDES.filter((g) => g.slug !== guide.slug)
                .slice(0, 4)
                .map((rel) => (
                  <li key={rel.slug} className="py-2.5 first:pt-0 last:pb-0">
                    <Link
                      href={`/guides/${rel.slug}`}
                      className="font-semibold text-slate-700 hover:text-blue-600 transition-colors block leading-snug"
                    >
                      {rel.title}
                    </Link>
                    <span className="text-[11px] text-slate-400 mt-0.5 block">
                      {rel.readTime}
                    </span>
                  </li>
                ))}
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
}
