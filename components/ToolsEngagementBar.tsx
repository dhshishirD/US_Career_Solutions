'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import LiveCounterBadge from '@/components/LiveCounterBadge';
import ShareBar from '@/components/ShareBar';

export default function ToolsEngagementBar() {
  const pathname = usePathname() || '/tools';
  const fullUrl = `https://www.uscareersolutions.online${pathname}`;
  const slugLabel = pathname.replace('/tools/', '').replace(/-/g, ' ');
  const title =
    pathname === '/tools'
      ? 'Free US Career, Visa & ATS Tools | US Career Solutions'
      : `Free ${slugLabel.replace(/\b\w/g, (c) => c.toUpperCase())} | US Career Solutions`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>Free Career &amp; Immigration Toolkit · US Career Solutions</span>
        <LiveCounterBadge
          kind="tool"
          counterKey={pathname}
          label="tool sessions"
          incrementOnMount
        />
      </div>
      <ShareBar
        title={title}
        url={fullUrl}
        subtitle="Share this free US career & visa tool"
      />
    </div>
  );
}
