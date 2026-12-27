import { ASSETS } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

export function Footer() {
  return (
    <footer className="relative bg-[#04020a]/95 border-t border-[rgb(var(--uv-secondary-rgb)/0.32)] py-12">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <div className="flex items-center -space-x-2 shrink-0">
            <span className="h-9 w-9 overflow-hidden rounded-lg border border-[rgb(var(--uv-primary-rgb)/0.65)] bg-[#06020e]">
              <ResilientImage
                src={ASSETS.logoNaughtyPlatypus}
                alt="Naughty Platypus logo"
                fallbackTitle="NP"
                className="h-full w-full object-cover"
              />
            </span>
            <span className="h-9 w-9 overflow-hidden rounded-lg border border-[rgb(var(--uv-tertiary-rgb)/0.65)] bg-[#06020e]">
              <ResilientImage
                src={ASSETS.logoPlatypios}
                alt="PlatypiOS logo"
                fallbackTitle="OS"
                className="h-full w-full object-cover"
              />
            </span>
          </div>
          <div>
            <a
              href="#top"
              className="font-display-cyber text-lg font-bold tracking-wide text-[#f2f5ff] hover:text-[var(--uv-primary)] transition-colors"
            >
              Naughty Platypus &amp; PlatypiOS
            </a>
            <p className="mt-0.5 text-xs text-[#8b95b8]">
              Website, app, Gotchis, and PlatypiOS — completely free forever.
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#c0c8e4]"
        >
          <a href="#gotchis" className="hover:text-[var(--uv-primary)] whitespace-nowrap">Gotchis</a>
          <a href="#app" className="hover:text-[var(--uv-primary)] whitespace-nowrap">The App</a>
          <a href="#platypios" className="hover:text-[var(--uv-primary)] whitespace-nowrap">PlatypiOS</a>
          <a href="#architecture" className="hover:text-[var(--uv-primary)] whitespace-nowrap">Architecture</a>
          <a href="#downloads" className="hover:text-[var(--uv-primary)] whitespace-nowrap">Downloads</a>
          <a href="mailto:hello@naughtyplatypus.app" className="hover:text-[var(--uv-primary)] whitespace-nowrap">
            hello@naughtyplatypus.app
          </a>
        </nav>

        <p className="text-xs text-[#8b95b8] whitespace-nowrap">
          &copy; 2026 Naughty Platypus Project
        </p>
      </div>
    </footer>
  );
}
