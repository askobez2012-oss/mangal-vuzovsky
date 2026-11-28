import { useState } from 'react';
import { Flame } from 'lucide-react';
import type { MenuItem } from '../data/menuData';

interface DishVisualProps {
  item: MenuItem;
}

export function DishVisual({ item }: DishVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (item.image && !imgFailed) {
    return (
      <img
        src={item.image}
        alt={item.name}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center bg-zinc-900 p-6">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 40%, rgba(234, 88, 12, 0.25), transparent 68%)',
        }}
        aria-hidden="true"
      />
      {renderCustomArtwork(item.artworkId)}
    </div>
  );
}

function renderCustomArtwork(artworkId?: MenuItem['artworkId']) {
  switch (artworkId) {
    case 'cheese-grill':
      return (
        <svg
          viewBox="0 0 240 160"
          className="h-32 w-48"
          fill="none"
          aria-hidden="true"
        >
          <rect x="28" y="42" width="184" height="76" rx="22" fill="#27272A" stroke="#52525B" strokeWidth="2" />
          <path d="M52 54 L188 54" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 12" />
          <path d="M46 74 L194 74" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
          <path d="M52 94 L188 94" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 12" />
          <circle cx="92" cy="74" r="10" fill="#FDE68A" opacity="0.9" />
          <circle cx="146" cy="74" r="12" fill="#FCD34D" opacity="0.9" />
          <path d="M80 128 H160" stroke="#71717A" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'suluguni-sticks':
      return (
        <svg viewBox="0 0 240 160" className="h-32 w-48" fill="none" aria-hidden="true">
          <polygon points="44,118 120,34 196,118" fill="#27272A" stroke="#71717A" strokeWidth="2" />
          <polygon points="74,106 120,56 166,106" fill="#F59E0B" opacity="0.22" />
          <path d="M84 88 L156 88" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M96 72 L144 72" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="120" cy="96" r="8" fill="#FBBF24" />
        </svg>
      );

    case 'fries-smoke':
      return (
        <svg viewBox="0 0 240 160" className="h-32 w-48" fill="none" aria-hidden="true">
          <path d="M72 78 H168 L156 130 H84 L72 78 Z" fill="#27272A" stroke="#71717A" strokeWidth="2" />
          <rect x="86" y="34" width="12" height="46" rx="4" transform="rotate(-8 86 34)" fill="#F59E0B" />
          <rect x="106" y="26" width="12" height="54" rx="4" fill="#EA580C" />
          <rect x="126" y="30" width="12" height="50" rx="4" transform="rotate(6 126 30)" fill="#FBBF24" />
          <rect x="142" y="40" width="12" height="42" rx="4" transform="rotate(14 142 40)" fill="#D97706" />
          <circle cx="104" cy="104" r="2.5" fill="#EA580C" />
          <circle cx="122" cy="112" r="2" fill="#F59E0B" />
          <circle cx="138" cy="100" r="2.5" fill="#EA580C" />
        </svg>
      );

    case 'ayran-homemade':
      return (
        <svg viewBox="0 0 240 160" className="h-32 w-48" fill="none" aria-hidden="true">
          <path d="M88 38 H152 L144 132 H96 L88 38 Z" fill="#27272A" stroke="#71717A" strokeWidth="2" />
          <path d="M92 60 H148 L142 128 H98 L92 60 Z" fill="#F4F4F5" opacity="0.92" />
          <path d="M120 22 L134 52" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="110" cy="84" r="3" fill="#16A34A" />
          <circle cx="126" cy="94" r="2.5" fill="#15803D" />
          <circle cx="118" cy="108" r="2" fill="#16A34A" />
        </svg>
      );

    case 'lemonade-mint':
      return (
        <svg viewBox="0 0 240 160" className="h-32 w-48" fill="none" aria-hidden="true">
          <path d="M88 36 H152 L144 132 H96 L88 36 Z" fill="#27272A" stroke="#71717A" strokeWidth="2" />
          <path d="M92 58 H148 L142 128 H98 L92 58 Z" fill="#FACC15" opacity="0.32" />
          <circle cx="120" cy="86" r="14" stroke="#FDE047" strokeWidth="3" />
          <path d="M120 72 V100 M106 86 H134" stroke="#FDE047" strokeWidth="2" />
          <ellipse cx="136" cy="64" rx="8" ry="4" transform="rotate(-25 136 64)" fill="#22C55E" />
          <path d="M108 20 L118 52" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'coffee-americano':
      return (
        <svg viewBox="0 0 240 160" className="h-32 w-48" fill="none" aria-hidden="true">
          <path d="M88 52 H152 L142 130 H98 L88 52 Z" fill="#27272A" stroke="#71717A" strokeWidth="2" />
          <rect x="82" y="40" width="76" height="12" rx="4" fill="#3F3F46" stroke="#71717A" strokeWidth="1.5" />
          <rect x="92" y="72" width="56" height="28" fill="#EA580C" opacity="0.85" />
          <path d="M108 26 C108 20 114 20 114 14" stroke="#A1A1AA" strokeWidth="2" strokeLinecap="round" />
          <path d="M126 28 C126 22 132 22 132 16" stroke="#A1A1AA" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    default:
      return <Flame className="h-10 w-10 text-orange-500" aria-hidden="true" />;
  }
}
