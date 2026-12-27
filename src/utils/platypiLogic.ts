export type PlatformId =
  | 'macos'
  | 'windows'
  | 'linux'
  | 'android'
  | 'platypios'
  | 'platypios-pi5';
export type OsThemeId = 'basalt' | 'slate' | 'mist';
export type WaitlistTrack = 'app' | 'os' | 'both';

export interface ReleaseSpec {
  id: PlatformId;
  label: string;
  productName: string;
  version: string;
  releaseDate: string;
  fileName: string;
  fileSize: string;
  architecture: string;
  requirements: string;
  checksumSha256: string;
  installCommand: string;
  channelNote: string;
  downloadUrl?: string;
}

export interface BurrowNote {
  id: string;
  text: string;
  completed: boolean;
  tag: string;
}

export interface AudioTrack {
  id: string;
  title: string;
  artist: string;
  durationSec: number;
  bpm: number;
}

export interface ShellLine {
  id: string;
  kind: 'input' | 'output' | 'error';
  text: string;
}

export interface ShellResult {
  lines: string[];
  clear?: boolean;
  switchTheme?: OsThemeId;
}

export interface WaitlistRecord {
  email: string;
  track: WaitlistTrack;
  submittedAt: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateWaitlistEmail(rawEmail: string): { valid: boolean; error: string } {
  const trimmed = rawEmail.trim();
  if (!trimmed) {
    return { valid: false, error: 'Enter your email address to save release-note updates.' };
  }
  if (trimmed.length > 160) {
    return { valid: false, error: 'Email address must be 160 characters or fewer.' };
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return { valid: false, error: 'Enter a valid email address (for example, alex@domain.com).' };
  }
  return { valid: true, error: '' };
}

export function getReleaseByPlatform(releases: ReleaseSpec[], platformId: PlatformId): ReleaseSpec {
  const match = releases.find((item) => item.id === platformId);
  if (!match) {
    return releases[0];
  }
  return match;
}

export function formatTrackTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function addBurrowNote(notes: BurrowNote[], rawText: string, id?: string): BurrowNote[] {
  const cleaned = rawText.trim();
  if (!cleaned) {
    return notes;
  }
  const nextNote: BurrowNote = {
    id: id ?? `note-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    text: cleaned.slice(0, 120),
    completed: false,
    tag: 'Quick note',
  };
  return [nextNote, ...notes];
}

export function toggleBurrowNote(notes: BurrowNote[], noteId: string): BurrowNote[] {
  return notes.map((note) =>
    note.id === noteId ? { ...note, completed: !note.completed } : note
  );
}

export function removeBurrowNote(notes: BurrowNote[], noteId: string): BurrowNote[] {
  return notes.filter((note) => note.id !== noteId);
}

export function executeShellCommand(
  rawInput: string,
  context: { theme: OsThemeId; noteCount: number; openNotes: number }
): ShellResult {
  const input = rawInput.trim();
  if (!input) {
    return { lines: [] };
  }
  const parts = input.split(/\s+/);
  const command = parts[0].toLowerCase();
  const arg = parts.slice(1).join(' ').toLowerCase();

  switch (command) {
    case 'help':
      return {
        lines: [
          'Available commands:',
          '  help                 List built-in shell commands',
          '  uname                Print PlatypiOS kernel details',
          '  ls                   Show mounted burrow directories',
          '  notes                Report Burrow Notes status',
          '  theme <name>         Switch desktop: basalt | slate | mist',
          '  fortune              Print a field note from the creek',
          '  clear                Clear terminal output',
        ],
      };
    case 'uname':
      return {
        lines: [
          'PlatypiOS 2.4.1 (river-kernel 6.12.8-monotreme) x86_64 / aarch64',
          'Window compositor: BillWM · Cold boot: 1.8s · Idle RAM: 312 MB',
        ],
      };
    case 'whoami':
      return {
        lines: ['platypus-builder (local-first session, zero telemetry)'],
      };
    case 'ls':
      return {
        lines: ['burrow-notes/   pond-audio/   blueprints/   snapshots/   .config/'],
      };
    case 'notes':
      return {
        lines: [
          `Burrow Notes: ${context.noteCount} total (${context.openNotes} open, ${context.noteCount - context.openNotes} done)`,
        ],
      };
    case 'theme': {
      if (arg === 'basalt' || arg === 'slate' || arg === 'mist') {
        return {
          lines: [`Desktop appearance switched to "${arg}".`],
          switchTheme: arg,
        };
      }
      return {
        lines: [
          `Current theme: ${context.theme}. Usage: theme basalt | theme slate | theme mist`,
        ],
      };
    }
    case 'fortune':
      return {
        lines: [
          'A platypus finds prey with its bill closed. Good software finds signal with the noise turned off.',
        ],
      };
    case 'clear':
      return { lines: [], clear: true };
    default:
      return {
        lines: [`quack-sh: command not found: ${command}. Try "help".`],
      };
  }
}

export function trackLabel(track: WaitlistTrack): string {
  switch (track) {
    case 'app':
      return 'Naughty Platypus app';
    case 'os':
      return 'PlatypiOS';
    case 'both':
      return 'Naughty Platypus app & PlatypiOS';
  }
}
