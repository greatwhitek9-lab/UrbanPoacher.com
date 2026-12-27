import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampPercent,
  contrastGrade,
  filterGotchis,
  generateThemeVars,
  getContrastRatio,
  getPresetById,
  hexToRgbTuple,
  type GotchiProfile,
} from './themeEngine';

const SAMPLE_GOTCHIS: GotchiProfile[] = [
  {
    id: 'voltix',
    name: 'Voltix',
    element: 'Cyber Cyan',
    archetype: 'Arc Platypus',
    accentHex: '#00f0ff',
    secondaryHex: '#a855f7',
    image: 'a.jpg',
    alt: 'Voltix',
    level: 'Lv. 28',
    energy: 85,
    signatureMove: 'Surge Pulse',
    habitat: 'Rain Alley',
    bio: 'Fast spark companion.',
  },
  {
    id: 'moss',
    name: 'Moss',
    element: 'Acid Green',
    archetype: 'Bio Sprout',
    accentHex: '#22ff88',
    secondaryHex: '#00f0ff',
    image: 'b.jpg',
    alt: 'Moss',
    level: 'Lv. 19',
    energy: 92,
    signatureMove: 'Spore Bloom',
    habitat: 'Biosphere',
    bio: 'Bioluminescent sprout.',
  },
];

test('clampPercent bounds values cleanly between 0 and 100', () => {
  assert.equal(clampPercent(-15), 0);
  assert.equal(clampPercent(42.6), 43);
  assert.equal(clampPercent(180), 100);
  assert.equal(clampPercent(Number.NaN), 0);
});

test('hexToRgbTuple converts 6-char and 3-char hex strings to space-separated RGB', () => {
  assert.equal(hexToRgbTuple('#00f0ff'), '0 240 255');
  assert.equal(hexToRgbTuple('#a855f7'), '168 85 247');
  assert.equal(hexToRgbTuple('#0f8'), '0 255 136');
  assert.equal(hexToRgbTuple('invalid'), '0 240 255');
});

test('generateThemeVars reflects preset colors and blacklight toggle', () => {
  const activeVars = generateThemeVars({
    presetId: 'acid-biolum',
    blacklightOn: true,
    intensity: 90,
    bloom: 60,
    haze: 25,
  });

  assert.equal(activeVars['--uv-primary'], '#22ff88');
  assert.equal(activeVars['--uv-primary-rgb'], '34 255 136');
  assert.equal(activeVars['--uv-intensity'], '0.90');
  assert.equal(activeVars['--uv-on'], '1');

  const dimmedVars = generateThemeVars({
    presetId: 'ultraviolet',
    blacklightOn: false,
    intensity: 50,
    bloom: 40,
    haze: 10,
  });

  assert.equal(dimmedVars['--uv-primary'], '#c084fc');
  assert.equal(dimmedVars['--uv-on'], '0.22');
});

test('filterGotchis filters accurately by element', () => {
  assert.equal(filterGotchis(SAMPLE_GOTCHIS, 'All').length, 2);
  const acidOnly = filterGotchis(SAMPLE_GOTCHIS, 'Acid Green');
  assert.equal(acidOnly.length, 1);
  assert.equal(acidOnly[0].id, 'moss');
});

test('preset neon primary colors maintain strong WCAG contrast on void backgrounds', () => {
  const cyanPreset = getPresetById('cyan-violet');
  const ratio = getContrastRatio(cyanPreset.primary, cyanPreset.voidHex);
  assert.ok(ratio >= 10, `Expected high contrast ratio for cyber cyan, got ${ratio}`);
  assert.equal(contrastGrade(ratio), 'AAA');
});
