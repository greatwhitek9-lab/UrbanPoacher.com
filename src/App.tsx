/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AppShowcase } from './components/AppShowcase';
import { ArchitectureAndProof } from './components/ArchitectureAndProof';
import { DownloadsSection } from './components/DownloadsSection';
import { FeatureShowcaseGrid } from './components/FeatureShowcaseGrid';
import { Footer } from './components/Footer';
import { GotchiGallerySection } from './components/GotchiGallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PlatypiOSSimulator } from './components/PlatypiOSSimulator';
import { WaitlistSection } from './components/WaitlistSection';
import { DEFAULT_TUNING, generateThemeVars, type SpectrumId } from './utils/themeEngine';

export default function App() {
  const [presetId, setPresetId] = useState<SpectrumId>(DEFAULT_TUNING.presetId);
  const [blacklightOn, setBlacklightOn] = useState<boolean>(DEFAULT_TUNING.blacklightOn);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.blacklight = blacklightOn ? 'on' : 'off';

    const vars = generateThemeVars({
      ...DEFAULT_TUNING,
      presetId,
      blacklightOn,
    });

    Object.entries(vars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  }, [presetId, blacklightOn]);

  return (
    <div className="relative min-h-screen bg-[var(--bg-void)] text-[#f2f5ff]">
      {/* Fixed optical blacklight UV atmosphere layers */}
      <div className="blacklight-backdrop" aria-hidden="true" />
      <div className="blacklight-grid" aria-hidden="true" />
      <div className="blacklight-scanlines" aria-hidden="true" />

      <div className="relative z-10">
        <Header />
        <main>
          <HeroSection
            presetId={presetId}
            blacklightOn={blacklightOn}
            onSelectPreset={setPresetId}
            onToggleBlacklight={() => setBlacklightOn((prev) => !prev)}
          />
          <FeatureShowcaseGrid />
          <GotchiGallerySection />
          <AppShowcase />
          <PlatypiOSSimulator />
          <ArchitectureAndProof />
          <DownloadsSection />
          <WaitlistSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
