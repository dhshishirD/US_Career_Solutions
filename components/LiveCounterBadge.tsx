'use client';

import React, { useEffect, useState } from 'react';
import { Eye, Download, Sparkles } from 'lucide-react';

interface LiveCounterBadgeProps {
  kind: 'view' | 'download' | 'tool';
  counterKey: string;
  label?: string;
  incrementOnMount?: boolean;
  className?: string;
}

export default function LiveCounterBadge({
  kind,
  counterKey,
  label,
  incrementOnMount = false,
  className = '',
}: LiveCounterBadgeProps) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const run = async () => {
      try {
        const res = incrementOnMount
          ? await fetch('/api/counters', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ kind, key: counterKey }),
            })
          : await fetch(
              `/api/counters?kind=${encodeURIComponent(kind)}&key=${encodeURIComponent(counterKey)}`
            );
        if (!res.ok) return;
        const json = (await res.json()) as { count?: number };
        if (active && typeof json.count === 'number') {
          setCount(json.count);
        }
      } catch {
        // Silent fallback
      }
    };
    run();
    return () => {
      active = false;
    };
  }, [kind, counterKey, incrementOnMount]);

  if (count === null || count <= 0) {
    return null;
  }

  const Icon = kind === 'download' ? Download : kind === 'tool' ? Sparkles : Eye;
  const defaultLabel =
    kind === 'download' ? 'downloads' : kind === 'tool' ? 'uses' : 'views';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200 ${className}`}
    >
      <Icon className="w-3.5 h-3.5 text-slate-500" />
      <span>
        {count.toLocaleString()} {label || defaultLabel}
      </span>
    </span>
  );
}
