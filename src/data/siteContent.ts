import heroAlley from '../assets/images/hero_cyberpunk_rain_alley_1798392176022.jpg';
import transitHub from '../assets/images/district_cyan_transit_hub_1798392176268.jpg';
import ultravioletLounge from '../assets/images/district_ultraviolet_lounge_1798392177318.jpg';
import acidBiosphere from '../assets/images/district_acid_green_biosphere_1798392176938.jpg';
import skylinePanorama from '../assets/images/district_neon_skyline_panorama_1798392177436.jpg';

import logoNaughtyPlatypus from '../assets/images/logo_naughty_platypus_cyber_1798392244820.jpg';
import logoPlatypios from '../assets/images/logo_platypios_cyber_1798392245752.jpg';

import gotchiVoltix from '../assets/images/gotchi_cyber_cyan_volt_1798392246923.jpg';
import gotchiNox from '../assets/images/gotchi_ultraviolet_shade_1798392246471.jpg';
import gotchiMoss from '../assets/images/gotchi_acid_moss_1798392247879.jpg';
import gotchiNova from '../assets/images/gotchi_plasma_nova_1798392247520.jpg';

import type { AudioTrack, BurrowNote, ReleaseSpec } from '../utils/platypiLogic';
import type { GotchiProfile } from '../utils/themeEngine';

export const ASSETS = {
  heroAlley,
  transitHub,
  ultravioletLounge,
  acidBiosphere,
  skylinePanorama,
  logoNaughtyPlatypus,
  logoPlatypios,
} as const;

export const GOTCHIS: GotchiProfile[] = [
  {
    id: 'voltix',
    name: 'Voltix',
    element: 'Cyber Cyan',
    archetype: 'Arc Platypus',
    accentHex: '#00f0ff',
    secondaryHex: '#a855f7',
    image: gotchiVoltix,
    alt: 'Anime-styled screenshot of Voltix, a cyber-platypus Gotchi glowing with electric cyan lightning arcs and a pixel heart in a rainy neon street',
    level: 'Lv. 28',
    energy: 85,
    signatureMove: 'Surge Pulse',
    habitat: 'Neo-Osaka Rain Alley',
    bio: 'Cheeky electric platypus companion that reacts to keyboard shortcuts, rotary knob turns, and incoming desktop alerts with bright cyan lightning bursts.',
  },
  {
    id: 'nox',
    name: 'Nox',
    element: 'Ultraviolet',
    archetype: 'Prism Shadow',
    accentHex: '#c084fc',
    secondaryHex: '#ff2a85',
    image: gotchiNox,
    alt: 'Anime-styled screenshot of Nox, a nocturnal ultraviolet shadow Gotchi surrounded by floating magenta prism shards inside a blacklight arcade room',
    level: 'Lv. 34',
    energy: 91,
    signatureMove: 'Blacklight Rift',
    habitat: 'Sector 07 Arcade Lounge',
    bio: 'Late-night stealth Gotchi thriving under pure blacklight tubes. Unlocks automatically when you switch PlatypiOS into Deep Ultraviolet dark sessions.',
  },
  {
    id: 'moss',
    name: 'Moss',
    element: 'Acid Green',
    archetype: 'Biolum Sprout',
    accentHex: '#22ff88',
    secondaryHex: '#00f0ff',
    image: gotchiMoss,
    alt: 'Anime-styled screenshot of Moss, a cheerful bioluminescent acid-green Gotchi floating with glowing holographic leaves inside a glass cyberpunk terrarium',
    level: 'Lv. 22',
    energy: 94,
    signatureMove: 'Phosphor Bloom',
    habitat: 'Subterranean Glass Vault',
    bio: 'Calm bioluminescent sprout companion that brightens as you complete checklists inside Burrow Notes and keeps idle battery draw low on ARM64 machines.',
  },
  {
    id: 'nova',
    name: 'Nova',
    element: 'Plasma',
    archetype: 'Skyline Runner',
    accentHex: '#ff2a85',
    secondaryHex: '#39ff14',
    image: gotchiNova,
    alt: 'Anime-styled screenshot of Nova, an energetic winged plasma Gotchi leaping through glowing magenta, cyan, and acid-green energy rings over a dystopian skyline',
    level: 'Lv. 40',
    energy: 97,
    signatureMove: 'Chroma Overdrive',
    habitat: 'Upper Helipad Skyline',
    bio: 'High-energy winged Gotchi that dashes across glowing neon rings whenever Pond Player kicks into high-tempo lossless loops across your dual displays.',
  },
];

