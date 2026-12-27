import { ASSETS } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

export function AppShowcase() {
  return (
    <section
      id="app"
      className="relative py-20 lg:py-24 border-b border-[rgb(var(--uv-secondary-rgb)/0.28)]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold neon-text-primary mb-2">
              The Naughty Platypus App
            </p>
            <h2 className="font-display-cyber text-[clamp(2.2rem,3.6vw,3.2rem)] font-bold leading-[1.06] text-[#f2f5ff]">
              Neon utilities forged for late-night builders.
            </h2>
          </div>
          <p className="text-sm text-[#c0c8e4] max-w-sm leading-relaxed">
            Runs natively on macOS, Windows, Linux, and ships wired directly inside PlatypiOS. No account gate, no feature tiers, and zero recurring fees.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 01: Wide featured workspace */}
          <article className="lg:col-span-7 uv-frame uv-frame-hover anime-glint-container flex flex-col overflow-hidden rounded-2xl">
            <div className="overflow-hidden border-b border-white/10 h-[250px] sm:h-[300px] lg:h-[340px] bg-[#04020a]">
              <ResilientImage
                src={ASSETS.transitHub}
                alt="Dystopian underground maglev transit station lit with glowing cyber cyan arches and ultraviolet purple overhead rails"
                fallbackTitle="Burrow Workspace Environment"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 lg:p-8 flex flex-col flex-1 justify-between">
              <div>
                <p className="text-xs text-[#c0c8e4] mb-2">
                  <span className="text-[var(--uv-primary)] font-semibold">Burrow Notes</span>
                  <span aria-hidden="true" className="mx-1.5 text-[#8b95b8]">·</span>
                  <span>Plain Markdown files</span>
                </p>
                <h3 className="font-display-cyber text-2xl lg:text-3xl font-bold text-[#f2f5ff]">
                  01. Scratchpads that never lock your words away
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#c0c8e4] max-w-[54ch]">
                  Pin quick checklists, Gotchi triggers, and hardware diagrams directly to a local folder. Everything syncs across devices over your home Wi-Fi with zero cloud middlemen.
                </p>
              </div>
            </div>
          </article>

          {/* Card 02: Ultraviolet lounge & character */}
          <article className="lg:col-span-5 uv-frame uv-frame-hover anime-glint-container flex flex-col overflow-hidden rounded-2xl">
            <div className="overflow-hidden border-b border-white/10 h-[250px] sm:h-[300px] lg:h-[340px] bg-[#04020a]">
              <ResilientImage
                src={ASSETS.ultravioletLounge}
                alt="Underground cyberpunk listening lounge and arcade bathed in ultraviolet purple, magenta, and electric cyan blacklight tubes"
                fallbackTitle="Blacklight Arcade Lounge"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 lg:p-8 flex flex-col flex-1 justify-between">
              <div>
                <p className="text-xs text-[#c0c8e4] mb-2">
                  <span className="text-[var(--uv-secondary)] font-semibold">Playful Discipline</span>
                  <span aria-hidden="true" className="mx-1.5 text-[#8b95b8]">·</span>
                  <span>Zero nag screens</span>
                </p>
                <h3 className="font-display-cyber text-2xl lg:text-3xl font-bold text-[#f2f5ff]">
                  02. Built with character, never corporate noise
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#c0c8e4]">
                  Subtle synth chimes, anime Gotchi reactions, and crisp keyboard shortcuts keep everyday routines electric without interrupting your focus or selling an upgrade.
                </p>
              </div>
            </div>
          </article>

          {/* Card 03: Acid Green Biosphere */}
          <article className="lg:col-span-5 uv-frame uv-frame-hover anime-glint-container flex flex-col overflow-hidden rounded-2xl">
            <div className="overflow-hidden border-b border-white/10 aspect-[4/3] bg-[#04020a]">
              <ResilientImage
                src={ASSETS.acidBiosphere}
                alt="Subterranean hydroponic greenhouse filled with glowing acid green glass cylinders and purple reflections on wet steel catwalks"
                fallbackTitle="Pond Player & Bio-Optic Audio"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 lg:p-8 flex flex-col flex-1">
              <p className="text-xs text-[#c0c8e4] mb-2">
                <span className="text-[var(--uv-tertiary)] font-semibold">Pond Player &amp; Dials</span>
                <span aria-hidden="true" className="mx-1.5 text-[#8b95b8]">·</span>
                <span>USB MIDI ready</span>
              </p>
              <h3 className="font-display-cyber text-2xl font-bold text-[#f2f5ff]">
                03. Tactile audio cues and knob mappings
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#c0c8e4]">
                Bind rotary encoders, media knobs, or custom macro pads to ambient synth loops, Pomodoro chimes, and live blacklight glow steps with sub-4ms response.
              </p>
            </div>
          </article>

          {/* Card 04: Dual-logo local-first sync block */}
          <article className="lg:col-span-7 uv-frame-cyan flex flex-col justify-between rounded-2xl p-6 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="h-12 w-12 overflow-hidden rounded-xl border border-[rgb(var(--uv-primary-rgb)/0.6)] bg-[#06020e]">
                  <ResilientImage
                    src={ASSETS.logoNaughtyPlatypus}
                    alt="Naughty Platypus logo mark"
                    fallbackTitle="NP"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="font-mono text-sm neon-text-primary">+</span>
                <div className="h-12 w-12 overflow-hidden rounded-xl border border-[rgb(var(--uv-tertiary-rgb)/0.6)] bg-[#06020e]">
                  <ResilientImage
                    src={ASSETS.logoPlatypios}
                    alt="PlatypiOS logo mark"
                    fallbackTitle="OS"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <p className="text-xs text-[#c0c8e4] mb-2">
                <span className="text-[var(--uv-primary)] font-semibold">Local-First Sync</span>
                <span aria-hidden="true" className="mx-1.5 text-[#8b95b8]">·</span>
                <span>Completely free forever</span>
              </p>
              <h3 className="font-display-cyber text-3xl lg:text-4xl font-bold leading-tight text-[#f2f5ff] max-w-lg">
                04. One portable folder powers both products and every Gotchi.
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[#c0c8e4] max-w-[54ch]">
                Whether you run Naughty Platypus inside macOS or boot straight into PlatypiOS from a USB drive, your notes, keymaps, neon blacklight themes, and Gotchi unlocks live inside a single directory you own outright.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/12 pt-6">
              <div>
                <p className="font-mono text-sm neon-text-primary">~/burrow/</p>
                <p className="mt-1 text-xs text-[#c0c8e4]">Plain Markdown &amp; checklists</p>
              </div>
              <div>
                <p className="font-mono text-sm neon-text-tertiary">~/pond/</p>
                <p className="mt-1 text-xs text-[#c0c8e4]">FLAC &amp; WAV synth loops</p>
              </div>
              <div>
                <p className="font-mono text-sm neon-text-secondary">~/.platypi/</p>
                <p className="mt-1 text-xs text-[#c0c8e4]">Gotchis, themes &amp; dials</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
