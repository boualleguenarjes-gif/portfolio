import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArtworkItem,
  PROJECT_01,
  PROJECT_02,
  PROJECT_03,
} from '../data/portfolio';
import { ArtworkCard } from './ArtworkCard';
import { BrowserMockup } from './BrowserMockup';
import { InstagramMockup } from './InstagramMockup';

interface CampaignSectionsProps {
  onSelectArtwork: (artwork: ArtworkItem) => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

interface CampaignHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
  roles: string[];
  description: string;
}

function CampaignHeader({
  number,
  title,
  subtitle,
  roles,
  description,
}: CampaignHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
      className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10"
    >
      <div className="lg:col-span-7">
        <h2 className="font-display text-2xl sm:text-3xl md:text-[2.15rem] font-semibold tracking-[-0.02em] text-[#F5F5F5] leading-[1.15] [text-wrap:balance]">
          <span className="font-mono text-lg sm:text-xl font-normal text-[#E5C158] tabular-nums">
            {number}
          </span>
          <span className="mx-3 font-light text-white/25" aria-hidden="true">
            /
          </span>
          <span>{title}</span>
        </h2>

        {subtitle && (
          <p className="mt-2 font-display text-sm sm:text-base font-medium text-[#C9C9C9]">
            {subtitle}
          </p>
        )}

        {/* Zero-pill role metadata separated cleanly with bullets */}
        <p className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] tracking-[0.04em] text-[#9A9A9A]">
          {roles.map((role, index) => (
            <React.Fragment key={role}>
              <span>{role}</span>
              {index < roles.length - 1 && (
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
          {description}
        </p>
      </div>
    </motion.div>
  );
}

interface SubSectionHeadingProps {
  index: string;
  label: string;
  detail?: string;
}

function SubSectionHeading({ index, label, detail }: SubSectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.07] pb-3">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-xs tabular-nums text-[#787878]">{index}</span>
        <h3 className="font-display text-sm sm:text-base font-medium tracking-[0.04em] text-[#E5E5E5]">
          {label}
        </h3>
      </div>
      {detail && <span className="text-xs text-[#7E7E7E]">{detail}</span>}
    </div>
  );
}

export function CampaignSections({ onSelectArtwork }: CampaignSectionsProps) {
  // Interactive screen selector for Project 01's 5 web landing pages
  const [activeWebIndex, setActiveWebIndex] = useState(0);
  const [showAllWebPages, setShowAllWebPages] = useState(false);

  const webPages = PROJECT_01.webPages;
  const companionWebIndex = (activeWebIndex + 1) % webPages.length;
  const displayedWebPages = showAllWebPages
    ? webPages.map((page, idx) => ({ page, idx }))
    : [
        { page: webPages[activeWebIndex], idx: activeWebIndex },
        { page: webPages[companionWebIndex], idx: companionWebIndex },
      ];

  return (
    <div id="campaigns" className="divide-y divide-white/[0.08]">
      {/* ===================================================================
          PROJECT 01 — BIG COMMUNITY CRICKET TOURNAMENT
      =================================================================== */}
      <section
        id={PROJECT_01.id}
        className="scroll-mt-20 py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 md:px-10">
          <CampaignHeader
            number={PROJECT_01.number}
            title={PROJECT_01.title}
            subtitle={PROJECT_01.subtitle}
            roles={PROJECT_01.roles}
            description={PROJECT_01.description}
          />

          <div className="mt-10 sm:mt-12 space-y-16">
            {/* Row 1: Full-Frame Hero Key Visual */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
              className="space-y-5"
            >
              <SubSectionHeading
                index="01"
                label="Hero Key Visual"
                detail="Live Draw Broadcast KV · 16:9 Full Frame"
              />
              <ArtworkCard
                artwork={PROJECT_01.identityAndKv.heroKv}
                onSelect={onSelectArtwork}
                fit="full"
                captionIndex="KV"
                className="w-full"
              />
            </motion.div>

            {/* Row 2: Digital — Website Pages in Clean Minimal Browser Mockups */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
              className="space-y-5"
            >
              <div className="flex flex-col gap-4 border-b border-white/[0.07] pb-4 md:flex-row md:items-end md:justify-between">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#787878]">02</span>
                  <div>
                    <h3 className="font-display text-sm sm:text-base font-medium tracking-[0.04em] text-[#E5E5E5]">
                      UX/UI — Campaign Website Pages
                    </h3>
                    <p className="mt-0.5 text-xs text-[#7E7E7E]">
                      Interactive browser mockups · Scroll inside any frame or click to inspect full screen
                    </p>
                  </div>
                </div>

                {/* Interactive Page Switcher Controls */}
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="tablist"
                    aria-label="Tournament website screens"
                    className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#141414] p-1"
                  >
                    {webPages.map((page, idx) => {
                      const isActive = !showAllWebPages && activeWebIndex === idx;
                      const shortLabels = ['Overview', 'Shortlist', 'Bracket', 'Registered', 'Winner'];
                      return (
                        <button
                          key={page.id}
                          role="tab"
                          type="button"
                          aria-selected={isActive}
                          onClick={() => {
                            setShowAllWebPages(false);
                            setActiveWebIndex(idx);
                          }}
                          className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isActive
                              ? 'bg-[#F5F5F5] text-[#0A0A0A]'
                              : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
                          }`}
                        >
                          <span className="font-mono mr-1 opacity-65">0{idx + 1}</span>
                          {shortLabels[idx]}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAllWebPages((prev) => !prev)}
                    className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      showAllWebPages
                        ? 'border-[#E5C158]/50 bg-[#E5C158]/12 text-[#E5C158]'
                        : 'border-white/[0.1] bg-[#141414] text-[#C8C8C8] hover:border-white/25 hover:text-[#F5F5F5]'
                    }`}
                  >
                    {showAllWebPages ? 'Show 2-Up View' : `View All ${webPages.length}`}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {displayedWebPages.map(({ page, idx }) => (
                  <BrowserMockup
                    key={page.id}
                    artwork={page}
                    onSelect={onSelectArtwork}
                    indexLabel={`0${idx + 1}`}
                  />
                ))}
              </div>
            </motion.div>

            {/* Row 3: Merchandise & Apparel Rollout */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
              className="space-y-5"
            >
              <SubSectionHeading
                index="03"
                label="Merchandise, Team Kits & Event Apparel"
                detail="3 Official Jersey Colorways · Embroidered Stadium Cap"
              />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {PROJECT_01.merchandise.map((item, idx) => (
                  <ArtworkCard
                    key={item.id}
                    artwork={item}
                    onSelect={onSelectArtwork}
                    aspectClass="aspect-[3/2]"
                    fit={item.surface === 'light' ? 'contain' : 'cover'}
                    captionIndex={`M0${idx + 1}`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          PROJECT 02 — BIG TICKET F1 CAMPAIGN
      =================================================================== */}
      <section
        id={PROJECT_02.id}
        className="scroll-mt-20 py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 md:px-10">
          <CampaignHeader
            number={PROJECT_02.number}
            title={PROJECT_02.title}
            roles={PROJECT_02.roles}
            description={PROJECT_02.description}
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="mt-10 sm:mt-12"
          >
            <ArtworkCard
              artwork={PROJECT_02.heroKv}
              onSelect={onSelectArtwork}
              aspectClass="aspect-video"
              fit="cover"
              captionIndex="KV 01"
            />
          </motion.div>
        </div>
      </section>

      {/* ===================================================================
          PROJECT 03 — "DEAR BIG TICKET" CAMPAIGN
      =================================================================== */}
      <section
        id={PROJECT_03.id}
        className="scroll-mt-20 py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 md:px-10">
          <CampaignHeader
            number={PROJECT_03.number}
            title={PROJECT_03.title}
            roles={PROJECT_03.roles}
            description={PROJECT_03.description}
          />

          {/* Featured Row: Main Hero KV & Campaign Logo + Broadcast Countdown KV */}
          <div className="mt-10 sm:mt-12 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
              className="space-y-5"
            >
              <SubSectionHeading
                index="A"
                label="Campaign Logo, Main Key Visual & TV Countdown"
                detail="16:9 Broadcast & Digital Key Visuals"
              />
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {PROJECT_03.featured.map((item, idx) => (
                  <ArtworkCard
                    key={item.id}
                    artwork={item}
                    onSelect={onSelectArtwork}
                    aspectClass="aspect-video"
                    fit="cover"
                    captionIndex={`0${idx + 1}`}
                  />
                ))}
              </div>
            </motion.div>

            {/* Secondary Row: Social Media Rollout Gallery inside Instagram Post Mockups */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
              className="space-y-5"
            >
              <SubSectionHeading
                index="B"
                label="Social Media & Radio Rollout"
                detail="4:5 Instagram Feed Mockups · Click any post to inspect full resolution"
              />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {PROJECT_03.socialPosts.map((post, idx) => (
                  <InstagramMockup
                    key={post.id}
                    artwork={post}
                    onSelect={onSelectArtwork}
                    indexLabel={`0${idx + 3}`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
