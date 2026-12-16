'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle, X, Send, CheckCircle2 } from 'lucide-react';
import { trackAction } from '@/lib/track-client';

export function openInquiryWidget(topic?: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('usc:open-inquiry', { detail: { topic } }));
  }
}

export default function FloatingMessageWidget() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [question, setQuestion] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{ topic?: string }>;
      if (custom.detail?.topic) {
        setQuestion(custom.detail.topic);
      }
      setSent(false);
      setError(null);
      setOpen(true);
    };
    window.addEventListener('usc:open-inquiry', handler);
    return () => window.removeEventListener('usc:open-inquiry', handler);
  }, []);

  if (pathname.startsWith('/admin')) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim() || 'Visitor',
          whatsappNumber: whatsappNumber.trim(),
          question: question.trim(),
          pagePath: pathname,
        }),
      });
      const json = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !json.success) {
        setError(json.error || 'Could not send message. Please check your WhatsApp number.');
        return;
      }
      trackAction('inquiry_submitted', pathname);
      setSent(true);
      setQuestion('');
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="w-[340px] sm:w-[370px] bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-slate-900 text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold leading-tight">Message US Career Solutions</div>
                <div className="text-[11px] text-slate-300">Leave your WhatsApp — we&apos;ll reply directly</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close messaging widget"
              className="text-slate-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4">
            {sent ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <div className="text-sm font-bold text-slate-900">Message Received!</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Our team received your question and will message you on WhatsApp (<strong>{whatsappNumber}</strong>) shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setOpen(false);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex / Nadia"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    WhatsApp Number (with country code) <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="e.g. +1 512 555 0199 or +880 17..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Your Question <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask anything about US jobs, ATS resumes, visas, scholarships, or W-8BEN..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                {error && <p className="text-xs font-semibold text-rose-600">{error}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 disabled:opacity-50 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Message US Career Solutions"
          className="inline-flex items-center gap-2 px-3.5 py-3 sm:px-4 rounded-full bg-[#0F172A] hover:bg-[#1E3A8A] text-white text-xs sm:text-sm font-bold shadow-lg border border-slate-700/80 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-emerald-400" />
          <span className="hidden sm:inline">Message Us</span>
        </button>
      )}
    </div>
  );
}
