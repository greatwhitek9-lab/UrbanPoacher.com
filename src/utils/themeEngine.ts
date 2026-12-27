export type SpectrumId = 'cyan-violet' | 'ultraviolet' | 'acid-biolum' | 'plasma-noir';

export type GotchiElement = 'All' | 'Cyber Cyan' | 'Ultraviolet' | 'Acid Green' | 'Plasma';

export interface ThemePreset {
  id: SpectrumId;
  name: string;
  tagline: string;
  voidHex: string;
  surfaceHex: string;
  elevatedHex: string;
  primary: string;
  secondary: string;
  tertiary: string;
  plasma: string;
  wavelengthNm: number;
}

export interface ThemeTuning {
  presetId: SpectrumId;
  blacklightOn: boolean;
  intensity: number; // 0..100
  bloom: number; // 0..100
  haze: number; // 0..100
}

export interface GotchiProfile {
  id: string;
  name: string;
  element: Exclude<GotchiElement, 'All'>;
  archetype: string;
  accentHex: string;
  secondaryHex: string;
  image: string;
  alt: string;
  level: string;
  energy: number;
  signatureMove: string;
  habitat: string;
  bio: string;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'cyan-violet',
    name: 'Cyber Cyan & UV',
    tagline: 'Electric cyan & deep ultraviolet blacklight tubes',
    voidHex: '#05020d',
    surfaceHex: '#0b071b',
    elevatedHex: '#120b28',
    primary: '#00f0ff',
    secondary: '#a855f7',
    tertiary: '#22ff88',
    plasma: '#ff2a85',
    wavelengthNm: 365,
  },
  {
    id: 'ultraviolet',
    name: 'Deep Ultraviolet',
    tagline: 'Pure blacklight purple with hot magenta scatter',
    voidHex: '#060112',
    surfaceHex: '#100626',
    elevatedHex: '#1a0b38',
    primary: '#c084fc',
    secondary: '#ff2a85',
    tertiary: '#00f0ff',
    plasma: '#38bdf8',
    wavelengthNm: 350,
  },
  {
    id: 'acid-biolum',
    name: 'Acid Biosphere',
    tagline: 'Fluorescent neon green with cyan & indigo bounce',
    voidHex: '#03080b',
    surfaceHex: '#071419',
    elevatedHex: '#0c2026',
    primary: '#22ff88',
    secondary: '#00e5ff',
    tertiary: '#a855f7',
    plasma: '#bef264',
    wavelengthNm: 395,
  },
  {
    id: 'plasma-noir',
    name: 'Plasma Midnight',
    tagline: 'Electric magenta skyline glow with neon green arcs',
    voidHex: '#09020a',
    surfaceHex: '#140618',
    elevatedHex: '#200a26',
    primary: '#ff2a85',
    secondary: '#8b5cf6',
    tertiary: '#00f0ff',
    plasma: '#39ff14',
    wavelengthNm: 378,
  },
];

export const DEFAULT_TUNING: ThemeTuning = {
  presetId: 'cyan-violet',
  blacklightOn: true,
  intensity: 90,
  bloom: 78,
  haze: 38,
};

export function clampPercent(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function hexToRgbTuple(hex: string): string {
  const clean = hex.trim().replace(/^#/, '');
  const expanded =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean;

  if (!/^[0-9a-fA-F]{6}$/.test(expanded)) {
    return '0 240 255';
  }

  const r = parseInt(expanded.slice(0, 2), 16);
  const g = parseInt(expanded.slice(2, 4), 16);
  const b = parseInt(expanded.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}

export function getPresetById(id: SpectrumId): ThemePreset {
  return THEME_PRESETS.find((preset) => preset.id === id) ?? THEME_PRESETS[0];
}

export function generateThemeVars(tuning: ThemeTuning): Record<string, string> {
  const preset = getPresetById(tuning.presetId);
  const intensity = clampPercent(tuning.intensity) / 100;
  const bloom = clampPercent(tuning.bloom) / 100;
  const haze = clampPercent(tuning.haze) / 100;

  return {
    '--bg-void': preset.voidHex,
    '--bg-surface': preset.surfaceHex,
    '--bg-elevated': preset.elevatedHex,
    '--uv-primary': preset.primary,
    '--uv-primary-rgb': hexToRgbTuple(preset.primary),
    '--uv-secondary': preset.secondary,
    '--uv-secondary-rgb': hexToRgbTuple(preset.secondary),
    '--uv-tertiary': preset.tertiary,
    '--uv-tertiary-rgb': hexToRgbTuple(preset.tertiary),
    '--uv-plasma': preset.plasma,
    '--uv-plasma-rgb': hexToRgbTuple(preset.plasma),
    '--uv-intensity': intensity.toFixed(2),
    '--uv-bloom': bloom.toFixed(2),
    '--uv-haze': haze.toFixed(2),
    '--uv-on': tuning.blacklightOn ? '1' : '0.22',
  };
}

export function filterGotchis(gotchis: GotchiProfile[], element: GotchiElement): GotchiProfile[] {
  if (element === 'All') {
    return gotchis;
  }
  return gotchis.filter((gotchi) => gotchi.element === element);
}

export function getRelativeLuminance(hex: string): number {
  const rgb = hexToRgbTuple(hex).split(' ').map(Number);
  const [r, g, b] = rgb.map((channel) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const lumA = getRelativeLuminance(hexA);
  const lumB = getRelativeLuminance(hexB);
  const bright = Math.max(lumA, lumB);
  const dark = Math.min(lumA, lumB);
  return Number(((bright + 0.05) / (dark + 0.05)).toFixed(2));
}

export function contrastGrade(ratio: number): string {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA Large';
  return 'Low';
}
