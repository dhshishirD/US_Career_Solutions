import React from 'react';

const AVATAR_THEMES = [
  { bg: '#DBEAFE', shirt: '#1E40AF', skin: '#F3C6A5', hair: '#1E293B', glasses: true },
  { bg: '#FCE7F3', shirt: '#BE185D', skin: '#E0A382', hair: '#292524', glasses: false },
  { bg: '#DCFCE7', shirt: '#0F766E', skin: '#C6865C', hair: '#0F172A', glasses: false },
  { bg: '#FEF3C7', shirt: '#B45309', skin: '#F5D0B5', hair: '#451A03', glasses: true },
  { bg: '#EDE9FE', shirt: '#5B21B6', skin: '#D4956A', hair: '#18181B', glasses: false },
  { bg: '#FFEDD5', shirt: '#C2410C', skin: '#F2C19E', hair: '#27272A', glasses: true },
];

function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i += 1) {
    h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return h % AVATAR_THEMES.length;
}

export default function DemoAvatar({
  slug,
  size = 'md',
}: {
  slug: string;
  size?: 'sm' | 'md';
}) {
  const theme = AVATAR_THEMES[hashSlug(slug)];
  const dim = size === 'sm' ? 'w-9 h-9' : 'w-16 h-16';

  return (
    <div
      className={`${dim} rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0`}
      style={{ backgroundColor: theme.bg }}
      aria-label="Demo professional portrait"
    >
      <svg viewBox="0 0 64 64" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Shoulders / Smart Blazer */}
        <path d="M12 64 C12 47, 52 47, 52 64 Z" fill={theme.shirt} />
        {/* White Collar V */}
        <polygon points="27,48 37,48 32,57" fill="#FFFFFF" opacity="0.92" />
        {/* Neck */}
        <rect x="27" y="40" width="10" height="10" rx="4" fill={theme.skin} />
        {/* Hair Back */}
        <circle cx="32" cy="25" r="15" fill={theme.hair} />
        {/* Face */}
        <circle cx="32" cy="28" r="13" fill={theme.skin} />
        {/* Hair Top / Bangs */}
        <path
          d="M19 25 C20 14, 44 14, 45 25 C41 19, 23 19, 19 25 Z"
          fill={theme.hair}
        />
        {/* Cheerful Eyes */}
        <circle cx="27" cy="28" r="1.6" fill="#0F172A" />
        <circle cx="37" cy="28" r="1.6" fill="#0F172A" />
        {/* Optional Glasses */}
        {theme.glasses && (
          <g stroke="#334155" strokeWidth="1.2" fill="none">
            <rect x="23.5" y="25.5" width="7" height="5" rx="1.5" />
            <rect x="33.5" y="25.5" width="7" height="5" rx="1.5" />
            <line x1="30.5" y1="28" x2="33.5" y2="28" />
          </g>
        )}
        {/* Rosy Cheeks */}
        <circle cx="23.5" cy="31.5" r="2" fill="#FB7185" opacity="0.35" />
        <circle cx="40.5" cy="31.5" r="2" fill="#FB7185" opacity="0.35" />
        {/* Jolly Warm Smile */}
        <path
          d="M26.5 33.5 Q32 39 37.5 33.5"
          stroke="#7C2D12"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
}
