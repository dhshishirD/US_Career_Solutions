'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  RefreshCw,
  Download,
  Trash2,
  Lock,
  ExternalLink,
  LogOut,
  CheckCircle2,
  AlertTriangle,
  Users,
  BarChart3,
  MessageSquare,
  Settings,
} from 'lucide-react';

type RangeKey = 'today' | 'yesterday' | '7d' | '30d';
type TabKey = 'analytics' | 'subscribers' | 'community' | 'setup';

interface OverviewData {
  missingServiceRole?: boolean;
  missingAnalyticsTable?: boolean;
  liveNow: {
    activeSessions: number;
    recentPaths: { path: string; agoSeconds: number }[];
  };
  kpis: {
    visitors: number;
    sessions: number;
    pageViews: number;
    bounceRate: number;
    pagesPerSession: number;
    totalSubscribers: number;
    periodSubscribers: number;
    starterPackDownloads: number;
    whatsappClicks: number;
    communityPostsCount: number;
  };
  viewsPerDay: { date: string; views: number }[];
  funnel: { label: string; count: number; pct: number }[];
  topPages: { path: string; views: number; visitors: number }[];
  entryPages: { path: string; sessions: number }[];
  sources: { source: string; sessions: number }[];
  actions: { action: string; count: number; visitors: number }[];
  devices: { device: string; visitors: number }[];
  countries: { country: string; visitors: number }[];
  newVsReturning: { newVisitors: number; returningVisitors: number };
  trackCounts: { track: string; count: number }[];
  countersBreakdown?: {
    views: { key: string; count: number }[];
    downloads: { key: string; count: number }[];
    tools: { key: string; count: number }[];
  };
  subscribers: { id: string; email: string; track: string; created_at: string }[];
  communityPosts: {
    id: string;
    type: string;
    author_name: string;
    title: string;
    likes_count: number;
    created_at: string;
  }[];
}

function BarRow({
  label,
  value,
  max,
  rightText,
}: {
  label: string;
  value: number;
  max: number;
  rightText?: string;
}) {
  const pct = max > 0 ? Math.max(4, Math.round((value / max) * 100)) : 0;
  return (
    <div className="grid grid-cols-12 items-center gap-2 py-1.5 text-xs border-b border-slate-100 last:border-b-0">
      <div className="col-span-6 truncate font-medium text-slate-700" title={label}>
        {label}
      </div>
      <div className="col-span-4">
        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
          <div className="h-full rounded-full bg-blue-500/80" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <div className="col-span-2 text-right font-semibold text-slate-800 tabular-nums">
        {rightText ?? value}
      </div>
    </div>
  );
}

