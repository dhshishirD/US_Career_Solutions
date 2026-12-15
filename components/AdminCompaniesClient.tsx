'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  RefreshCw,
  Play,
  Database,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Building2,
} from 'lucide-react';
import { SECTOR_LABELS, CompanySector } from '@/lib/target-companies-seed';

interface CompanyRow {
  id: string;
  slug: string;
  name: string;
  sector: CompanySector;
  hq_location: string;
  career_url: string;
  ats_type: string;
  h1b_cap_exempt: boolean;
  remote_friendly: boolean;
  last_checked_at: string | null;
  last_error: string | null;
  active_jobs_count: number;
  status: string;
}

export default function AdminCompaniesClient() {
  const [companies, setCompanies] = useState<CompanyRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [autoPublish, setAutoPublish] = useState(true);
  const [sectorFilter, setSectorFilter] = useState<string>('all');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [unauthorized, setUnauthorized] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/radar', { cache: 'no-store' });
      if (res.status === 401) {
        setUnauthorized(true);
        return;
      }
      const json = (await res.json()) as { companies?: CompanyRow[]; errors?: { companies?: string } };
      setCompanies(json.companies || []);
      if (json.errors?.companies) {
        setStatusMsg(`SQL Table Notice: ${json.errors.companies}`);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSeed = async () => {
    setScanning(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/admin/radar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'seed' }),
      });
      const json = (await res.json()) as { seeded?: number; error?: string };
      setStatusMsg(json.error ? `Error: ${json.error}` : `Seeded ${json.seeded || 0} target companies.`);
      await loadData();
    } finally {
      setScanning(false);
    }
  };

  const handleScanBatch = async (companySlug?: string) => {
    setScanning(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/admin/radar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'scan_batch',
          batchSize: 12,
          autoPublish,
          companySlug,
        }),
      });
      const json = (await res.json()) as {
        scannedCompanies?: number;
        ingestedJobs?: number;
        closedJobs?: number;
        error?: string;
      };
      if (json.error) {
        setStatusMsg(`Scan error: ${json.error}`);
      } else {
        setStatusMsg(
          `Scanned ${json.scannedCompanies} companies · Ingested ${json.ingestedJobs} verified jobs · Closed ${json.closedJobs} stale jobs.`
        );
      }
      await loadData();
    } finally {
      setScanning(false);
    }
  };

  if (unauthorized) {
    return (
      <div className="max-w-lg mx-auto my-20 p-8 bg-white rounded-2xl border border-slate-200 text-center space-y-4">
        <h1 className="text-xl font-black text-slate-900">Admin Sign-In Required</h1>
        <p className="text-sm text-slate-600">Sign in at the main Admin Command Center first.</p>
        <Link href="/admin" className="inline-block px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold">
          Go to /admin
        </Link>
      </div>
    );
  }

  const filtered = sectorFilter === 'all' ? companies : companies.filter((c) => c.sector === sectorFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3 text-xs font-bold text-slate-500">
            <Link href="/admin" className="hover:text-slate-900 inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> Command Center
            </Link>
            <span>·</span>
            <Link href="/admin/jobs" className="text-blue-600 hover:underline">
              AI Job Verification Queue →
            </Link>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-blue-600" />
            Top 200 Target Companies ATS Radar ({companies.length})
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-3 py-2 rounded-xl">
            <input
              type="checkbox"
              checked={autoPublish}
              onChange={(e) => setAutoPublish(e.target.checked)}
              className="rounded"
            />
            Auto-Publish Trusted ATS
          </label>
          <button
            type="button"
            onClick={handleSeed}
            disabled={scanning}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-800 text-xs font-bold hover:bg-slate-50 disabled:opacity-50"
          >
            <Database className="w-3.5 h-3.5" /> Seed 200 Companies
          </button>
          <button
            type="button"
            onClick={() => handleScanBatch()}
            disabled={scanning}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold disabled:opacity-50"
          >
            {scanning ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
            Scan Batch Now (12)
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs sm:text-sm font-semibold text-blue-900">
          {statusMsg}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSectorFilter('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
            sectorFilter === 'all' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
          }`}
        >
          All ({companies.length})
        </button>
        {(Object.keys(SECTOR_LABELS) as CompanySector[]).map((sec) => (
          <button
            key={sec}
            type="button"
            onClick={() => setSectorFilter(sec)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
              sectorFilter === sec ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            {SECTOR_LABELS[sec]}
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase font-bold">
            <tr>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Sector</th>
              <th className="px-4 py-3">ATS</th>
              <th className="px-4 py-3">Active Jobs</th>
              <th className="px-4 py-3">Last Checked</th>
              <th className="px-4 py-3">Health</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                  Loading companies...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                  No companies seeded yet. Run <code>supabase/ats_radar_schema.sql</code> and click &ldquo;Seed 200 Companies&rdquo;.
                </td>
              </tr>
            ) : (
              filtered.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-bold text-slate-900">
                    <Link href={`/companies/${c.slug}`} className="hover:text-blue-600">
                      {c.name}
                    </Link>
                    <div className="text-[11px] font-normal text-slate-500">{c.hq_location}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{SECTOR_LABELS[c.sector]}</td>
                  <td className="px-4 py-3 uppercase font-bold text-slate-700">{c.ats_type}</td>
                  <td className="px-4 py-3 font-bold text-blue-700">{c.active_jobs_count}</td>
                  <td className="px-4 py-3 text-slate-500">
                    {c.last_checked_at ? new Date(c.last_checked_at).toLocaleString() : 'Never'}
                  </td>
                  <td className="px-4 py-3">
                    {c.last_error ? (
                      <span className="inline-flex items-center gap-1 text-amber-700 font-semibold" title={c.last_error}>
                        <AlertTriangle className="w-3.5 h-3.5" /> {c.last_error.slice(0, 28)}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Healthy
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleScanBatch(c.slug)}
                      disabled={scanning}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold text-slate-800"
                    >
                      Scan
                    </button>
                    <a
                      href={c.career_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-600 hover:underline font-semibold"
                    >
                      Portal <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
