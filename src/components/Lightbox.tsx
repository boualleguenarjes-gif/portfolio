import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { ArtworkItem } from '../data/portfolio';

interface LightboxProps {
  artworks: ArtworkItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({
  artworks,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const [zoomed, setZoomed] = useState(false);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < artworks.length;
  const current = isOpen ? artworks[activeIndex] : null;

  // Reset zoom when switching images
  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  // Keyboard navigation & scroll lock
  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % artworks.length);
      } else if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + artworks.length) % artworks.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, artworks.length, onClose, onNavigate]);

  const handlePrev = () => {
    if (activeIndex === null) return;
    onNavigate((activeIndex - 1 + artworks.length) % artworks.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    onNavigate((activeIndex + 1) % artworks.length);
  };

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#050505]/95 backdrop-blur-xl"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-4 py-3.5 sm:px-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-[11px] font-medium tracking-[0.14em] text-[#E5C158] uppercase truncate">
                {current.campaign}
              </p>
              <p className="mt-0.5 font-display text-sm sm:text-base font-medium text-[#F5F5F5] truncate">
                {current.title}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline-block font-mono text-xs tabular-nums text-[#8E8E8E] mr-2">
                {String(activeIndex + 1).padStart(2, '0')} / {String(artworks.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Fit image to screen' : 'Zoom in to inspect detail'}
                title={zoomed ? 'Fit to screen' : 'Zoom in'}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 text-xs font-medium text-[#E5E5E5] hover:bg-white/[0.1] transition-colors cursor-pointer"
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="h-4 w-4" />
                    <span className="hidden sm:inline">Fit</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-4 w-4" />
                    <span className="hidden sm:inline">Zoom</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-white/[0.06] text-[#F5F5F5] hover:bg-white/[0.14] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Main Image Stage */}
          <div className="relative flex flex-1 min-h-0 items-center justify-center overflow-hidden">
            {/* Previous Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous artwork"
              className="absolute left-3 sm:left-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/14 bg-[#0A0A0A]/80 text-[#F5F5F5] backdrop-blur-md hover:border-[#E5C158]/50 hover:text-[#E5C158] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Media Viewport */}
            <div
              className={`flex h-full w-full justify-center px-14 sm:px-20 py-5 ${
                zoomed || current.isWebPage
                  ? 'overflow-auto items-start'
                  : 'items-center overflow-hidden'
              }`}
              onClick={onClose}
            >
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className={`relative rounded-xl overflow-hidden shadow-2xl ${
                  current.surface === 'light'
                    ? 'bg-[#F6F6F4] p-4 sm:p-6'
                    : current.surface === 'gallery'
                      ? 'bg-[#141414] p-6 sm:p-8 border border-white/10'
                      : ''
                } ${!zoomed && !current.isWebPage ? 'my-auto' : 'my-2'}`}
              >
                <img
                  src={current.src}
                  alt={current.alt}
                  referrerPolicy="no-referrer"
                  onClick={() => setZoomed((z) => !z)}
                  className={`block rounded-lg transition-all duration-200 ${
                    zoomed
                      ? 'w-auto max-w-none sm:max-w-[1400px] h-auto cursor-zoom-out'
                      : current.isWebPage
                        ? 'w-full max-w-[920px] h-auto cursor-zoom-in'
                        : 'max-h-[76vh] max-w-[82vw] w-auto h-auto object-contain cursor-zoom-in'
                  }`}
                />
              </motion.div>
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next artwork"
              className="absolute right-3 sm:right-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/14 bg-[#0A0A0A]/80 text-[#F5F5F5] backdrop-blur-md hover:border-[#E5C158]/50 hover:text-[#E5C158] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom Metadata Bar */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-4 py-3 sm:px-7 text-xs text-[#909090]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-[#D4D4D4]">{current.deliverable}</span>
              <span className="text-white/20" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-[11px] text-[#7A7A7A]">
                Slot: {current.slotName}
              </span>
            </div>

            <div className="flex items-center gap-4 text-[11px] text-[#787878]">
              <span className="sm:hidden font-mono tabular-nums text-[#A0A0A0]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(artworks.length).padStart(2, '0')}
              </span>
              <span className="hidden md:inline">Use ← / → to browse · ESC to close</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