export const HERO_SPECS = [
  { value: '$0', label: 'Completely free — no ads or paywalls' },
  { value: '42 MB', label: 'Naughty Platypus app footprint' },
  { value: '1.8 s', label: 'PlatypiOS cold boot to desktop' },
  { value: '4', label: 'Animated Gotchis included free' },
];

export const RELEASES: ReleaseSpec[] = [
  {
    id: 'macos',
    label: 'macOS',
    productName: 'Naughty Platypus App',
    version: '2.4.1',
    releaseDate: 'Dec 18, 2026',
    fileName: 'NaughtyPlatypus-2.4.1-universal.dmg',
    fileSize: '42.4 MB',
    architecture: 'Apple Silicon & Intel (Universal)',
    requirements: 'macOS 13 Ventura or newer',
    checksumSha256: '8f3e9a2c1b7d40e56a12c89f04d7b2e13c6a98f4d01e7b5c2a8f6d3e9b1c4a02',
    installCommand: 'brew install --cask naughty-platypus',
    channelNote: 'Signed & notarized desktop build with all four animated Gotchis and offline LAN sync.',
  },
  {
    id: 'windows',
    label: 'Windows',
    productName: 'Naughty Platypus App',
    version: '2.4.1',
    releaseDate: 'Dec 18, 2026',
    fileName: 'NaughtyPlatypus-2.4.1-x64.msi',
    fileSize: '46.8 MB',
    architecture: 'Windows x64 & ARM64',
    requirements: 'Windows 10 (22H2) or Windows 11',
    checksumSha256: '4d9c1f7a3e6b2085c4a1d7f9e2b6035a8c4e1f9b7d2a604c8e3f1b5a9d7c2e81',
    installCommand: 'winget install MonotremeLabs.NaughtyPlatypus',
    channelNote: 'Portable zip archive also included inside the release folder.',
  },
  {
    id: 'linux',
    label: 'Linux',
    productName: 'Naughty Platypus App',
    version: '2.4.1',
    releaseDate: 'Dec 18, 2026',
    fileName: 'naughty-platypus-2.4.1-x86_64.AppImage',
    fileSize: '39.1 MB',
    architecture: 'x86_64 & aarch64 (Wayland / X11)',
    requirements: 'glibc 2.35+, PipeWire optional for audio',
    checksumSha256: '7b2a5e8c4f1d9036a7e2c5b8f1d4069a3c7e2b5d8f1a406c9e3b7d2a5f8c1e49',
    installCommand: 'curl -fsSL https://get.naughtyplatypus.app/install.sh | sh',
    channelNote: 'Also ships as Flatpak and signed Debian/Arch packages.',
  },
  {
    id: 'android',
    label: 'Android APK',
    productName: 'Naughty Platypus App',
    version: '2.4.1',
    releaseDate: 'Dec 21, 2026',
    fileName: 'NaughtyPlatypus-2.4.1-universal.apk',
    fileSize: '28.6 MB',
    architecture: 'Android ARM64-v8a & armeabi-v7a',
    requirements: 'Android 10 (API 29) or newer',
    checksumSha256: '9e14a7b2c5d803f61a24e9c7b0d3581f4a62c9e1d5b7083f2a4c6e8b9d1f3a57',
    installCommand: 'adb install -r NaughtyPlatypus-2.4.1-universal.apk',
    channelNote: 'Pocket Gotchi dock, Burrow Notes Markdown viewer, and encrypted LAN sync with desktop.',
  },
  {
    id: 'platypios',
    label: 'PlatypiOS ISO',
    productName: 'PlatypiOS Operating System',
    version: '2.4.1',
    releaseDate: 'Dec 21, 2026',
    fileName: 'platypios-2.4.1-amd64.iso',
    fileSize: '684 MB',
    architecture: 'UEFI x86_64 Live USB & Desktop',
    requirements: '2 GB RAM, 8 GB USB drive or SSD',
    checksumSha256: 'c2e6a9f1d4b80735e1a4c7f9b2d5086e3a1c4f7b9d2e508a6c3f1b4d7e9a2c58',
    installCommand: 'sudo dd if=platypios-2.4.1-amd64.iso of=/dev/sdX bs=4M status=progress',
    channelNote: 'Bootable x86_64 image with BillWM blacklight compositor and built-in Gotchi dock.',
  },
  {
    id: 'platypios-pi5',
    label: 'PlatypiOS Pi 5',
    productName: 'PlatypiOS Operating System',
    version: '2.4.1',
    releaseDate: 'Dec 21, 2026',
    fileName: 'platypios-2.4.1-rpi5-arm64.img.xz',
    fileSize: '548 MB',
    architecture: 'Raspberry Pi 5 / ARM64 SBC',
    requirements: 'Raspberry Pi 5 (4 GB+ RAM recommended), 16 GB microSD/NVMe',
    checksumSha256: '5a8c3f1e9d4b7026a1f8c3e5d9b2074a6e1c8f3b5d2a9074c6e1b8f3a5d2c904',
    installCommand: 'xzcat platypios-2.4.1-rpi5-arm64.img.xz | sudo dd of=/dev/sdX bs=4M',
    channelNote: 'Optimized ARM64 image for Raspberry Pi 5 with hardware-accelerated blacklight themes.',
  },
];

