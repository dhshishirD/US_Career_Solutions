'use client';

import React from 'react';
import Link from 'next/link';
import { Download, FileText, ArrowRight, MessageCircle } from 'lucide-react';
import { GuideEditorialPack } from '@/lib/editorial-packs';
import { trackAction } from '@/lib/track-client';
import LiveCounterBadge from '@/components/LiveCounterBadge';

export function EditorialPreviewsSection({ pack }: { pack: GuideEditorialPack }) {
  return (
    <section className="my-10 space-y-6">
      <div className="border-b border-slate-200 pb-3">
        <div className="text-[11px] font-extrabold uppercase tracking-widest text-blue-700">
          Print-Editorial Sample Previews
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
          Inspect the Exact US-Standard Templates Before Downloading
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Browse each full-page visual sample below. Editable Word (<code>.docx</code>) downloads are grouped at the bottom of this guide.
        </p>
      </div>

      <div className="space-y-8">
        {pack.templates.map((tpl) => (
          <figure
            key={tpl.slug}
            className="group bg-white border border-slate-200 overflow-hidden transition-transform duration-300 motion-reduce:transition-none hover:-translate-y-0.5"
          >
            <div className="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between text-xs">
              <span className="font-bold">{tpl.title}</span>
              <span className="text-slate-300 font-medium">{tpl.pagesLabel}</span>
            </div>
            <div className="bg-slate-100 p-2 sm:p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={tpl.previewImage}
                alt={`${tpl.title} — ${tpl.subtitle}`}
                loading="lazy"
                className="w-full h-auto border border-slate-200 transition-opacity duration-300 motion-reduce:transition-none"
              />
            </div>
            <figcaption className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
              <span>{tpl.subtitle}</span>
              <a
                href="#free-docx-downloads"
                className="font-bold text-blue-700 hover:underline"
              >
                Jump to .docx download ↓
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function EditorialDownloadsAndCta({ pack }: { pack: GuideEditorialPack }) {
  return (
    <section
      id="free-docx-downloads"
      className="my-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
    >
      {/* Left: All .docx downloads together at bottom */}
      <div className="lg:col-span-7 bg-white border border-slate-200 p-6 space-y-4">
        <div className="border-b border-slate-200 pb-3">
          <div className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-700">
            Free Editable Word (.docx) Pack
          </div>
          <h3 className="text-lg font-black text-slate-900 mt-0.5">
            Download All Templates
          </h3>
        </div>

        <div className="divide-y divide-slate-200">
          {pack.templates.map((tpl) => (
            <div
              key={tpl.slug}
              className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-700 shrink-0" />
                  <span className="font-bold text-sm text-slate-900">{tpl.title}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{tpl.pagesLabel}</span>
                  <LiveCounterBadge kind="download" counterKey={`download_docx_${tpl.slug}`} />
                </div>
              </div>

              <a
                href={tpl.docxUrl}
                download
                onClick={() => trackAction(`download_docx_${tpl.slug}`)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-slate-900 hover:bg-blue-700 text-white text-xs font-bold transition-colors shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                Download .docx
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Contextual US Career Solutions Paid Service CTA */}
      <div className="lg:col-span-5 bg-slate-900 text-white p-6 flex flex-col justify-between gap-5">
        <div className="space-y-2.5">
          <div className="text-[11px] font-extrabold uppercase tracking-widest text-blue-300">
            US Career Solutions · 1-on-1 Service
          </div>
          <h3 className="text-xl font-black leading-snug">
            {pack.serviceCtaTitle}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {pack.serviceCtaDesc}
          </p>
        </div>

        <div className="space-y-2.5">
          <a
            href={`https://wa.me/8801981505761?text=${encodeURIComponent(pack.whatsappText)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackAction('whatsapp_service_cta')}
            className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Chat on WhatsApp (+880 1981-505761)
          </a>
          <Link
            href="/services"
            className="w-full py-3 px-4 bg-white hover:bg-slate-100 text-slate-900 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            View CV &amp; SOP Packages <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
