'use client';

import React, { useEffect, useState } from 'react';
import AdBanner from './AdBanner';

// Labelled ad area: mounts only the matching viewport size (728x90 on desktop,
// 320x50 on mobile) so hidden breakpoints never trigger extra ad requests.
export default function AdSlot() {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <aside aria-label="Advertisement" className="my-10 w-full flex justify-center px-4">
      <div className="w-full max-w-[760px] rounded-2xl border border-slate-200/80 bg-white/90 px-3 py-3 sm:px-4 sm:py-3.5 shadow-sm flex flex-col items-center">
        <span className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
          Advertisement
        </span>
        <div className="w-[320px] h-[50px] md:w-[728px] md:h-[90px] max-w-full rounded-lg bg-slate-100/70 flex items-center justify-center overflow-hidden">
          {isDesktop === true && (
            <AdBanner
              adKey="e2c497a7426035f068658c1c7872f9cb"
              host="bauval.org"
              width={728}
              height={90}
            />
          )}
          {isDesktop === false && (
            <AdBanner
              adKey="6c716218c71ee1687387ecfd22404e35"
              host="bauval.org"
              width={320}
              height={50}
            />
          )}
        </div>
      </div>
    </aside>
  );
}