export const USER_GUIDE_ASSET = {
  fileName: 'Naughty-Platypus-PlatypiOS-User-Guide-2.4.1.pdf',
  href: './downloads/Naughty-Platypus-PlatypiOS-User-Guide-2.4.1.pdf',
  checksumsHref: './downloads/SHA256SUMS.txt',
  pages: 4,
  version: '2.4.1',
  updatedAt: 'December 2026',
} as const;

export const INITIAL_NOTES: BurrowNote[] = [
  { id: 'n1', text: 'Map rotary knob detent to UV blacklight glow', completed: true, tag: 'Hardware' },
  { id: 'n2', text: 'Verify USB live boot with Voltix dock overlay', completed: false, tag: 'PlatypiOS' },
  { id: 'n3', text: 'Tune Pond Player neon equalizer latency under 4ms', completed: false, tag: 'Pond Player' },
  { id: 'n4', text: 'Bundle anime sprite loops for Nox, Moss & Nova', completed: true, tag: 'Gotchis' },
];

export const POND_TRACKS: AudioTrack[] = [
  { id: 't1', title: 'Ultraviolet Rain Alley', artist: 'Derwent Synth Tapes', durationSec: 214, bpm: 118 },
  { id: 't2', title: 'Neon Basalt Drift', artist: 'K. Lindholm', durationSec: 186, bpm: 126 },
  { id: 't3', title: 'Midnight Gotchi Pulse', artist: 'M. Okonkwo', durationSec: 248, bpm: 104 },
];

export const COMPARISON_ROWS = [
  {
    aspect: 'Primary role',
    app: 'Companion utility, playful Gotchi dock & automation suite on existing computers',
    os: 'Complete standalone blacklight desktop OS with BillWM compositor',
  },
  {
    aspect: 'Installation',
    app: 'Native installer in under 30 seconds on macOS, Windows, and Linux',
    os: 'Bootable 684 MB ISO for USB testing, laptops, mini-PCs, and Pi 5',
  },
  {
    aspect: 'Gotchi companions',
    app: 'Full anime animations for Voltix, Nox, Moss & Nova reacting to keystrokes',
    os: 'Integrated right into the top bar, dock, and Quack Shell rituals',
  },
  {
    aspect: 'Local data format',
    app: 'Plain Markdown notes, JSON automations, WAV/FLAC audio cues',
    os: 'Identical filesystem layout — sync directly over LAN with no cloud',
  },
  {
    aspect: 'Hardware quirks',
    app: 'Supports USB MIDI dials, custom keycaps, and haptic trackpads',
    os: 'Built-in drivers for rotary knobs, e-ink monitors, and older SSDs',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'We moved three workshop diagnostic laptops onto PlatypiOS and cut boot time from 38 seconds to under 2 seconds. Every mechanic still uses the exact same Markdown notes.',
    name: 'Hannah Bergstrom',
    role: 'Shop Lead',
    organization: 'Northline Cycle Works',
  },
  {
    quote:
      'Watching Voltix throw cyan lightning across my corner screen whenever I finish a focus loop makes desk work genuinely fun again — zero nag screens or paywalls.',
    name: 'Devon Alvarez',
    role: 'Independent Sound Designer',
    organization: 'Alvarez Audio',
  },
  {
    quote:
      'I tested the live USB on a ten-year-old ThinkPad expecting compromises. Instead it ran silently with 310 MB of RAM used, vivid blacklight themes, and zero account prompts.',
    name: 'Toby McAllister',
    role: 'Systems Engineer',
    organization: 'Harborline Transit',
  },
];

export const CHANGELOG = [
  {
    version: '2.4.1',
    date: 'December 2026',
    summary: 'Shipped anime charge animations for all four Gotchis, added blacklight UV spectrum presets, and reduced idle battery draw by 18% on ARM64.',
  },
  {
    version: '2.3.0',
    date: 'October 2026',
    summary: 'Added Pond Player lossless loop support, cross-LAN clipboard handoff between Naughty Platypus and PlatypiOS, and BillWM neon themes.',
  },
  {
    version: '2.2.4',
    date: 'August 2026',
    summary: 'Introduced Burrow Notes plain-file indexing, reproducible ISO checksums, and native Wayland fractional scaling.',
  },
];
