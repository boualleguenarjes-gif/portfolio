import React, { useState } from 'react';
import { Maximize2, ImageOff, ChevronsUpDown } from 'lucide-react';
import { ArtworkItem } from '../data/portfolio';

interface BrowserMockupProps {
  artwork: ArtworkItem;
  onSelect: (artwork: ArtworkItem) => void;
  indexLabel?: string;
}

export function BrowserMockup({ artwork, onSelect, indexLabel }: BrowserMockupProps) {
  const [hasError, setHasError] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#141414] transition-[border-color] duration-200 hover:border-white/[0.2]">
      {/* Minimal Browser Top Chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#191919] px-4 py-2.5">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>

        <div className="min-w-0 flex-1 max-w-[300px] rounded-md bg-[#0E0E0E] px-3 py-1 text-center font-mono text-[11px] text-[#8E8E8E] truncate border border-white/[0.05]">
          {artwork.mockUrl || 'bigticket.ae/community-cricket'}
        </div>

        <button
          type="button"
          onClick={() => onSelect(artwork)}
          aria-label={`Open ${artwork.title} full screen`}
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#A0A0A0] hover:bg-white/[0.08] hover:text-[#F5F5F5] transition-colors shrink-0 cursor-pointer"
          title="Inspect full resolution"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Scrollable Webpage Viewport */}
      <div className="relative">
        <div
          onScroll={(e) => {
            if (!hasScrolled && e.currentTarget.scrollTop > 20) {
              setHasScrolled(true);
            }
          }}
          className="browser-scroll h-[420px] sm:h-[470px] w-full overflow-y-auto overflow-x-hidden bg-[#FFFFFF]"
        >
          {!hasError ? (
            <button
              type="button"
              onClick={() => onSelect(artwork)}
              className="block w-full cursor-zoom-in text-left focus-visible:outline-none"
              aria-label={`Inspect ${artwork.title} in Lightbox`}
            >
              <img
                src={artwork.src}
                alt={artwork.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setHasError(true)}
                className="block w-full h-auto"
              />
            </button>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-[#161616] p-6 text-center">
              <ImageOff className="h-6 w-6 text-[#666666]" />
              <span className="font-mono text-xs text-[#A0A0A0]">{artwork.slotName}</span>
            </div>
          )}
        </div>

        {/* Quiet scroll indicator that fades out once the visitor scrolls */}
        {!hasError && !hasScrolled && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-center bg-gradient-to-t from-black/60 via-black/20 to-transparent pt-10 pb-3"
          >
            <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0A0A0A]/85 px-2.5 py-1 text-[11px] font-medium text-[#E5E5E5] backdrop-blur-sm border border-white/10">
              <ChevronsUpDown className="h-3 w-3 text-[#E5C158]" />
              Scroll page or click to zoom
            </span>
          </div>
        )}
      </div>

      {/* Clean Footer Caption */}
      <div className="flex items-baseline justify-between gap-4 border-t border-white/[0.08] px-4 py-3.5 sm:px-5">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2.5">
            {indexLabel && (
              <span className="font-mono text-[11px] tabular-nums text-[#787878] shrink-0">
                {indexLabel}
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
          Full view
        </button>
      </div>
    </div>
  );
}
