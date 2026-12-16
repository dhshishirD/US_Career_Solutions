'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ArrowLeft, MessageCircle, RefreshCw, CheckCircle2, Clock } from 'lucide-react';

interface InquiryRow {
  id: string;
  name: string;
  whatsapp_number: string;
  question: string;
  page_path: string;
  status: 'new' | 'contacted' | 'resolved';
  created_at: string;
}

export default function AdminInquiriesClient() {
  const [rows, setRows] = useState<InquiryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/inquiries', { cache: 'no-store' });
      if (res.status === 401) {
        setUnauthorized(true);
        return;
      }
      const json = (await res.json()) as { inquiries?: InquiryRow[] };
      setRows(json.inquiries || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const updateStatus = async (id: string, status: 'new' | 'contacted' | 'resolved') => {
    await fetch('/api/inquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    await load();
  };

  if (unauthorized) {
    return (
      <div className="max-w-lg mx-auto my-20 p-8 bg-white rounded-2xl border border-slate-200 text-center space-y-4">
        <h1 className="text-xl font-black text-slate-900">Admin Sign-In Required</h1>
        <Link href="/admin" className="inline-block px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold">
          Go to /admin
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <Link href="/admin" className="text-xs font-bold text-slate-500 hover:text-slate-900 inline-flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Command Center
          </Link>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2">
            <MessageCircle className="w-6 h-6 text-emerald-600" />
            WhatsApp Inquiries ({rows.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={load}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-800 hover:bg-slate-50"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="p-8 text-center text-sm text-slate-500 bg-white rounded-2xl border border-slate-200">
          Loading inquiries...
        </div>
      ) : rows.length === 0 ? (
        <div className="p-8 text-center text-sm text-slate-500 bg-white rounded-2xl border border-slate-200">
          No messages yet. Visitors can submit their WhatsApp number and questions from any page.
        </div>
      ) : (
        <div className="space-y-3">
          {rows.map((r) => {
            const digits = r.whatsapp_number.replace(/\D/g, '');
            return (
              <div
                key={r.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`px-2 py-0.5 rounded font-bold uppercase ${
                        r.status === 'new'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : r.status === 'contacted'
                            ? 'bg-blue-50 text-blue-800 border border-blue-200'
                            : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {r.status}
                    </span>
                    <span className="font-bold text-slate-900">{r.name}</span>
                    <span className="text-slate-400">·</span>
                    <span className="font-mono font-bold text-emerald-700">{r.whatsapp_number}</span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-500">{new Date(r.created_at).toLocaleString()}</span>
                  </div>
                  <p className="text-sm text-slate-800 leading-relaxed">{r.question}</p>
                  <div className="text-xs text-slate-500">Page: <code>{r.page_path}</code></div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {digits && (
                    <a
                      href={`https://wa.me/${digits}?text=${encodeURIComponent(
                        `Hi ${r.name}, thanks for messaging US Career Solutions regarding: "${r.question.slice(0, 80)}". How can we help?`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> Reply on WhatsApp
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => updateStatus(r.id, 'contacted')}
                    className="px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-bold inline-flex items-center gap-1"
                  >
                    <Clock className="w-3.5 h-3.5" /> Contacted
                  </button>
                  <button
                    type="button"
                    onClick={() => updateStatus(r.id, 'resolved')}
                    className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Resolved
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
