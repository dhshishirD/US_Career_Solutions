'use client';

import React, { useEffect, useRef } from 'react';

type Props = {
  adKey: string;
  host: string;
  width: number;
  height: number;
  className?: string;
};

type AtOptions = {
  key: string;
  format: string;
  height: number;
  width: number;
  params: Record<string, unknown>;
};

declare global {
  interface Window {
    atOptions?: AtOptions;
  }
}

// Serialize Adsterra script loads so concurrent banners never overwrite each other's window.atOptions.
let adLoadQueue: Promise<void> = Promise.resolve();

function enqueueAdLoad(task: () => Promise<void>): Promise<void> {
  const next = adLoadQueue.then(task, task);
  adLoadQueue = next.catch(() => {});
  return next;
}

export default function AdBanner({ adKey, host, width, height, className }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let observer: IntersectionObserver | null = null;

    const loadAd = () => {
      if (cancelled || !containerRef.current) return;

      enqueueAdLoad(
        () =>
          new Promise<void>((resolve) => {
            if (cancelled || !containerRef.current) {
              resolve();
              return;
            }

            containerRef.current.innerHTML = '';
            window.atOptions = {
              key: adKey,
              format: 'iframe',
              height,
              width,
              params: {},
            };

            const script = document.createElement('script');
            script.src = `https://${host}/22/${adKey}`;
            script.async = true;
            script.setAttribute('data-cfasync', 'false');
            script.onload = () => resolve();
            script.onerror = () => resolve();
            containerRef.current.appendChild(script);
          })
      );
    };

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            observer = null;
            loadAd();
          }
        },
        { rootMargin: '200px 0px' }
      );
      observer.observe(container);
    } else {
      loadAd();
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [adKey, host, width, height]);

  return (
    <div
      ref={containerRef}
      className={`flex items-center justify-center overflow-hidden rounded-lg ${className ?? ''}`}
      style={{ width, height, maxWidth: '100%' }}
    />
  );
}
