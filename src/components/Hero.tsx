import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight, ChevronDown, ImageOff } from 'lucide-react';
import { ART_GALLERY, PROFILE, PROJECT_01, PROJECT_02, PROJECT_03 } from '../data/portfolio';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const [imgError, setImgError] = useState(false);
  const [campaignsOpen, setCampaignsOpen] = useState(false);
  const campaignsMenuRef = useRef<HTMLDivElement>(null);

  // Subtle interactive 3D pointer tilt for the portrait frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5.5, -5.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5.5, 5.5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    if (!campaignsOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (campaignsMenuRef.current && !campaignsMenuRef.current.contains(e.target as Node)) {
        setCampaignsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCampaignsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [campaignsOpen]);

  const scrollToSection = (id: string) => {
    setCampaignsOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const campaignItems = [
    { id: PROJECT_01.id, number: PROJECT_01.number, label: PROJECT_01.shortTitle, scope: '360° Identity · Web · Merch' },
    { id: PROJECT_02.id, number: PROJECT_02.number, label: PROJECT_02.shortTitle, scope: 'Key Visual · Motorsport' },
    { id: PROJECT_03.id, number: PROJECT_03.number, label: PROJECT_03.shortTitle, scope: 'Logo · Countdown · Social' },
  ];

  return (
    <section
      id="top"
      className="relative z-20 overflow-x-clip border-b border-white/[0.08] pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pt-18 lg:pb-20"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 md:px-10">
        {/* Split Hero Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Typography & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
              className="text-[11px] sm:text-xs font-medium tracking-[0.22em] text-[#A0A0A0]"
            >
              {PROFILE.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_EDITORIAL }}
              className="mt-5 font-display text-[clamp(2.35rem,5.8vw,4.85rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-[#F5F5F5] [text-wrap:balance]"
            >
              {PROFILE.heroHeadline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE_EDITORIAL }}
              className="mt-6 max-w-[54ch] text-base sm:text-[17px] leading-[1.7] text-[#A0A0A0]"
            >
              {PROFILE.heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE_EDITORIAL }}
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <button
                type="button"
                onClick={() => scrollToSection(PROJECT_01.id)}
                className="group inline-flex items-center gap-2.5 rounded-lg bg-[#F5F5F5] px-7 py-3.5 text-sm font-semibold text-[#0A0A0A] transition-colors duration-200 hover:bg-[#E5C158] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Explore the Work</span>
                <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </button>

              <span className="text-xs sm:text-sm text-[#7A7A7A]">
                Based in <span className="text-[#C8C8C8]">{PROFILE.location}</span>
              </span>
            </motion.div>
          </div>

          {/* Right Column: Frameless Floating Caricature Portrait with 3D Tilt & Subtle Glow */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: EASE_EDITORIAL }}
              className="group/portrait relative w-full max-w-[360px] sm:max-w-[410px]"
              style={{ perspective: 1100 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              {/* Soft ambient backlight glow behind the illustration */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-radial from-[#E5C158]/18 via-[#E5C158]/5 to-transparent opacity-50 blur-3xl transition-opacity duration-500 group-hover/portrait:opacity-100"
              />

              {/* Continuous subtle floating wrapper */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 6.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {/* Interactive 3D hover tilt container (frameless, no rectangle) */}
                <motion.div
                  style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                  className="relative w-full"
                >
                  {!imgError ? (
                    <img
                      src={PROFILE.portrait.src}
                      alt={PROFILE.portrait.alt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="block w-full h-auto drop-shadow-[0_24px_48px_rgba(0,0,0,0.75)] select-none"
                    />
                  ) : (
                    <div className="flex aspect-[2/3] w-full flex-col items-center justify-center gap-3 p-6 text-center">
                      <ImageOff className="h-7 w-7 text-[#6E6E6E]" />
                      <p className="font-display text-sm font-medium text-[#D4D4D4]">
                        {PROFILE.portrait.slotName}
                      </p>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width 2-Category Editorial Index Strip Below Split */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: EASE_EDITORIAL }}
          className="mt-14 border-t border-white/[0.08] pt-7"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-8">
            {/* Category 1: Campaigns with Dropdown */}
            <div ref={campaignsMenuRef} className="relative">
              <button
                type="button"
                aria-expanded={campaignsOpen}
                aria-haspopup="menu"
                onClick={() => setCampaignsOpen((prev) => !prev)}
                className={`group flex w-full items-center justify-between gap-4 rounded-xl border py-3 px-4 text-left transition-colors duration-200 cursor-pointer ${
                  campaignsOpen
                    ? 'border-[#E5C158]/40 bg-[#141414]'
                    : 'border-white/[0.08] bg-[#101010]/70 hover:border-white/[0.16] hover:bg-[#141414]'
                }`}
              >
                <div className="flex items-baseline gap-3.5 min-w-0">
                  <span className="font-mono text-xs tabular-nums text-[#E5C158] shrink-0">
                    01–03
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-sm sm:text-base font-medium text-[#F5F5F5] group-hover:text-[#E5C158] transition-colors truncate">
                      Campaigns
                    </div>
                    <div className="mt-0.5 text-xs text-[#7E7E7E] truncate">
                      3 Selected Campaigns · Identity, Web, Merch &amp; Social
                    </div>
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 text-[#8E8E8E] transition-transform duration-200 group-hover:text-[#E5C158] shrink-0 ${
                    campaignsOpen ? 'rotate-180 text-[#E5C158]' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {campaignsOpen && (
                  <motion.div
                    role="menu"
                    aria-label="Campaigns menu"
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
                    className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-xl border border-white/[0.12] bg-[#121212] p-1.5 shadow-[0_24px_48px_rgba(0,0,0,0.75)] backdrop-blur-md"
                  >
                    {campaignItems.map((item) => (
                      <button
                        key={item.id}
                        role="menuitem"
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className="group/item flex w-full items-center justify-between gap-4 rounded-lg px-3.5 py-2.5 text-left transition-colors duration-150 hover:bg-white/[0.06] cursor-pointer"
                      >
                        <div className="flex items-baseline gap-3.5 min-w-0">
                          <span className="font-mono text-xs tabular-nums text-[#E5C158] shrink-0">
                            {item.number}
                          </span>
                          <div className="min-w-0">
                            <div className="font-display text-sm font-medium text-[#F5F5F5] group-hover/item:text-[#E5C158] transition-colors truncate">
                              {item.label}
                            </div>
                            <div className="mt-0.5 text-xs text-[#7E7E7E] truncate">
                              {item.scope}
                            </div>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-[#666666] transition-transform duration-150 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-[#E5C158] shrink-0" />
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Category 2: Art Gallery (Direct Link, No Dropdown) */}
            <button
              type="button"
              onClick={() => scrollToSection(ART_GALLERY.id)}
              className="group flex w-full items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#101010]/70 py-3 px-4 text-left transition-colors duration-200 hover:border-white/[0.16] hover:bg-[#141414] cursor-pointer"
            >
              <div className="flex items-baseline gap-3.5 min-w-0">
                <span className="font-mono text-xs tabular-nums text-[#E5C158] shrink-0">
                  ART
                </span>
                <div className="min-w-0">
                  <div className="font-display text-sm sm:text-base font-medium text-[#F5F5F5] group-hover:text-[#E5C158] transition-colors truncate">
                    {ART_GALLERY.title}
                  </div>
                  <div className="mt-0.5 text-xs text-[#7E7E7E] truncate">
                    Fine Art · Painting &amp; Mixed Media Collage
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#666666] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E5C158] shrink-0" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
