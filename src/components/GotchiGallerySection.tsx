import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, X, Zap } from 'lucide-react';
import { GOTCHIS } from '../data/siteContent';
import { filterGotchis, type GotchiElement, type GotchiProfile } from '../utils/themeEngine';
import { ResilientImage } from './ResilientImage';

const ELEMENTS: GotchiElement[] = ['All', 'Cyber Cyan', 'Ultraviolet', 'Acid Green', 'Plasma'];

export function GotchiGallerySection() {
  const [elementFilter, setElementFilter] = useState<GotchiElement>('All');
  const [burstIds, setBurstIds] = useState<Record<string, number>>({});
  const [selectedGotchi, setSelectedGotchi] = useState<GotchiProfile | null>(null);
  const [modalBurstCount, setModalBurstCount] = useState(0);

  const visibleGotchis = filterGotchis(GOTCHIS, elementFilter);

  const triggerCardBurst = (id: string) => {
    setBurstIds((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const triggerModalBurst = () => {
    setModalBurstCount((prev) => prev + 1);
  };

  const stepSelected = (direction: -1 | 1) => {
    if (!selectedGotchi) return;
    const currentIndex = GOTCHIS.findIndex((g) => g.id === selectedGotchi.id);
    const nextIndex = (currentIndex + direction + GOTCHIS.length) % GOTCHIS.length;
    setSelectedGotchi(GOTCHIS[nextIndex]);
    setModalBurstCount((prev) => prev + 1);
  };

  useEffect(() => {
    if (!selectedGotchi) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedGotchi(null);
      } else if (event.key === 'ArrowRight') {
        stepSelected(1);
      } else if (event.key === 'ArrowLeft') {
        stepSelected(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section
      id="gotchis"
      className="relative py-20 lg:py-28 border-b border-[rgb(var(--uv-secondary-rgb)/0.28)]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-sm font-semibold neon-text-plasma mb-2">
              Meet All Four Gotchis
            </p>
            <h2 className="font-display-cyber text-[clamp(2.2rem,3.6vw,3.1rem)] font-bold leading-[1.05] text-[#f2f5ff]">
              Anime-styled companions living right on your screen.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter Gotchis by neon element"
            className="inline-flex flex-wrap lg:flex-nowrap items-center gap-1 rounded-xl border border-[rgb(var(--uv-secondary-rgb)/0.34)] bg-[#0b071b]/90 p-1.5 self-start lg:self-auto shrink-0"
          >
            {ELEMENTS.map((el) => {
              const active = elementFilter === el;
              return (
                <button
                  key={el}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setElementFilter(el)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-all duration-150 ${
                    active
                      ? 'bg-[var(--uv-primary)] text-[#04020c] shadow-[0_0_16px_rgb(var(--uv-primary-rgb)/0.55)]'
                      : 'text-[#c0c8e4] hover:text-white hover:bg-white/10'
                  }`}
                >
                  {el}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mb-8 text-sm text-[#c0c8e4]">
          Showing <span className="font-mono tabular-nums text-[var(--uv-primary)]">{visibleGotchis.length}</span>{' '}
          {visibleGotchis.length === 1 ? 'Gotchi' : 'Gotchis'} · Click any screenshot to inspect full-size or press{' '}
          <span className="text-[#f2f5ff] font-medium">Trigger Aura</span> for an anime charge burst.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {visibleGotchis.map((gotchi, idx) => {
            const burstToken = burstIds[gotchi.id] ?? 0;
            return (
              <article
                key={gotchi.id}
                data-testid={`gotchi-card-${gotchi.id}`}
                className={`group uv-frame uv-frame-hover relative flex flex-col overflow-hidden rounded-2xl ${
                  burstToken > 0 ? 'anime-charge-active' : ''
                }`}
                style={{
                  borderColor: `${gotchi.accentHex}55`,
                  boxShadow: `0 0 28px ${gotchi.accentHex}22`,
                }}
              >
                {/* Screenshot viewport with anime burst overlay */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedGotchi(gotchi);
                    setModalBurstCount(1);
                  }}
                  aria-label={`Inspect ${gotchi.name} full-screen anime screenshot`}
                  className="anime-glint-container relative block w-full overflow-hidden border-b border-white/10 bg-[#04020a] text-left cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ResilientImage
                      src={gotchi.image}
                      alt={gotchi.alt}
                      fallbackTitle={`${gotchi.name} Gotchi Screenshot`}
                      className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04] ${
                        idx % 2 === 0 ? 'anime-float' : 'anime-float-delayed'
                      }`}
                    />
                  </div>

                  {/* Speedlines flash overlay when triggered */}
                  {burstToken > 0 && (
                    <div
                      key={burstToken}
                      aria-hidden="true"
                      className="anime-speedlines anime-burst-active pointer-events-none absolute inset-0"
                    />
                  )}
                </button>

                {/* Metadata & interactive aura control */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs text-[#c0c8e4] mb-1.5">
                      <span style={{ color: gotchi.accentHex }} className="font-semibold">
                        {gotchi.element}
                      </span>
                      <span aria-hidden="true" className="mx-1.5 text-[#8b95b8]">·</span>
                      <span>{gotchi.archetype}</span>
                      <span aria-hidden="true" className="mx-1.5 text-[#8b95b8]">·</span>
                      <span className="font-mono tabular-nums">{gotchi.level}</span>
                    </p>

                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display-cyber text-3xl font-bold text-[#f2f5ff]">
                        {gotchi.name}
                      </h3>
                      <span className="font-mono text-xs text-[#c0c8e4] tabular-nums">
                        Energy {gotchi.energy}%
                      </span>
                    </div>

                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${gotchi.energy}%`,
                          background: `linear-gradient(90deg, ${gotchi.accentHex}, ${gotchi.secondaryHex})`,
                          boxShadow: `0 0 12px ${gotchi.accentHex}`,
                        }}
                      />
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#c0c8e4]">
                      {gotchi.bio}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <span className="text-xs text-[#c0c8e4]">
                      Move: <strong className="text-[#f2f5ff] font-medium">{gotchi.signatureMove}</strong>
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => triggerCardBurst(gotchi.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all hover:brightness-110"
                        style={{
                          borderColor: `${gotchi.accentHex}99`,
                          color: gotchi.accentHex,
                          backgroundColor: `${gotchi.accentHex}18`,
                        }}
                      >
                        <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                        Trigger Aura
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedGotchi(gotchi);
                          setModalBurstCount(1);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#f2f5ff] whitespace-nowrap shrink-0 hover:border-[var(--uv-primary)] hover:text-[var(--uv-primary)] transition-colors"
                      >
                        Inspect
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Anime Lightbox Modal */}
      {selectedGotchi && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gotchi-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04020a]/92 p-4 sm:p-8 backdrop-blur-xl"
          onClick={() => setSelectedGotchi(null)}
        >
          <div
            className="uv-frame-cyan relative w-full max-w-4xl overflow-hidden rounded-2xl border bg-[#090418]"
            style={{
              borderColor: `${selectedGotchi.accentHex}aa`,
              boxShadow: `0 0 64px ${selectedGotchi.accentHex}38`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top modal bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-2 text-xs text-[#c0c8e4]">
                <span style={{ color: selectedGotchi.accentHex }} className="font-semibold">
                  {selectedGotchi.element}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedGotchi.habitat}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{selectedGotchi.level}</span>
              </div>

              <button
                type="button"
                aria-label="Close Gotchi viewer"
                onClick={() => setSelectedGotchi(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#f2f5ff] hover:border-[var(--uv-primary)] hover:text-[var(--uv-primary)] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal visual stage */}
            <div className="relative bg-[#04020a] overflow-hidden">
              <div className="aspect-[4/3] max-h-[58vh] w-full overflow-hidden flex items-center justify-center">
                <ResilientImage
                  src={selectedGotchi.image}
                  alt={selectedGotchi.alt}
                  fallbackTitle={selectedGotchi.name}
                  className={`h-full w-full object-contain ${
                    modalBurstCount > 0 ? 'anime-charge-active' : ''
                  }`}
                />
              </div>

              {modalBurstCount > 0 && (
                <div
                  key={modalBurstCount}
                  aria-hidden="true"
                  className="anime-speedlines anime-burst-active pointer-events-none absolute inset-0"
                />
              )}

              <button
                type="button"
                aria-label="Previous Gotchi"
                onClick={() => stepSelected(-1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#060312]/80 text-white hover:border-[var(--uv-primary)] hover:text-[var(--uv-primary)] transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                aria-label="Next Gotchi"
                onClick={() => stepSelected(1)}
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#060312]/80 text-white hover:border-[var(--uv-primary)] hover:text-[var(--uv-primary)] transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Modal info footer */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 p-5 sm:p-6">
              <div>
                <h3
                  id="gotchi-modal-title"
                  className="font-display-cyber text-3xl font-bold text-[#f2f5ff]"
                >
                  {selectedGotchi.name}
                </h3>
                <p className="mt-1 text-sm text-[#c0c8e4] max-w-xl">
                  {selectedGotchi.bio}
                </p>
              </div>

              <button
                type="button"
                onClick={triggerModalBurst}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 neon-button-primary"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Play Charge Animation
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
