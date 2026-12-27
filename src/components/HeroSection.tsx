import { ArrowDownRight, ArrowRight, Sparkles, Sun, Zap } from 'lucide-react';
import { ASSETS, HERO_SPECS } from '../data/siteContent';
import { THEME_PRESETS, type SpectrumId } from '../utils/themeEngine';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  presetId: SpectrumId;
  blacklightOn: boolean;
  onSelectPreset: (id: SpectrumId) => void;
  onToggleBlacklight: () => void;
}

export function HeroSection({
  presetId,
  blacklightOn,
  onSelectPreset,
  onToggleBlacklight,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-[rgb(var(--uv-secondary-rgb)/0.28)]"
    >
      {/* Full-bleed dystopian rain alley background with measured contrast scrim */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <ResilientImage
          src={ASSETS.heroAlley}
          alt=""
          fallbackTitle=""
          eager
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05020d]/85 via-[#070316]/80 to-[#05020d]" />
        <div className="absolute inset-0 manga-halftone opacity-35" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: headline & actions */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#c0c8e4] mb-4">
                <span className="neon-text-tertiary">Free Forever</span>
                <span aria-hidden="true" className="mx-2 text-[#8b95b8]">·</span>
                <span>Companion App &amp; Desktop OS</span>
              </p>

              <h1 className="font-display-cyber text-[clamp(2.85rem,5.4vw,4.7rem)] font-bold leading-[0.98] tracking-[-0.015em] text-[#f2f5ff]">
                Mischievous software built for{' '}
                <span className="neon-text-primary anime-neon-flicker">blacklight</span>{' '}
                machines.
              </h1>

              <p className="mt-5 text-base lg:text-[17px] leading-relaxed text-[#c0c8e4] max-w-[44ch]">
                Meet <strong className="font-semibold text-[#f2f5ff]">Naughty Platypus</strong> and{' '}
                <strong className="font-semibold text-[#f2f5ff]">PlatypiOS</strong> — fast,
                cyberpunk-grade tools packed with animated Gotchis, zero accounts, and completely
                free downloads.
              </p>
            </div>

            <div className="mt-8 space-y-6">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href="#downloads"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 neon-button-primary"
                >
                  Download Free
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#gotchis"
                  className="inline-flex min-h-[46px] items-center gap-1.5 text-sm font-semibold text-[#f2f5ff] whitespace-nowrap shrink-0 hover:text-[var(--uv-primary)] transition-colors duration-150"
                >
                  View all Gotchis
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              {/* Blacklight & Neon Spectrum Switcher */}
              <div className="uv-frame rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#c0c8e4]">
                    Blacklight spectrum
                  </span>
                  <button
                    type="button"
                    onClick={onToggleBlacklight}
                    aria-pressed={blacklightOn}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      blacklightOn
                        ? 'border-[var(--uv-primary)] bg-[rgb(var(--uv-primary-rgb)/0.16)] text-[var(--uv-primary)]'
                        : 'border-[#3a4058] bg-[#141726] text-[#c0c8e4] hover:text-white'
                    }`}
                  >
                    {blacklightOn ? (
                      <>
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        Blacklight On
                      </>
                    ) : (
                      <>
                        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                        Blacklight Dim
                      </>
                    )}
                  </button>
                </div>

                <div
                  role="group"
                  aria-label="Neon color spectrum presets"
                  className="grid grid-cols-2 gap-2"
                >
                  {THEME_PRESETS.map((preset) => {
                    const active = preset.id === presetId;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => onSelectPreset(preset.id)}
                        aria-pressed={active}
                        className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-medium whitespace-nowrap transition-all duration-150 ${
                          active
                            ? 'border-[var(--uv-primary)] bg-[rgb(var(--uv-primary-rgb)/0.14)] text-white shadow-[0_0_18px_rgb(var(--uv-primary-rgb)/0.22)]'
                            : 'border-[rgb(var(--uv-secondary-rgb)/0.28)] bg-[#0c071e]/75 text-[#c0c8e4] hover:border-[var(--uv-secondary)] hover:text-white'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{
                            background: `linear-gradient(135deg, ${preset.primary}, ${preset.secondary})`,
                            boxShadow: active ? `0 0 10px ${preset.primary}` : undefined,
                          }}
                        />
                        <span className="truncate">{preset.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right column: BOTH product logos front and center with anime UV aura */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 h-full">
              {/* Product Logo 1: Naughty Platypus App */}
              <a
                href="#app"
                className="group anime-glint-container anime-aura-ring uv-frame-cyan uv-frame-hover relative flex flex-col items-center justify-center gap-6 rounded-2xl p-6 sm:p-8 text-center"
              >
                <div className="relative w-full max-w-[270px] aspect-square flex items-center justify-center">
                  <div className="anime-aura-orb" aria-hidden="true" />
                  <div className="anime-float relative z-10 h-full w-full overflow-hidden rounded-2xl border border-[rgb(var(--uv-primary-rgb)/0.65)] bg-[#06020e] shadow-[0_0_46px_rgb(var(--uv-primary-rgb)/0.38)]">
                    <ResilientImage
                      src={ASSETS.logoNaughtyPlatypus}
                      alt="Naughty Platypus cyber neon mascot logo featuring a stylized platypus with a glowing cyber cyan visor, ultraviolet purple crest, and acid green bill"
                      fallbackTitle="Naughty Platypus Logo"
                      eager
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="relative z-10">
                  <p className="text-xs font-medium text-[#c0c8e4]">
                    Companion App <span aria-hidden="true" className="mx-1.5 text-[#8b95b8]">·</span> Desktop
                  </p>
                  <h2 className="mt-1 font-display-cyber text-3xl sm:text-4xl font-bold tracking-wide text-[#f2f5ff] group-hover:neon-text-primary transition-all">
                    Naughty Platypus
                  </h2>
                  <p className="mt-1.5 text-xs text-[#c0c8e4]">
                    macOS · Windows · Linux · Gotchis
                  </p>
                </div>
              </a>

              {/* Product Logo 2: PlatypiOS */}
              <a
                href="#platypios"
                className="group anime-glint-container anime-aura-ring uv-frame uv-frame-hover relative flex flex-col items-center justify-center gap-6 rounded-2xl p-6 sm:p-8 text-center"
              >
                <div className="relative w-full max-w-[270px] aspect-square flex items-center justify-center">
                  <div className="anime-aura-orb" aria-hidden="true" />
                  <div className="anime-float-delayed relative z-10 h-full w-full overflow-hidden rounded-2xl border border-[rgb(var(--uv-tertiary-rgb)/0.65)] bg-[#06020e] shadow-[0_0_46px_rgb(var(--uv-secondary-rgb)/0.38)]">
                    <ResilientImage
                      src={ASSETS.logoPlatypios}
                      alt="PlatypiOS geometric cyber logo emblem with glowing cyan, acid green, and ultraviolet purple circuit traces around a hexagonal core"
                      fallbackTitle="PlatypiOS Logo"
                      eager
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="relative z-10">
                  <p className="text-xs font-medium text-[#c0c8e4]">
                    Operating System <span aria-hidden="true" className="mx-1.5 text-[#8b95b8]">·</span> Bootable
                  </p>
                  <h2 className="mt-1 font-display-cyber text-3xl sm:text-4xl font-bold tracking-wide text-[#f2f5ff] group-hover:neon-text-tertiary transition-all">
                    PlatypiOS
                  </h2>
                  <p className="mt-1.5 text-xs text-[#c0c8e4]">
                    BillWM · x86_64 · Pi 5 ARM64
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Full-width tabular specs strip */}
        <dl className="mt-12 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 border-t border-[rgb(var(--uv-secondary-rgb)/0.32)] pt-8">
          {HERO_SPECS.map((item, idx) => (
            <div key={item.label}>
              <dt
                className={`font-mono text-2xl lg:text-[32px] font-semibold tracking-tight tabular-nums ${
                  idx % 3 === 0
                    ? 'neon-text-primary'
                    : idx % 3 === 1
                    ? 'neon-text-tertiary'
                    : 'neon-text-secondary'
                }`}
              >
                {item.value}
              </dt>
              <dd className="mt-1 text-sm text-[#c0c8e4] leading-snug">
                {item.label}
              </dd>
            </div>
          ))}
        </dl>

        {/* Quick jump hint to Gotchis */}
        <div className="mt-6 flex items-center gap-2 text-xs text-[#8b95b8]">
          <Zap className="h-3.5 w-3.5 text-[var(--uv-tertiary)]" aria-hidden="true" />
          <span>Both products include Voltix, Nox, Moss, and Nova with interactive anime aura bursts below.</span>
        </div>
      </div>
    </section>
  );
}
