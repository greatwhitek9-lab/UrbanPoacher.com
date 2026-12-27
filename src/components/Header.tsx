import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#gotchis', label: 'Gotchis' },
  { href: '#platypios', label: 'PlatypiOS' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#downloads', label: 'Downloads' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#05020d]/86 backdrop-blur-xl border-b border-[rgb(var(--uv-secondary-rgb)/0.34)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        <a
          href="#top"
          className="font-display-cyber text-2xl font-bold tracking-wide text-[#f2f5ff] whitespace-nowrap shrink-0 hover:text-[var(--uv-primary)] transition-colors duration-150"
        >
          Naughty Platypus
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#c0c8e4]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[var(--uv-primary)] hover:underline underline-offset-4 decoration-[var(--uv-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#downloads"
            className="hidden md:inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 neon-button-primary"
          >
            Download Free
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center h-11 w-11 rounded-lg border border-[rgb(var(--uv-secondary-rgb)/0.45)] text-[#f2f5ff] hover:border-[var(--uv-primary)] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[rgb(var(--uv-secondary-rgb)/0.35)] bg-[#070316]/98 px-6 py-4 backdrop-blur-xl">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex items-center min-h-[44px] text-base font-medium text-[#f2f5ff] border-b border-[rgb(var(--uv-secondary-rgb)/0.18)] last:border-b-0 hover:text-[var(--uv-primary)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#downloads"
              onClick={handleNavClick}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold neon-button-primary"
            >
              Download Free
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
