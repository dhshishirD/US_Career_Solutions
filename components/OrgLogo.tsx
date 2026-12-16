'use client';

import React, { useState } from 'react';

const BOARD_DOMAINS = new Set([
  'remotive.com',
  'jobicy.com',
  'indeed.com',
  'linkedin.com',
  'uscareersolutions.online',
  'weworkremotely.com',
  'remoteok.com',
  'glassdoor.com',
  'greenhouse.io',
  'lever.co',
  'ashbyhq.com',
  'workday.com',
  'myworkdayjobs.com',
  'icims.com',
  'smartrecruiters.com',
  'bamboohr.com',
]);

function extractOfficialDomain(name: string, url?: string): string | null {
  if (url) {
    try {
      const host = new URL(url).hostname.replace(/^www\./, '').toLowerCase();
      const parts = host.split('.');
      const root = parts.length >= 2 ? parts.slice(-2).join('.') : host;
      if (!BOARD_DOMAINS.has(root)) {
        return root;
      }
    } catch {
      // Ignore malformed URLs
    }
  }

  const lower = name.toLowerCase();
  if (lower.includes('automattic')) return 'automattic.com';
  if (lower.includes('stanford')) return 'stanford.edu';
  if (lower.includes('berkeley')) return 'berkeley.edu';
  if (lower.includes('ucsf')) return 'ucsf.edu';
  if (lower.includes('mit') || lower.includes('massachusetts institute')) return 'mit.edu';
  if (lower.includes('harvard')) return 'harvard.edu';
  if (lower.includes('cleveland clinic')) return 'clevelandclinic.org';
  if (lower.includes('mayo clinic')) return 'mayo.edu';
  if (lower.includes('hca healthcare')) return 'hcahealthcare.com';
  if (lower.includes('johns hopkins')) return 'jhu.edu';
  if (lower.includes('google')) return 'google.com';
  if (lower.includes('microsoft')) return 'microsoft.com';
  if (lower.includes('amazon')) return 'amazon.com';
  if (lower.includes('meta')) return 'meta.com';
  if (lower.includes('apple')) return 'apple.com';
  if (lower.includes('spacex')) return 'spacex.com';
  if (lower.includes('twilio')) return 'twilio.com';
  if (lower.includes('coinbase')) return 'coinbase.com';
  if (lower.includes('reddit')) return 'reddit.com';
  if (lower.includes('stripe')) return 'stripe.com';
  if (lower.includes('openai')) return 'openai.com';
  if (lower.includes('anthropic')) return 'anthropic.com';
  if (lower.includes('databricks')) return 'databricks.com';
  if (lower.includes('affirm')) return 'affirm.com';
  if (lower.includes('discord')) return 'discord.com';

  return null;
}

function getInitials(name: string): string {
  const words = name
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0 && !['of', 'and', 'the', 'at', 'in'].includes(w.toLowerCase()));
  if (words.length === 0) return 'US';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export default function OrgLogo({
  name,
  url,
  size = 'md',
}: {
  name: string;
  url?: string;
  size?: 'sm' | 'md';
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const domain = extractOfficialDomain(name, url);
  const dim = size === 'sm' ? 'w-9 h-9 text-xs' : 'w-11 h-11 text-sm';

  if (!domain || imgFailed) {
    return (
      <div
        className={`${dim} rounded-xl bg-[#0F172A] text-white font-bold flex items-center justify-center shrink-0 select-none`}
        aria-hidden="true"
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <div
      className={`${dim} rounded-xl border border-slate-200 bg-white p-1.5 shadow-2xs flex items-center justify-center shrink-0 overflow-hidden`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`}
        alt={`${name} logo`}
        onError={() => setImgFailed(true)}
        onLoad={(e) => {
          if (e.currentTarget.naturalWidth <= 16) {
            setImgFailed(true);
          }
        }}
        className="w-full h-full object-contain rounded-md"
        loading="lazy"
      />
    </div>
  );
}
