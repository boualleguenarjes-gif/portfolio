import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ImageOff, Maximize2 } from 'lucide-react';
import { ART_GALLERY, ArtworkItem, PaintingItem } from '../data/portfolio';

interface ArtGallerySectionProps {
  onSelectArtwork: (artwork: ArtworkItem) => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

function FeaturedPaintingFrame({
  work,
  index,
  onSelect,
}: {
  work: PaintingItem;
  index: number;
  onSelect: (artwork: ArtworkItem) => void;
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
      className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-14"
    >
      {/* Left: Framed Uncropped Canvas Presentation */}
      <div className="lg:col-span-6 flex justify-center lg:justify-start">
        <figure className="group relative w-full max-w-[490px] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#141414] p-4 sm:p-6 transition-[border-color] duration-200 hover:border-[#E5C158]/40">
          <button
            type="button"
            onClick={() => onSelect(work)}
            aria-label={`Inspect ${work.title} painting in high resolution`}
            className="relative block w-full overflow-hidden rounded-xl bg-[#0D0D0D] text-left cursor-zoom-in focus-visible:outline-none"
          >
            {!hasError ? (
              <img
                src={work.src}
                alt={work.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setHasError(true)}
                className="block w-full h-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]"
              />
            ) : (
              <div className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#1A1A1A] to-[#111111] p-6 text-center">
                <ImageOff className="h-6 w-6 text-[#666666]" />
                <span className="font-mono text-xs text-[#A0A0A0]">{work.slotName}</span>
                <span className="text-xs text-[#6E6E6E]">{work.title}</span>
              </div>
            )}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0A0A0A]/80 text-[#F5F5F5] opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              <Maximize2 className="h-4 w-4" />
            </span>
          </button>
        </figure>
      </div>

      {/* Right: Curatorial Plaque & Artwork Specifications */}
      <div className="lg:col-span-6 flex flex-col items-start">
        <div className="flex items-center gap-2.5 text-xs tracking-[0.14em] text-[#9A9A9A] uppercase">
          <span className="font-mono text-[#E5C158] tabular-nums">
            Canvas {String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-white/25" aria-hidden="true">
            ·
          </span>
          <span>Original Painting</span>
        </div>

        <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#F5F5F5] [text-wrap:balance]">
          {work.title}
        </h3>

        <p className="mt-4 max-w-[54ch] text-sm sm:text-[15px] leading-[1.75] text-[#A6A6A6]">
          {work.note}
        </p>

        {/* Clean Unboxed Gallery Specifications */}
        <dl className="mt-8 w-full divide-y divide-white/[0.08] border-y border-white/[0.08]">
          <div className="flex flex-wrap items-baseline justify-between gap-3 py-3.5">
            <dt className="text-xs uppercase tracking-[0.12em] text-[#7E7E7E]">Medium</dt>
            <dd className="text-sm font-medium text-[#EAEAEA]">{work.medium}</dd>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-3 py-3.5">
            <dt className="text-xs uppercase tracking-[0.12em] text-[#7E7E7E]">Palette</dt>
            <dd className="text-sm text-[#D4D4D4]">{work.palette}</dd>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-3 py-3.5">
            <dt className="text-xs uppercase tracking-[0.12em] text-[#7E7E7E]">Signature</dt>
            <dd className="text-sm text-[#D4D4D4]">{work.signature}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => onSelect(work)}
          className="mt-8 inline-flex items-center gap-2.5 rounded-lg border border-white/[0.14] bg-[#141414] px-6 py-3 text-sm font-medium text-[#F5F5F5] transition-colors duration-200 hover:border-[#E5C158]/60 hover:text-[#E5C158] cursor-pointer whitespace-nowrap shrink-0"
        >
          <Maximize2 className="h-4 w-4" />
          <span>Inspect Full Canvas</span>
        </button>
      </div>
    </motion.article>
  );
}

function PaintingGridCard({
  work,
  index,
  onSelect,
}: {
  work: PaintingItem;
  index: number;
  onSelect: (artwork: ArtworkItem) => void;
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <motion.figure
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: EASE_EDITORIAL }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] transition-[border-color] duration-200 hover:border-[#E5C158]/40"
    >
      <button
        type="button"
        onClick={() => onSelect(work)}
        aria-label={`Inspect ${work.title} painting in high resolution`}
        className="relative w-full overflow-hidden bg-[#101010] p-4 sm:p-6 text-left cursor-zoom-in focus-visible:outline-none"
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#0B0B0B]">
          {!hasError ? (
            <img
              src={work.src}
              alt={work.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#1A1A1A] to-[#111111] p-6 text-center">
              <ImageOff className="h-6 w-6 text-[#666666]" />
              <span className="font-mono text-xs text-[#A0A0A0]">{work.slotName}</span>
            </div>
          )}
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-7 bottom-7 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0A0A0A]/80 text-[#F5F5F5] opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Maximize2 className="h-4 w-4" />
        </span>
      </button>

      <figcaption className="flex flex-1 flex-col justify-between gap-4 border-t border-white/[0.06] px-5 py-5 sm:px-6">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <div className="flex items-baseline gap-2.5 min-w-0">
              <span className="font-mono text-xs tabular-nums text-[#E5C158] shrink-0">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-lg font-medium text-[#F2F2F2] truncate">
                {work.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onSelect(work)}
              className="text-xs font-medium text-[#A0A0A0] hover:text-[#E5C158] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
            >
              Inspect
            </button>
          </div>

          <p className="mt-2.5 text-sm leading-[1.65] text-[#9A9A9A]">
            {work.note}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-white/[0.06] pt-3.5 text-xs text-[#7E7E7E]">
          <span className="text-[#C8C8C8]">{work.medium}</span>
          <span className="text-white/20" aria-hidden="true">
            ·
          </span>
          <span>{work.palette}</span>
        </div>
      </figcaption>
    </motion.figure>
  );
}

export function ArtGallerySection({ onSelectArtwork }: ArtGallerySectionProps) {
  const works = ART_GALLERY.works;
  const isSingleFeature = works.length === 1;

  return (
    <section
      id={ART_GALLERY.id}
      className="scroll-mt-20 border-t border-white/[0.08] bg-[#0B0B0B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 md:px-10">
        {/* Section Header (Distinct Category from Campaigns) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="grid grid-cols-1 gap-6 border-b border-white/[0.08] pb-10 lg:grid-cols-12 lg:items-end lg:gap-10"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.2em] text-[#E5C158] uppercase">
              {ART_GALLERY.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-[2.5rem] font-semibold tracking-[-0.025em] text-[#F5F5F5] leading-[1.1] [text-wrap:balance]">
              {ART_GALLERY.title}
            </h2>

            {/* Zero-pill discipline metadata */}
            <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] tracking-[0.04em] text-[#9A9A9A]">
              {ART_GALLERY.disciplines.map((item, idx) => (
                <React.Fragment key={item}>
                  <span>{item}</span>
                  {idx < ART_GALLERY.disciplines.length - 1 && (
                    <span className="text-[#E5C158]/60" aria-hidden="true">
                      •
                    </span>
                  )}
                </React.Fragment>
              ))}
            </p>
          </div>

          <div className="lg:col-span-5">
            <p className="max-w-[54ch] text-sm sm:text-[15px] leading-[1.7] text-[#A0A0A0]">
              {ART_GALLERY.description}
            </p>
          </div>
        </motion.div>

        {/* Paintings Showcase */}
        <div className="mt-12 sm:mt-14">
          {isSingleFeature ? (
            <FeaturedPaintingFrame
              work={works[0]}
              index={0}
              onSelect={onSelectArtwork}
            />
          ) : (
            <div
              className={`grid grid-cols-1 gap-8 md:grid-cols-2 ${
                works.length === 3 || works.length >= 5 ? 'lg:grid-cols-3' : 'lg:gap-10'
              }`}
            >
              {works.map((work, idx) => (
                <PaintingGridCard
                  key={work.id}
                  work={work}
                  index={idx}
                  onSelect={onSelectArtwork}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
