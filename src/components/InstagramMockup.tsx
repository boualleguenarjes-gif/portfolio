import React, { useState } from 'react';
import {
  Bookmark,
  Heart,
  ImageOff,
  Maximize2,
  MessageCircle,
  Send,
} from 'lucide-react';
import { ArtworkItem } from '../data/portfolio';

interface InstagramMockupProps {
  artwork: ArtworkItem;
  onSelect: (artwork: ArtworkItem) => void;
  indexLabel?: string;
}

export function InstagramMockup({
  artwork,
  onSelect,
  indexLabel,
}: InstagramMockupProps) {
  const [hasError, setHasError] = useState(false);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#141414] transition-[border-color] duration-200 hover:border-white/[0.2]">
      {/* Instagram Top Bar */}
      <div className="flex items-center justify-between gap-2.5 border-b border-white/[0.06] px-3.5 py-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          {/* Story Ring Avatar */}
          <div
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[1.5px]"
          >
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0E0E0E] text-[9px] font-display font-bold tracking-tight text-[#F5F5F5]">
              BT
            </div>
          </div>

          <div className="min-w-0 leading-tight">
            <div className="flex items-center gap-1">
              <span className="text-xs font-semibold text-[#F5F5F5] truncate">
                bigticket.ae
              </span>
              {/* Verified checkmark */}
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-[#3897F0]"
                fill="currentColor"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.41 14.59L6.41 12.4l1.41-1.41 2.77 2.76 5.59-5.59 1.41 1.42-7 7.01z" />
              </svg>
            </div>
            <p className="text-[10px] text-[#848484] truncate">
              Dear Big Ticket · Season 3
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelect(artwork)}
          aria-label={`Inspect ${artwork.title} in high resolution`}
          title="Inspect full resolution"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#8E8E8E] hover:bg-white/[0.06] hover:text-[#F5F5F5] transition-colors cursor-pointer"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* 4:5 Feed Artwork Viewport */}
      <button
        type="button"
        onClick={() => onSelect(artwork)}
        aria-label={`Open ${artwork.title} in Lightbox`}
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#0E0E0E] text-left cursor-zoom-in focus-visible:outline-none"
      >
        {!hasError ? (
          <img
            src={artwork.src}
            alt={artwork.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#161616] p-5 text-center">
            <ImageOff className="h-6 w-6 text-[#666666]" />
            <span className="font-mono text-xs text-[#A0A0A0]">{artwork.slotName}</span>
          </div>
        )}
      </button>

      {/* Instagram Interaction Row */}
      <div className="flex items-center justify-between px-3 pt-2.5 pb-1">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setLiked((prev) => !prev)}
            aria-label={liked ? 'Unlike post' : 'Like post'}
            aria-pressed={liked}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#EAEAEA] hover:text-white transition-colors cursor-pointer"
          >
            <Heart
              className={`h-[18px] w-[18px] transition-transform duration-150 ${
                liked ? 'fill-[#FF3040] text-[#FF3040] scale-110' : ''
              }`}
            />
          </button>
          <button
            type="button"
            onClick={() => onSelect(artwork)}
            aria-label={`Inspect ${artwork.title}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#EAEAEA] hover:text-[#E5C158] transition-colors cursor-pointer"
          >
            <MessageCircle className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            onClick={() => onSelect(artwork)}
            aria-label={`View ${artwork.title}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#EAEAEA] hover:text-[#E5C158] transition-colors cursor-pointer"
          >
            <Send className="h-[17px] w-[17px]" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setSaved((prev) => !prev)}
          aria-label={saved ? 'Remove bookmark' : 'Save post'}
          aria-pressed={saved}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#EAEAEA] hover:text-[#E5C158] transition-colors cursor-pointer"
        >
          <Bookmark
            className={`h-[18px] w-[18px] transition-colors ${
              saved ? 'fill-[#E5C158] text-[#E5C158]' : ''
            }`}
          />
        </button>
      </div>

      {/* Caption & Deliverable Footer */}
      <div className="px-3.5 pt-1 pb-3.5">
        <p className="text-xs leading-[1.45] text-[#D6D6D6] line-clamp-2">
          <span className="font-semibold text-[#F5F5F5] mr-1.5">bigticket.ae</span>
          <span>{artwork.title}</span>
        </p>

        <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-[#7E7E7E]">
          <span className="truncate">
            {indexLabel && (
              <span className="font-mono tabular-nums mr-1.5 text-[#686868]">
                {indexLabel}
              </span>
            )}
            {artwork.deliverable}
          </span>

          <button
            type="button"
            onClick={() => onSelect(artwork)}
            className="font-medium text-[#A0A0A0] hover:text-[#E5C158] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            View
          </button>
        </div>
      </div>
    </article>
  );
}
