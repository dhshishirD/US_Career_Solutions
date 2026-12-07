'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ArrowRight } from 'lucide-react';

export default function HomeHeroSearch() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/jobs?q=${encodeURIComponent(trimmed)}` : '/jobs');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 max-w-2xl mx-auto bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
    >
      <div className="flex items-center gap-2.5 px-3 flex-grow">
        <Search className="w-4 h-4 text-slate-400 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search role, hospital, university, or visa (e.g. Software, Nurse, W-8BEN)..."
          aria-label="Search US jobs and sponsors"
          className="w-full text-sm text-slate-900 placeholder-slate-400 outline-none bg-transparent py-2.5"
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
      >
        <span>Search Jobs</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