export default function AdminClient() {
  const [authState, setAuthState] = useState<{
    loading: boolean;
    authenticated: boolean;
    configured: boolean;
    hasServiceRole: boolean;
  }>({ loading: true, authenticated: false, configured: true, hasServiceRole: true });

  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [tab, setTab] = useState<TabKey>('analytics');
  const [range, setRange] = useState<RangeKey>('today');
  const [data, setData] = useState<OverviewData | null>(null);
  const [fetching, setFetching] = useState(false);
  const [trackFilter, setTrackFilter] = useState('All');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const checkAuth = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/auth', { cache: 'no-store' });
      const json = await res.json();
      setAuthState({
        loading: false,
        authenticated: Boolean(json.authenticated),
        configured: Boolean(json.configured),
        hasServiceRole: Boolean(json.hasServiceRole),
      });
    } catch {
      setAuthState((s) => ({ ...s, loading: false }));
    }
  }, []);

  const loadOverview = useCallback(async (selectedRange: RangeKey) => {
    setFetching(true);
    try {
      const res = await fetch(`/api/admin/overview?range=${selectedRange}`, { cache: 'no-store' });
      if (res.status === 401) {
        setAuthState((s) => ({ ...s, authenticated: false }));
        return;
      }
      const json = await res.json();
      setData(json);
    } finally {
      setFetching(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (authState.authenticated) {
      loadOverview(range);
    }
  }, [authState.authenticated, range, loadOverview]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const res = await fetch('/api/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      setLoginError(json.error || 'Login failed');
      return;
    }
    setPassword('');
    setAuthState((s) => ({ ...s, authenticated: true }));
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthState((s) => ({ ...s, authenticated: false }));
    setData(null);
  };

  const handleExportCsv = () => {
    if (!data?.subscribers) return;
    const rows =
      trackFilter === 'All'
        ? data.subscribers
        : data.subscribers.filter((s) => s.track === trackFilter);
    const csvLines = [
      'email,track,created_at',
      ...rows.map((r) => `"${r.email.replace(/"/g, '""')}","${r.track}","${r.created_at}"`),
    ];
    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `usc-subscribers-${trackFilter.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeletePost = async (id: string) => {
    if (!confirm('Delete this community post permanently?')) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/community?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setData((prev) =>
          prev
            ? {
                ...prev,
                communityPosts: prev.communityPosts.filter((p) => p.id !== id),
              }
            : prev
        );
      }
    } finally {
      setDeletingId(null);
    }
  };

  if (authState.loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-slate-50 text-sm text-slate-500">
        Loading Command Center...
      </div>
    );
  }

  if (!authState.authenticated) {
    return (
      <div className="min-h-[75vh] bg-slate-50 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full">
                US Career Solutions Admin
              </span>
              <h1 className="text-lg font-extrabold text-slate-900 mt-1">Command Center Login</h1>
            </div>
          </div>

          {!authState.configured ? (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-2 leading-relaxed">
              <p className="font-bold">One-time Vercel setup needed:</p>
              <p>
                Add <code className="px-1 py-0.5 bg-amber-100 rounded font-mono">ADMIN_PASSWORD</code> and{' '}
                <code className="px-1 py-0.5 bg-amber-100 rounded font-mono">SUPABASE_SERVICE_ROLE_KEY</code> in{' '}
                <strong>Vercel → Settings → Environment Variables</strong>, then redeploy.
              </p>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Admin Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter ADMIN_PASSWORD"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
              {loginError && (
                <p className="text-xs font-semibold text-rose-600">{loginError}</p>
              )}
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors"
              >
                Open Command Center
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  const filteredSubs =
    data?.subscribers?.filter((s) => trackFilter === 'All' || s.track === trackFilter) || [];
  const maxViewDay = Math.max(...(data?.viewsPerDay.map((d) => d.views) || [1]), 1);
  const maxTopPage = Math.max(...(data?.topPages.map((p) => p.views) || [1]), 1);
  const maxEntry = Math.max(...(data?.entryPages.map((p) => p.sessions) || [1]), 1);
  const maxSource = Math.max(...(data?.sources.map((s) => s.sessions) || [1]), 1);
  const maxAction = Math.max(...(data?.actions.map((a) => a.count) || [1]), 1);
  const maxDevice = Math.max(...(data?.devices.map((d) => d.visitors) || [1]), 1);
  const maxCountry = Math.max(...(data?.countries.map((c) => c.visitors) || [1]), 1);

  return (
    <div className="min-h-screen bg-slate-100/80 pb-16">
      {/* Top Admin Header (HereWeGrow style) */}
      <div className="bg-gradient-to-r from-[#0b1f52] via-[#12368a] to-[#1d4ed8] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-7">
          <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10 text-xs">
            <div className="flex items-center gap-2.5">
              <span className="font-extrabold tracking-tight text-sm">US Career Solutions</span>
              <span className="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-bold tracking-wider uppercase">
                ADMIN
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/admin/companies"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold transition-colors"
              >
                Top-200 Companies
              </Link>
              <Link
                href="/admin/jobs"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold transition-colors"
              >
                AI Job Queue
              </Link>
              <Link
                href="/admin/inquiries"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/30 hover:bg-emerald-500/40 text-white font-semibold transition-colors"
              >
                Inquiries
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1 text-blue-100 hover:text-white transition-colors"
              >
                View Site <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" /> Logout
              </button>
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-[11px] font-bold tracking-widest uppercase text-blue-200">
                US CAREER SOLUTIONS ADMIN
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight mt-0.5">
                {tab === 'analytics' && 'Analytics'}
                {tab === 'subscribers' && 'Alert Subscribers'}
                {tab === 'community' && 'Community Moderation'}
                {tab === 'setup' && 'Setup & Health'}
              </h1>
              <p className="text-xs sm:text-sm text-blue-100/90 mt-1">
                Who is visiting, what they download, and how your subscriber base grows.
              </p>
            </div>

            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm self-start sm:self-auto">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <div>
                <div className="text-lg font-black leading-none tabular-nums">
                  {data?.liveNow.activeSessions ?? 0}
                </div>
                <div className="text-[11px] text-blue-100 mt-0.5">on the site now</div>
              </div>
            </div>
          </div>

          {/* Pill Nav Tabs */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'analytics', label: 'Analytics', icon: BarChart3 },
                {
                  id: 'subscribers',
                  label: `Subscribers (${data?.kpis.totalSubscribers ?? 0})`,
                  icon: Users,
                },
                {
                  id: 'community',
                  label: `Community (${data?.kpis.communityPostsCount ?? 0})`,
                  icon: MessageSquare,
                },
                { id: 'setup', label: 'Setup & Health', icon: Settings },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'bg-white/10 text-blue-100 hover:bg-white/20'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-6">
        {data?.missingServiceRole && (
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 text-xs text-amber-900 space-y-1.5">
            <div className="font-bold flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              Add SUPABASE_SERVICE_ROLE_KEY in Vercel to load subscriber &amp; analytics data
            </div>
            <p>
              Go to <strong>Supabase → Project Settings → API → service_role (secret)</strong>, add it as{' '}
              <code className="px-1 py-0.5 bg-amber-100 rounded font-mono">SUPABASE_SERVICE_ROLE_KEY</code> in
              Vercel Environment Variables, and redeploy.
            </p>
          </div>
        )}

        {data?.missingAnalyticsTable && (
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 text-xs text-amber-900 space-y-1.5">
            <div className="font-bold flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              Run supabase/analytics_schema.sql once in Supabase SQL Editor
            </div>
            <p>
              Subscribers and Community already work. Running <code className="font-mono">analytics_schema.sql</code>{' '}
              enables live visitor, funnel, source, device, and country charts.
            </p>
          </div>
        )}

        {tab === 'analytics' && data && !data.missingServiceRole && (
          <>
            {/* Right Now Card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold text-slate-900">Right now</h2>
                <span className="text-[11px] text-slate-400">last 5 minutes</span>
              </div>
              {data.liveNow.recentPaths.length === 0 ? (
                <p className="text-xs text-slate-500">No active visitors in the last 5 minutes.</p>
              ) : (
                <div className="space-y-1.5">
                  {data.liveNow.recentPaths.map((rp) => (
                    <div
                      key={rp.path}
                      className="flex items-center justify-between text-xs py-1 border-b border-slate-100 last:border-b-0"
                    >
                      <span className="font-mono text-slate-800">{rp.path}</span>
                      <span className="text-slate-400">{rp.agoSeconds}s ago</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Date Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
                {(
                  [
                    { id: 'today', label: 'Today' },
                    { id: 'yesterday', label: 'Yesterday' },
                    { id: '7d', label: '7 days' },
                    { id: '30d', label: '30 days' },
                  ] as const
                ).map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRange(r.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      range === r.id
                        ? 'bg-blue-700 text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => loadOverview(range)}
                disabled={fetching}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-sm"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${fetching ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {[
                { label: 'VISITORS', value: data.kpis.visitors, border: 'border-t-blue-600' },
                { label: 'SESSIONS', value: data.kpis.sessions, border: 'border-t-blue-500' },
                { label: 'PAGE VIEWS', value: data.kpis.pageViews, border: 'border-t-indigo-500' },
                { label: 'BOUNCE', value: `${data.kpis.bounceRate}%`, border: 'border-t-slate-400' },
                { label: 'PAGES / SESSION', value: data.kpis.pagesPerSession, border: 'border-t-sky-500' },
                {
                  label: 'TOTAL SUBSCRIBERS',
                  value: data.kpis.totalSubscribers,
                  border: 'border-t-emerald-600',
                },
                {
                  label: 'NEW SUBSCRIBERS',
                  value: data.kpis.periodSubscribers,
                  border: 'border-t-emerald-500',
                },
                {
                  label: 'STARTER PACKS',
                  value: data.kpis.starterPackDownloads,
                  border: 'border-t-teal-500',
                },
                { label: 'WHATSAPP CLICKS', value: data.kpis.whatsappClicks, border: 'border-t-green-600' },
                {
                  label: 'COMMUNITY POSTS',
                  value: data.kpis.communityPostsCount,
                  border: 'border-t-violet-500',
                },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className={`bg-white rounded-2xl border border-slate-200 border-t-2 ${kpi.border} p-4 shadow-sm`}
                >
                  <div className="text-[10px] font-bold tracking-wider uppercase text-slate-500">
                    {kpi.label}
                  </div>
                  <div className="text-2xl font-black text-slate-900 mt-1 tabular-nums">
                    {kpi.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Views per Day & Funnel */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h2 className="text-sm font-bold text-slate-900 mb-4">Page views per day</h2>
                {data.viewsPerDay.length === 0 ? (
                  <p className="text-xs text-slate-500 py-8 text-center">No page views in this range yet.</p>
                ) : (
                  <div className="h-44 flex items-end gap-2 pt-4 border-b border-slate-100">
                    {data.viewsPerDay.map((d) => {
                      const heightPct = Math.max(8, Math.round((d.views / maxViewDay) * 100));
                      return (
                        <div key={d.date} className="flex-1 flex flex-col items-center gap-1">
                          <span className="text-[10px] font-bold text-slate-600 tabular-nums">
                            {d.views}
                          </span>
                          <div
                            className="w-full max-w-[36px] rounded-t-md bg-gradient-to-t from-blue-600 to-blue-400"
                            style={{ height: `${heightPct}%` }}
                            title={`${d.date}: ${d.views} views`}
                          />
                          <span className="text-[10px] text-slate-400 truncate max-w-full">
                            {d.date.slice(5)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h2 className="text-sm font-bold text-slate-900 mb-4">Funnel</h2>
                <div className="space-y-3">
                  {data.funnel.map((step) => (
                    <div key={step.label} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-700">{step.label}</span>
                        <span className="font-bold text-slate-900 tabular-nums">
                          {step.count}{' '}
                          <span className="text-slate-400 font-normal">({step.pct}%)</span>
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-teal-600"
                          style={{ width: `${Math.max(step.pct, step.count > 0 ? 4 : 0)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Pages & Entry Pages */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h2 className="text-sm font-bold text-slate-900 mb-3">Top pages</h2>
                {data.topPages.length === 0 ? (
                  <p className="text-xs text-slate-500">No page data yet.</p>
                ) : (
                  data.topPages.map((p) => (
                    <BarRow
                      key={p.path}
                      label={p.path}
                      value={p.views}
                      max={maxTopPage}
                      rightText={`${p.views} (${p.visitors})`}
                    />
                  ))
                )}
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h2 className="text-sm font-bold text-slate-900 mb-3">Entry pages</h2>
                {data.entryPages.length === 0 ? (
                  <p className="text-xs text-slate-500">No session data yet.</p>
                ) : (
                  data.entryPages.map((p) => (
                    <BarRow key={p.path} label={p.path} value={p.sessions} max={maxEntry} />
                  ))
                )}
              </div>
            </div>

            {/* Sources & Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h2 className="text-sm font-bold text-slate-900 mb-3">Sources</h2>
                {data.sources.length === 0 ? (
                  <p className="text-xs text-slate-500">No source data yet.</p>
                ) : (
                  data.sources.map((s) => (
                    <BarRow key={s.source} label={s.source} value={s.sessions} max={maxSource} />
                  ))
                )}
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h2 className="text-sm font-bold text-slate-900 mb-3">Actions</h2>
                {data.actions.length === 0 ? (
                  <p className="text-xs text-slate-500">No tracked actions in this range yet.</p>
                ) : (
                  data.actions.map((a) => (
                    <BarRow
                      key={a.action}
                      label={a.action}
                      value={a.count}
                      max={maxAction}
                      rightText={`${a.count} (${a.visitors})`}
                    />
                  ))
                )}
              </div>
            </div>

            {/* Devices, Countries, New vs Returning */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h2 className="text-sm font-bold text-slate-900 mb-3">Devices</h2>
                {data.devices.length === 0 ? (
                  <p className="text-xs text-slate-500">No data yet.</p>
                ) : (
                  data.devices.map((d) => (
                    <BarRow key={d.device} label={d.device} value={d.visitors} max={maxDevice} />
                  ))
                )}
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h2 className="text-sm font-bold text-slate-900 mb-3">Countries</h2>
                {data.countries.length === 0 ? (
                  <p className="text-xs text-slate-500">No data yet.</p>
                ) : (
                  data.countries.map((c) => (
                    <BarRow key={c.country} label={c.country} value={c.visitors} max={maxCountry} />
                  ))
                )}
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <h2 className="text-sm font-bold text-slate-900 mb-3">New vs returning</h2>
                <BarRow
                  label="New"
                  value={data.newVsReturning.newVisitors}
                  max={Math.max(
                    data.newVsReturning.newVisitors,
                    data.newVsReturning.returningVisitors,
                    1
                  )}
                />
                <BarRow
                  label="Returning"
                  value={data.newVsReturning.returningVisitors}
                  max={Math.max(
                    data.newVsReturning.newVisitors,
                    data.newVsReturning.returningVisitors,
                    1
                  )}
                />
              </div>
            </div>

            {data.countersBreakdown && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-5">
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <h2 className="text-sm font-bold text-slate-900 mb-3">All-Time Guide &amp; Page Views</h2>
                  {data.countersBreakdown.views.length === 0 ? (
                    <p className="text-xs text-slate-500">No counters yet.</p>
                  ) : (
                    data.countersBreakdown.views.map((c) => (
                      <BarRow
                        key={c.key}
                        label={c.key}
                        value={c.count}
                        max={Math.max(data.countersBreakdown?.views[0]?.count || 1, 1)}
                      />
                    ))
                  )}
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <h2 className="text-sm font-bold text-slate-900 mb-3">.docx Template Downloads</h2>
                  {data.countersBreakdown.downloads.length === 0 ? (
                    <p className="text-xs text-slate-500">No downloads recorded yet.</p>
                  ) : (
                    data.countersBreakdown.downloads.map((c) => (
                      <BarRow
                        key={c.key}
                        label={c.key.replace(/^download_docx_/, '')}
                        value={c.count}
                        max={Math.max(data.countersBreakdown?.downloads[0]?.count || 1, 1)}
                      />
                    ))
                  )}
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <h2 className="text-sm font-bold text-slate-900 mb-3">Tool &amp; Action Uses</h2>
                  {data.countersBreakdown.tools.length === 0 ? (
                    <p className="text-xs text-slate-500">No tool uses recorded yet.</p>
                  ) : (
                    data.countersBreakdown.tools.map((c) => (
                      <BarRow
                        key={c.key}
                        label={c.key}
                        value={c.count}
                        max={Math.max(data.countersBreakdown?.tools[0]?.count || 1, 1)}
                      />
                    ))
                  )}
                </div>
              </div>
            )}
          </>
        )}

        {tab === 'subscribers' && data && !data.missingServiceRole && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {['All', ...data.trackCounts.map((t) => t.track)].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTrackFilter(t)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      trackFilter === t
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV ({filteredSubs.length})
              </button>
            </div>

            {filteredSubs.length === 0 ? (
              <p className="text-xs text-slate-500 py-8 text-center">
                No subscribers yet for this filter.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 uppercase text-[10px]">
                      <th className="py-2.5 pr-4">Email</th>
                      <th className="py-2.5 pr-4">Track</th>
                      <th className="py-2.5">Subscribed</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSubs.map((sub) => (
                      <tr key={sub.id} className="border-b border-slate-100 last:border-b-0">
                        <td className="py-2.5 pr-4 font-medium text-slate-900">{sub.email}</td>
                        <td className="py-2.5 pr-4">
                          <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-semibold text-[11px]">
                            {sub.track}
                          </span>
                        </td>
                        <td className="py-2.5 text-slate-500">
                          {new Date(sub.created_at).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === 'community' && data && !data.missingServiceRole && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h2 className="text-sm font-bold text-slate-900">
                Recent Community Posts ({data.communityPosts.length})
              </h2>
              <Link href="/community" className="text-xs font-semibold text-blue-600 hover:underline">
                Open /community →
              </Link>
            </div>

            {data.communityPosts.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">No posts in community_posts yet.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {data.communityPosts.map((post) => (
                  <div
                    key={post.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[11px]">
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 font-semibold text-slate-700 uppercase">
                          {post.type}
                        </span>
                        <span className="font-semibold text-slate-800">{post.author_name}</span>
                        <span className="text-slate-400">
                          {new Date(post.created_at).toLocaleDateString()}
                        </span>
                        <span className="text-slate-500">{post.likes_count} likes</span>
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-slate-900 mt-1">
                        {post.title}
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={deletingId === post.id}
                      onClick={() => handleDeletePost(post.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold self-start sm:self-auto"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      {deletingId === post.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'setup' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4 text-xs text-slate-700">
            <h2 className="text-sm font-bold text-slate-900">Command Center Configuration</h2>
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>
                  <strong>ADMIN_PASSWORD:</strong> Active
                </span>
              </div>
              <div className="flex items-center gap-2">
                {data?.missingServiceRole ? (
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                )}
                <span>
                  <strong>SUPABASE_SERVICE_ROLE_KEY:</strong>{' '}
                  {data?.missingServiceRole ? 'Missing in Vercel Env Vars' : 'Connected'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {data?.missingAnalyticsTable ? (
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                )}
                <span>
                  <strong>site_events table:</strong>{' '}
                  {data?.missingAnalyticsTable ? 'Run supabase/analytics_schema.sql in Supabase' : 'Ready'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
