import React, { useState } from 'react';
import { Maximize2, ImageOff } from 'lucide-react';
import { ArtworkItem } from '../data/portfolio';

interface ArtworkCardProps {
  artwork: ArtworkItem;
  onSelect: (artwork: ArtworkItem) => void;
  /** Aspect ratio Tailwind class for the media viewport (e.g., "aspect-video", "aspect-[4/5]") */
  aspectClass?: string;
  /** How image fills container: cover for cropped fills, contain for padded studio kits, full for exact uncropped edge-to-edge */
  fit?: 'cover' | 'contain' | 'full';
  /** Optional index label shown subtly beside title */
  captionIndex?: string;
  className?: string;
}

export function ArtworkCard({
  artwork,
  onSelect,
  aspectClass = 'aspect-video',
  fit = 'cover',
  captionIndex,
  className = '',
}: ArtworkCardProps) {
  const [hasError, setHasError] = useState(false);

  const surfaceBg =
    artwork.surface === 'light'
      ? 'bg-[#F6F6F4]'
      : artwork.surface === 'gallery'
        ? 'bg-radial from-[#201D18] via-[#151515] to-[#101010]'
        : 'bg-[#121212]';

  return (
    <figure
      className={`group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] transition-[border-color] duration-200 hover:border-white/[0.18] ${className}`}
    >
      <button
        type="button"
        onClick={() => onSelect(artwork)}
        aria-label={`Inspect ${artwork.title} in high resolution`}
        className={`relative w-full overflow-hidden text-left cursor-zoom-in focus-visible:outline-none ${
          fit === 'full' ? '' : aspectClass
        } ${surfaceBg}`}
      >
        {!hasError ? (
          <img
            src={artwork.src}
            alt={artwork.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              fit === 'full'
                ? 'block w-full h-auto group-hover:scale-[1.015]'
                : fit === 'contain'
                  ? 'h-full w-full object-contain p-5 sm:p-7 group-hover:scale-[1.035]'
                  : 'h-full w-full object-cover group-hover:scale-[1.035]'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#1A1A1A] to-[#111111] p-6 text-center">
            <ImageOff className="h-6 w-6 text-[#666666]" />
            <span className="font-mono text-xs text-[#A0A0A0]">{artwork.slotName}</span>
            <span className="text-xs text-[#6E6E6E]">{artwork.title}</span>
          </div>
        )}

        {/* Quiet corner zoom affordance */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0A0A0A]/80 text-[#F5F5F5] opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Maximize2 className="h-4 w-4" />
        </span>
      </button>

      <figcaption className="flex items-baseline justify-between gap-4 border-t border-white/[0.06] px-4 py-3.5 sm:px-5">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2.5">
            {captionIndex && (
              <span className="font-mono text-[11px] tabular-nums text-[#787878] shrink-0">
                {captionIndex}
              </span>
            )}
            <p className="font-display text-sm font-medium text-[#EAEAEA] truncate">
              {artwork.title}
            </p>
          </div>
          <p className="mt-0.5 text-xs text-[#868686] truncate">
            {artwork.deliverable}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelect(artwork)}
          className="text-xs font-medium text-[#A0A0A0] hover:text-[#E5C158] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
        >
          View
        </button>
      </figcaption>
    </figure>
  );
}
