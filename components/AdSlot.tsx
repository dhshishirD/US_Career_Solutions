'use client';

import React, { useEffect, useState } from 'react';
import AdBanner from './AdBanner';

type Props = {
  variant?: 'banner' | 'sidebar';
};

type Breakpoint = 'desktop' | 'tablet' | 'mobile';

// Labelled ad area:
// - 'banner': mounts only the matching viewport size (728x90 desktop, 468x60 tablet, 320x50 mobile)
// - 'sidebar': mounts a 300x250 rectangle card
export default function AdSlot({ variant = 'banner' }: Props) {
  const [bp, setBp] = useState<Breakpoint | null>(null);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w >= 768) setBp('desktop');
      else if (w >= 480) setBp('tablet');
      else setBp('mobile');
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  if (variant === 'sidebar') {
    return (
      <aside aria-label="Advertisement" className="w-full flex justify-center">
        <div className="w-full max-w-[336px] rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-sm flex flex-col items-center">
          <span className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            Advertisement
          </span>
          <div className="w-[300px] h-[250px] max-w-full rounded-lg bg-slate-100/70 flex items-center justify-center overflow-hidden">
            {bp !== null && (
              <AdBanner
                adKey="5de2f434a66ccfa51d8ab8a029fec80e"
                host="bauval.org"
                width={300}
                height={250}
              />
            )}
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside aria-label="Advertisement" className="my-10 w-full flex justify-center px-4">
      <div className="w-full max-w-[760px] rounded-2xl border border-slate-200/80 bg-white/90 px-3 py-3 sm:px-4 sm:py-3.5 shadow-sm flex flex-col items-center">
        <span className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
          Advertisement
        </span>
        <div className="w-[320px] h-[50px] sm:w-[468px] sm:h-[60px] md:w-[728px] md:h-[90px] max-w-full rounded-lg bg-slate-100/70 flex items-center justify-center overflow-hidden">
          {bp === 'desktop' && (
            <AdBanner
              adKey="e2c497a7426035f068658c1c7872f9cb"
              host="bauval.org"
              width={728}
              height={90}
            />
          )}
          {bp === 'tablet' && (
            <AdBanner
              adKey="11dca40b1c54112c537be8ca8b439db0"
              host="bauval.org"
              width={468}
              height={60}
            />
          )}
          {bp === 'mobile' && (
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
