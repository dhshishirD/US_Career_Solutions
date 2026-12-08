'use client';

import React, { useState } from 'react';
import { Download, Bell, CheckCircle2 } from 'lucide-react';
import { getSupabase } from '@/lib/supabase';
import { trackAction } from '@/lib/track-client';

type Props = {
  defaultTrack?: string;
  compact?: boolean;
};

const TRACKS = [
  'GRA/GTA Scholarships',
  'Cap-Exempt H-1B',
  'Remote W-8BEN',
  'Nursing EB-3',
] as const;

export default function StarterPackAlertCard({
  defaultTrack = 'GRA/GTA Scholarships',
  compact = false,
}: Props) {
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState(defaultTrack);
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!cleaned) return;

    setStatus('loading');
    try {
      await getSupabase()
        .from('alert_subscribers')
        .insert({ email: cleaned, track });
      trackAction('alert_signup');
    } catch {
      // Allow download even if offline/table not yet created
    }

    trackAction('starter_pack_download');

    // Trigger .docx starter pack download
    const link = document.createElement('a');
    link.href = '/api/starter-pack';
    link.download = 'US-Career-Solutions-ATS-Resume-and-Email-Pack.docx';
    document.body.appendChild(link);
    link.click();
    link.remove();

    setStatus('done');
  };

  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${
        compact ? 'p-5 space-y-3' : 'p-6 sm:p-8 space-y-4'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center shrink-0">
          <Bell className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900">
            Free US ATS Resume + Cold-Email Pack (.docx) &amp; Weekly Alerts
          </h3>
          <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
            Get our 1-page Workday/Greenhouse resume template and 3 professor/recruiter email scripts instantly, plus weekly updates for your track.
          </p>
        </div>
      </div>

      {status === 'done' ? (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            Subscribed to {track} alerts! Your .docx Starter Pack download has started.
          </span>
          <a
            href="/api/starter-pack"
            className="underline font-bold text-emerald-900"
          >
            Download again
          </a>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className={`grid gap-2.5 ${
            compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-12'
          }`}
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address..."
            aria-label="Email address for starter pack and alerts"
            className={`${
              compact ? '' : 'sm:col-span-5'
            } px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500`}
          />
          <select
            value={track}
            onChange={(e) => setTrack(e.target.value)}
            aria-label="Select alert track"
            className={`${
              compact ? '' : 'sm:col-span-4'
            } px-3 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-xs sm:text-sm font-medium text-slate-800`}
          >
            {TRACKS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <button
            type="submit"
            disabled={status === 'loading'}
            className={`${
              compact ? '' : 'sm:col-span-3'
            } px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors disabled:opacity-60`}
          >
            <Download className="w-4 h-4" />
            <span>{status === 'loading' ? 'Preparing...' : 'Get Free Pack'}</span>
          </button>
        </form>
      )}
    </div>
  );
}
