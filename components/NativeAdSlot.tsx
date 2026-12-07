'use client';

import React, { useEffect, useRef } from 'react';

const NATIVE_KEY = 'af08983ff07715ed8e3754bd0456877d';
const NATIVE_HOST = 'bauval.org';

// Lazy-loaded Adsterra Native Banner: only fetches script when scrolled near viewport.
export default function NativeAdSlot() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    let cancelled = false;
    let observer: IntersectionObserver | null = null;
    let scriptEl: HTMLScriptElement | null = null;

    const loadNative = () => {
      if (cancelled || !wrapperRef.current) return;
      scriptEl = document.createElement('script');
      scriptEl.src = `https://${NATIVE_HOST}/21/${NATIVE_KEY}`;
      scriptEl.async = true;
      scriptEl.setAttribute('data-cfasync', 'false');
      wrapperRef.current.appendChild(scriptEl);
    };

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            observer = null;
            loadNative();
          }
        },
        { rootMargin: '200px 0px' }
      );
      observer.observe(wrapper);
    } else {
      loadNative();
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      scriptEl?.remove();
    };
  }, []);

  return (
    <aside aria-label="Sponsored Recommendations" className="my-10 w-full">
      <div
        ref={wrapperRef}
        className="w-full rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-sm"
      >
        <div className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-slate-400 text-center">
          Sponsored Recommendations
        </div>
        <div id={`container-${NATIVE_KEY}`} className="min-h-[120px]" />
      </div>
    </aside>
  );
}
