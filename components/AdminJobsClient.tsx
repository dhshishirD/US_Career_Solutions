'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  XCircle,
  Archive,
  ExternalLink,
  ArrowLeft,
  Briefcase,
  RefreshCw,
} from 'lucide-react';

interface JobQueueRow {
  id: string;
  slug: string;
  title: string;
  company: string;
  location: string;
  ats_type: string | null;
  salary_text: string | null;
  visa_sponsorship: string;
  visa_sponsorship_stated: string | null;
  work_mode: string | null;
  ats_keywords: string[] | null;
  source_url: string;
  review_status: 'pending' | 'active' | 'closed' | 'rejected';
  posted_at: string;
}

export default function AdminJobsClient() {
  const [jobs, setJobs] = useState<JobQueueRow[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'active' | 'closed' | 'rejected'>('all');
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/radar', { cache: 'no-store' });
      if (res.status === 401) {
        setUnauthorized(true);
        return;
      }
      const json = (await res.json()) as { jobs?: JobQueueRow[] };
      setJobs(json.jobs || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  const updateStatus = async (
    jobId: string,
    reviewStatus: 'pending' | 'active' | 'closed' | 'rejected'
  ) => {
    await fetch('/api/admin/radar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'update_job_status', jobId, reviewStatus }),
    });
    await loadJobs();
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

  const filtered = filter === 'all' ? jobs : jobs.filter((j) => (j.review_status || 'active') === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
            <Link href="/admin" className="hover:text-slate-900 inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> Command Center
            </Link>
            <span>·</span>
            <Link href="/admin/companies" className="text-blue-600 hover:underline">
              Top 200 Companies Radar →
            </Link>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-blue-600" />
            AI Job Verification Queue ({jobs.length})
          </h1>
        </div>

        <button
          type="button"
          onClick={loadJobs}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-800 hover:bg-slate-50"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Refresh Queue
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['all', 'pending', 'active', 'closed', 'rejected'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase border ${
              filter === tab
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500 bg-white rounded-2xl border border-slate-200">
            Loading verification queue...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500 bg-white rounded-2xl border border-slate-200">
            No jobs in this queue yet. Scan companies from <code>/admin/companies</code>.
          </div>
        ) : (
          filtered.map((job) => (
            <div
              key={job.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    {job.review_status || 'active'}
                  </span>
                  <span className="font-bold text-blue-700">{job.company}</span>
                  <span className="text-slate-400">·</span>
                  <span className="text-slate-600">{job.location}</span>
                  {job.ats_type && (
                    <>
                      <span className="text-slate-400">·</span>
                      <span className="uppercase font-semibold text-slate-500">{job.ats_type}</span>
                    </>
                  )}
                </div>
                <Link
                  href={`/jobs/${job.slug}`}
                  className="text-base font-extrabold text-slate-900 hover:text-blue-600 block"
                >
                  {job.title}
                </Link>
                <div className="text-xs text-slate-600 flex flex-wrap gap-x-4 gap-y-1">
                  <span>Salary: <strong>{job.salary_text || 'Not stated in job posting'}</strong></span>
                  <span>Visa: <strong>{job.visa_sponsorship_stated || job.visa_sponsorship}</strong></span>
                  <span>Mode: <strong>{job.work_mode || 'Not stated'}</strong></span>
                </div>
                {job.ats_keywords && job.ats_keywords.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {job.ats_keywords.slice(0, 6).map((kw) => (
                      <span key={kw} className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 text-[11px] font-medium">
                        {kw}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href={job.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1"
                >
                  Official URL <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => updateStatus(job.id, 'active')}
                  className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Publish
                </button>
                <button
                  type="button"
                  onClick={() => updateStatus(job.id, 'closed')}
                  className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold inline-flex items-center gap-1"
                >
                  <Archive className="w-3.5 h-3.5" /> Close
                </button>
                <button
                  type="button"
                  onClick={() => updateStatus(job.id, 'rejected')}
                  className="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold inline-flex items-center gap-1"
                >
                  <XCircle className="w-3.5 h-3.5" /> Reject
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
