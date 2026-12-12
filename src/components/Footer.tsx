import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { BehanceIcon, InstagramIcon, LinkedInIcon } from './Icons';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mailto if clipboard is unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-16 border-t border-white/[0.08] bg-[#0D0D0D] pt-20 pb-12 sm:pt-24 sm:pb-14"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end"
        >
          {/* Left: Headline & Contact Info */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.2em] text-[#8E8E8E] uppercase">
              Contact &amp; Inquiries
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-[2.85rem] font-semibold tracking-[-0.025em] text-[#F5F5F5] leading-[1.1] [text-wrap:balance]">
              Let&apos;s create something impactful.
            </h2>

            {/* Clean unboxed contact metadata */}
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2.5 text-sm sm:text-[15px] text-[#A0A0A0]">
              <span className="text-[#D4D4D4]">{PROFILE.location}</span>
              <span className="text-white/20" aria-hidden="true">
                |
              </span>
              <span className="inline-flex items-center gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-[#F5F5F5] hover:text-[#E5C158] transition-colors underline decoration-white/20 underline-offset-4 hover:decoration-[#E5C158]"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="inline-flex h-7 items-center gap-1 rounded-md px-2 text-xs text-[#8A8A8A] hover:bg-white/[0.06] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#E5C158]" />
                      <span className="text-[#E5C158]">Copied</span>
                    </>
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </span>
              <span className="text-white/20" aria-hidden="true">
                |
              </span>
              <a
                href={PROFILE.phoneHref}
                className="font-mono text-sm tabular-nums text-[#D4D4D4] hover:text-[#E5C158] transition-colors whitespace-nowrap"
              >
                {PROFILE.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right: Action Buttons */}
          <div className="lg:col-span-5 flex flex-wrap items-center gap-3 lg:justify-end">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#F5F5F5] px-6 py-3 text-sm font-semibold text-[#0A0A0A] transition-colors duration-200 hover:bg-[#E5C158] whitespace-nowrap shrink-0"
            >
              <Mail className="h-4 w-4" />
              <span>Email Me</span>
            </a>

            <a
              href={PROFILE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.14] bg-[#141414] px-5 py-3 text-sm font-medium text-[#EAEAEA] transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.06] whitespace-nowrap shrink-0"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href={PROFILE.social.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.14] bg-[#141414] px-5 py-3 text-sm font-medium text-[#EAEAEA] transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.06] whitespace-nowrap shrink-0"
            >
              <BehanceIcon className="h-4 w-4" />
              <span>Behance</span>
            </a>

            <a
              href={PROFILE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.14] bg-[#141414] px-5 py-3 text-sm font-medium text-[#EAEAEA] transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.06] whitespace-nowrap shrink-0"
            >
              <InstagramIcon className="h-4 w-4" />
              <span>Instagram</span>
            </a>
          </div>
        </motion.div>

        {/* Bottom Quiet Copyright Bar */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-7 text-xs text-[#727272]">
          <p>
            © {new Date().getFullYear()} Narjes Bouallegue · Senior Designer &amp; Art Director
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9A9A9A] hover:text-[#F5F5F5] transition-colors cursor-pointer py-1"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
