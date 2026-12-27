import { useState } from 'react';
import {
  Disc3,
  FileText,
  HardDrive,
  LayoutGrid,
  Sparkles,
  Terminal,
  Wifi,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { ASSETS } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

type ProductFilter = 'all' | 'app' | 'os';

interface FeatureItem {
  id: string;
  product: 'app' | 'os';
  productLabel: string;
  title: string;
  description: string;
  specNote: string;
  accentHex: string;
  icon: LucideIcon;
}

const FEATURES: FeatureItem[] = [
  {
    id: 'gotchi-dock',
    product: 'app',
    productLabel: 'Naughty Platypus',
    title: 'Animated Gotchi Dock',
    description:
      'Voltix, Nox, Moss, and Nova live beside your workflow, reacting with anime aura bursts to keystrokes and timers.',
    specNote: '4 companions included free',
    accentHex: '#00f0ff',
    icon: Sparkles,
  },
  {
    id: 'burrow-notes',
    product: 'app',
    productLabel: 'Naughty Platypus',
    title: 'Burrow Notes',
    description:
      'Fast plain Markdown scratchpads and checklists stored inside ~/burrow/ with instant search and zero cloud lock-in.',
    specNote: 'Offline-first local files',
    accentHex: '#a855f7',
    icon: FileText,
  },
  {
    id: 'pond-dials',
    product: 'app',
    productLabel: 'Naughty Platypus',
    title: 'Pond Player & Dials',
    description:
      'Bind USB MIDI rotary knobs or macro pads to ambient synth loops, focus chimes, and live blacklight glow steps.',
    specNote: 'Sub-4ms input response',
    accentHex: '#22ff88',
    icon: Disc3,
  },
  {
    id: 'lan-bridge',
    product: 'app',
    productLabel: 'Naughty Platypus',
    title: 'Encrypted LAN Bridge',
    description:
      'Share clipboards, themes, and notes directly across macOS, Windows, Linux, and PlatypiOS over local Wi-Fi.',
    specNote: 'Zero accounts or servers',
    accentHex: '#ff2a85',
    icon: Wifi,
  },
  {
    id: 'billwm',
    product: 'os',
    productLabel: 'PlatypiOS',
    title: 'BillWM Compositor',
    description:
      'Hybrid tiling and floating window manager with keyboard snap grids, crisp neon borders, and Wayland scaling.',
    specNote: '60+ FPS on older GPUs',
    accentHex: '#00f0ff',
    icon: LayoutGrid,
  },
  {
    id: 'fast-boot',
    product: 'os',
    productLabel: 'PlatypiOS',
    title: 'Sub-2s Cold Boot',
    description:
      'Lean river-kernel drops you onto a glowing desktop in 1.8 seconds while sipping only 312 MB of idle memory.',
    specNote: '2 GB RAM minimum',
    accentHex: '#22ff88',
    icon: Zap,
  },
  {
    id: 'quack-shell',
    product: 'os',
    productLabel: 'PlatypiOS',
    title: 'Quack Shell',
    description:
      'Built-in local command shell with instant blacklight theme switching, note counts, and scriptable desk rituals.',
    specNote: 'Zero telemetry by default',
    accentHex: '#c084fc',
    icon: Terminal,
  },
  {
    id: 'live-usb',
    product: 'os',
    productLabel: 'PlatypiOS',
    title: 'Live USB & Pi 5 Ready',
    description:
      'Flash a single 684 MB bootable ISO to test every tool safely on laptops, mini-PCs, or Raspberry Pi 5 ARM64.',
    specNote: 'Verified SHA-256 builds',
    accentHex: '#ff2a85',
    icon: HardDrive,
  },
];

const FILTERS: Array<{ id: ProductFilter; label: string }> = [
  { id: 'all', label: 'All Features' },
  { id: 'app', label: 'Naughty Platypus' },
  { id: 'os', label: 'PlatypiOS' },
];

export function FeatureShowcaseGrid() {
  const [filter, setFilter] = useState<ProductFilter>('all');

  const visibleFeatures =
    filter === 'all' ? FEATURES : FEATURES.filter((item) => item.product === filter);

  return (
    <section
      id="features"
      className="relative py-20 lg:py-24 border-b border-[rgb(var(--uv-secondary-rgb)/0.28)]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold neon-text-primary mb-2">
              Core Capabilities
            </p>
            <h2 className="font-display-cyber text-[clamp(2.2rem,3.6vw,3.2rem)] font-bold leading-[1.06] text-[#f2f5ff]">
              Built for speed, play, and total local control.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter features by product"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[rgb(var(--uv-secondary-rgb)/0.36)] bg-[#0b071b]/90 p-1.5 self-start lg:self-auto shrink-0"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-all duration-150 ${
                    active
                      ? 'bg-[var(--uv-primary)] text-[#04020c] shadow-[0_0_16px_rgb(var(--uv-primary-rgb)/0.5)]'
                      : 'text-[#c0c8e4] hover:text-white hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.id}
                data-testid={`feature-card-${feature.id}`}
                className="group anime-glint-container uv-frame relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1.5"
                style={{
                  borderColor: `${feature.accentHex}44`,
                }}
              >
                {/* Hover ambient neon halo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-200 group-hover:opacity-65"
                  style={{ backgroundColor: feature.accentHex }}
                />

                <div className="relative z-10">
                  {/* Icon badge + product mark */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-200 group-hover:scale-110 group-hover:rotate-3"
                      style={{
                        borderColor: `${feature.accentHex}88`,
                        backgroundColor: `${feature.accentHex}1a`,
                        color: feature.accentHex,
                        boxShadow: `0 0 18px ${feature.accentHex}2a`,
                      }}
                    >
                      <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                    </div>

                    <div className="h-7 w-7 overflow-hidden rounded-lg border border-white/15 bg-[#06020e] opacity-85 group-hover:opacity-100 transition-opacity">
                      <ResilientImage
                        src={
                          feature.product === 'app'
                            ? ASSETS.logoNaughtyPlatypus
                            : ASSETS.logoPlatypios
                        }
                        alt=""
                        fallbackTitle=""
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  <p className="text-xs font-medium text-[#c0c8e4] mb-1.5">
                    <span style={{ color: feature.accentHex }}>{feature.productLabel}</span>
                  </p>

                  <h3 className="font-display-cyber text-2xl font-bold leading-tight text-[#f2f5ff] group-hover:text-white transition-colors">
                    {feature.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#c0c8e4]">
                    {feature.description}
                  </p>
                </div>

                <p className="relative z-10 mt-5 border-t border-white/10 pt-3.5 text-xs font-mono text-[#8b95b8] group-hover:text-[#f2f5ff] transition-colors">
                  {feature.specNote}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
