import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { BehanceIcon, InstagramIcon, LinkedInIcon } from './Icons';

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    if (targetId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0A0A0A]/88 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-[#0A0A0A]/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 sm:gap-6 px-4 sm:px-8 md:px-10">
        {/* Zone 1: Single-line wordmark */}
        <a
          href="#top"
          onClick={(e) => handleScrollTo(e, 'top')}
          className="font-display text-[11px] sm:text-sm font-semibold tracking-[0.12em] sm:tracking-[0.18em] text-[#F5F5F5] hover:text-[#E5C158] transition-colors whitespace-nowrap shrink-0"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2 & 3: Navigation links + Social icon links */}
        <div className="flex items-center gap-2.5 sm:gap-8 shrink-0">
          <nav aria-label="Primary navigation" className="flex items-center gap-2.5 sm:gap-7">
            <a
              href="#project-01"
              onClick={(e) => handleScrollTo(e, 'project-01')}
              className="relative text-[11px] sm:text-sm font-medium text-[#A0A0A0] hover:text-[#F5F5F5] transition-colors whitespace-nowrap shrink-0 py-2 after:content-[''] after:absolute after:left-0 after:bottom-1 after:h-[1px] after:w-0 after:bg-[#E5C158] after:transition-all after:duration-200 hover:after:w-full"
            >
              Campaigns
            </a>
            <a
              href="#art-gallery"
              onClick={(e) => handleScrollTo(e, 'art-gallery')}
              className="relative text-[11px] sm:text-sm font-medium text-[#A0A0A0] hover:text-[#F5F5F5] transition-colors whitespace-nowrap shrink-0 py-2 after:content-[''] after:absolute after:left-0 after:bottom-1 after:h-[1px] after:w-0 after:bg-[#E5C158] after:transition-all after:duration-200 hover:after:w-full"
            >
              Art Gallery
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, 'contact')}
              className="relative text-[11px] sm:text-sm font-medium text-[#A0A0A0] hover:text-[#F5F5F5] transition-colors whitespace-nowrap shrink-0 py-2 after:content-[''] after:absolute after:left-0 after:bottom-1 after:h-[1px] after:w-0 after:bg-[#E5C158] after:transition-all after:duration-200 hover:after:w-full"
            >
              Contact
            </a>
          </nav>

          <span className="hidden sm:inline-block h-4 w-[1px] bg-white/12" aria-hidden="true" />

          <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
            <a
              href={PROFILE.social.behance}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Behance portfolio"
              title="Behance"
              className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg text-[#A0A0A0] hover:text-[#F5F5F5] hover:bg-white/[0.06] transition-colors"
            >
              <BehanceIcon className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" />
            </a>
            <a
              href={PROFILE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg text-[#A0A0A0] hover:text-[#F5F5F5] hover:bg-white/[0.06] transition-colors"
            >
              <LinkedInIcon className="w-[15px] h-[15px] sm:w-[17px] sm:h-[17px]" />
            </a>
            <a
              href={PROFILE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram art profile"
              title="Instagram"
              className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg text-[#A0A0A0] hover:text-[#F5F5F5] hover:bg-white/[0.06] transition-colors"
            >
              <InstagramIcon className="w-[15px] h-[15px] sm:w-[17px] sm:h-[17px]" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
