import React from 'react';
import AdBanner from './AdBanner';

// Labelled ad area: 728x90 on desktop, 320x50 on mobile. Only the matching
// size is shown at each width (the other is hidden with CSS).
export default function AdSlot() {
  return (
    <aside aria-label="Advertisement" className="my-8 flex flex-col items-center">
      <span className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        Advertisement
      </span>
      <AdBanner
        adKey="e2c497a7426035f068658c1c7872f9cb"
        host="bauval.org"
        width={728}
        height={90}
        className="hidden md:block"
      />
      <AdBanner
        adKey="6c716218c71ee1687387ecfd22404e35"
        host="bauval.org"
        width={320}
        height={50}
        className="block md:hidden"
      />
    </aside>
  );
}
