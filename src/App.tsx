/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import { ALL_ARTWORKS, ArtworkItem } from './data/portfolio';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CampaignSections } from './components/CampaignSections';
import { ArtGallerySection } from './components/ArtGallerySection';
import { Footer } from './components/Footer';
import { Lightbox } from './components/Lightbox';

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleSelectArtwork = useCallback((artwork: ArtworkItem) => {
    const idx = ALL_ARTWORKS.findIndex((item) => item.id === artwork.id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
        <Header />

        <main>
          <Hero />
          <CampaignSections onSelectArtwork={handleSelectArtwork} />
          <ArtGallerySection onSelectArtwork={handleSelectArtwork} />
        </main>

        <Footer />

        <Lightbox
          artworks={ALL_ARTWORKS}
          activeIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onNavigate={setLightboxIndex}
        />
      </div>
    </MotionConfig>
  );
}
