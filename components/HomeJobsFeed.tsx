'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import JobCard from '@/components/JobCard';
import { JobPosting } from '@/lib/types';

type Props = {
  initialJobs: JobPosting[];
  totalCount: number;
};

const TABS = [
  { id: 'all', label: 'All Positions' },
  { id: 'h1b', label: 'H-1B Sponsors' },
  { id: 'capexempt', label: 'Cap-Exempt' },
  { id: 'remote', label: 'Remote (W-8BEN)' },
] as const;

export default function HomeJobsFeed({ initialJobs, totalCount }: Props) {
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [jobs, setJobs] = useState<JobPosting[]>(initialJobs);
  const [count, setCount] = useState<number>(totalCount);

  useEffect(() => {
    fetch('/api/jobs')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.jobs) && data.jobs.length > 0) {
          setJobs(data.jobs);
          setCount(data.jobs.length);
        }
      })
      .catch(() => {});
  }, []);

  const featuredJobs = jobs
    .filter((j) => {
      if (selectedTag === 'h1b') return j.visaSponsorship === 'H-1B Sponsor';
      if (selectedTag === 'capexempt') return j.visaSponsorship === 'Cap-Exempt H-1B';
      if (selectedTag === 'remote') {
        return j.isRemote || j.visaSponsorship === 'US Remote (Contractor/W-8BEN)';
      }
      return (
        j.visaSponsorship !== 'U.S. Citizen / GC (Direct Hire)' &&
        j.visaSponsorship !== ('Requires US Auth' as typeof j.visaSponsorship)
      );
    })
    .slice(0, 6);

  return (
    <section className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Featured Verified Openings
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Roles with confirmed US visa sponsorship signals or global W-8BEN remote eligibility.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedTag(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedTag === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {featuredJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      <div className="pt-2 flex justify-center">
        <Link
          href="/jobs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-blue-600 px-5 py-2.5 rounded-lg border border-slate-200 bg-white hover:border-slate-300 transition-colors"
        >
          <span>Browse all {count}+ verified openings</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
