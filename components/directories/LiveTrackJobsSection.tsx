import React from 'react';
import Link from 'next/link';
import { ArrowRight, Briefcase } from 'lucide-react';
import { JobPosting } from '@/lib/types';
import JobCard from '@/components/JobCard';

export default function LiveTrackJobsSection({
  jobs,
  trackTitle,
  trackSlug,
}: {
  jobs: JobPosting[];
  trackTitle: string;
  trackSlug: string;
}) {
  if (!jobs || jobs.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-t border-slate-200 pt-10">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284C7] uppercase tracking-wider mb-1">
            <Briefcase className="w-3.5 h-3.5" />
            Live Dated Openings
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
            Open {trackTitle} Positions ({jobs.length})
          </h2>
        </div>

        <Link
          href={`/jobs/track/${trackSlug}`}
          className="text-xs sm:text-sm font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
        >
          View Dedicated {trackTitle} Hub <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {jobs.slice(0, 4).map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </section>
  );
}
