import React from 'react';

const US_PORTRAITS = [
  '/avatars/us-pro-1.jpg',
  '/avatars/us-pro-3.jpg',
];

function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i += 1) {
    h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return h % US_PORTRAITS.length;
}

export default function DemoAvatar({
  slug,
  size = 'md',
}: {
  slug: string;
  size?: 'sm' | 'md';
}) {
  const src = US_PORTRAITS[hashSlug(slug)];
  const dim = size === 'sm' ? 'w-9 h-9' : 'w-16 h-16';

  return (
    <div
      className={`${dim} rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0 bg-slate-100`}
      aria-label="US professional portrait"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="US professional headshot"
        className="w-full h-full object-cover object-top"
      />
    </div>
  );
}
