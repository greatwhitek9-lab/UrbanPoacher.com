import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Cpu,
  Disc3,
  FileText,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Plus,
  SkipBack,
  SkipForward,
  Terminal,
  Trash2,
} from 'lucide-react';
import { ASSETS, INITIAL_NOTES, POND_TRACKS } from '../data/siteContent';
import {
  addBurrowNote,
  executeShellCommand,
  formatTrackTime,
  removeBurrowNote,
  toggleBurrowNote,
  type BurrowNote,
  type OsThemeId,
  type ShellLine,
} from '../utils/platypiLogic';
import { ResilientImage } from './ResilientImage';

type OsAppId = 'notes' | 'player' | 'system' | 'shell';

const OS_THEMES: Record<
  OsThemeId,
  {
    name: string;
    windowBg: string;
    windowText: string;
    mutedText: string;
    border: string;
    chrome: string;
    barBg: string;
    scrim: string;
    accentBg: string;
    accentText: string;
  }
> = {
  basalt: {
    name: 'Cyber Cyan',
    windowBg: 'bg-[#08051a]/92',
    windowText: 'text-[#f2f5ff]',
    mutedText: 'text-[#9ea7c8]',
    border: 'border-[#00f0ff]/40',
    chrome: 'bg-[#100a2b]/95',
    barBg: 'bg-[#05020f]/90 text-[#eef4ff] border-[#a855f7]/45',
    scrim: 'bg-[#070216]/52',
    accentBg: 'bg-[#00f0ff] text-[#04020c]',
    accentText: 'text-[#00f0ff]',
  },
  slate: {
    name: 'Ultraviolet',
    windowBg: 'bg-[#120628]/92',
    windowText: 'text-[#f7f2ff]',
    mutedText: 'text-[#bfa8df]',
    border: 'border-[#c084fc]/48',
    chrome: 'bg-[#1b0938]/95',
    barBg: 'bg-[#0c041c]/90 text-[#f5ebff] border-[#ff2a85]/45',
    scrim: 'bg-[#18032e]/52',
    accentBg: 'bg-[#c084fc] text-[#070212]',
    accentText: 'text-[#c084fc]',
  },
  mist: {
    name: 'Acid Green',
    windowBg: 'bg-[#041416]/92',
    windowText: 'text-[#ecfff5]',
    mutedText: 'text-[#89d6b2]',
    border: 'border-[#22ff88]/45',
    chrome: 'bg-[#082224]/95',
    barBg: 'bg-[#030e10]/90 text-[#e6fff2] border-[#22ff88]/45',
    scrim: 'bg-[#021412]/48',
    accentBg: 'bg-[#22ff88] text-[#03100a]',
    accentText: 'text-[#22ff88]',
  },
};

const DOCK_APPS: Array<{ id: OsAppId; label: string; icon: typeof FileText }> = [
  { id: 'notes', label: 'Burrow Notes', icon: FileText },
  { id: 'player', label: 'Pond Player', icon: Disc3 },
  { id: 'system', label: 'System Spec', icon: Cpu },
  { id: 'shell', label: 'Quack Shell', icon: Terminal },
];

export function PlatypiOSSimulator() {
  const [activeApp, setActiveApp] = useState<OsAppId>('notes');
  const [themeId, setThemeId] = useState<OsThemeId>('basalt');
  const [maximized, setMaximized] = useState(false);

  const [notes, setNotes] = useState<BurrowNote[]>(INITIAL_NOTES);
  const [draftNote, setDraftNote] = useState('');

  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(42);

  const [shellInput, setShellInput] = useState('');
  const [shellHistory, setShellHistory] = useState<ShellLine[]>([
    { id: 'boot-1', kind: 'output', text: 'PlatypiOS 2.4.1 — Quack Shell (local blacklight session)' },
    { id: 'boot-2', kind: 'output', text: 'Type "help" for commands, or try "theme mist" or "fortune".' },
  ]);

  const theme = OS_THEMES[themeId];
  const currentTrack = POND_TRACKS[trackIndex];
  const openNoteCount = notes.filter((note) => !note.completed).length;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= currentTrack.durationSec) {
          setTrackIndex((idx) => (idx + 1) % POND_TRACKS.length);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, currentTrack.durationSec]);

  const handleAddNote = (e: FormEvent) => {
    e.preventDefault();
    if (!draftNote.trim()) return;
    setNotes((prev) => addBurrowNote(prev, draftNote));
    setDraftNote('');
  };

  const handleShellSubmit = (e: FormEvent) => {
    e.preventDefault();
    const raw = shellInput.trim();
    if (!raw) return;
    const result = executeShellCommand(raw, {
      theme: themeId,
      noteCount: notes.length,
      openNotes: openNoteCount,
    });
    if (result.switchTheme) {
      setThemeId(result.switchTheme);
    }
    if (result.clear) {
      setShellHistory([]);
    } else {
      const stamp = Date.now();
      const entries: ShellLine[] = [
        { id: `in-${stamp}`, kind: 'input', text: `~ $ ${raw}` },
        ...result.lines.map((line, i) => ({
          id: `out-${stamp}-${i}`,
          kind: 'output' as const,
          text: line,
        })),
      ];
      setShellHistory((prev) => [...prev, ...entries].slice(-18));
    }
    setShellInput('');
  };

  const handlePrevTrack = () => {
    setTrackIndex((idx) => (idx - 1 + POND_TRACKS.length) % POND_TRACKS.length);
    setElapsedSec(0);
  };

  const handleNextTrack = () => {
    setTrackIndex((idx) => (idx + 1) % POND_TRACKS.length);
    setElapsedSec(0);
  };

  const progressPct = Math.min(100, (elapsedSec / currentTrack.durationSec) * 100);

  return (
    <section
      id="platypios"
      className="relative py-20 lg:py-28 border-b border-[rgb(var(--uv-secondary-rgb)/0.28)]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="hidden sm:block h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[rgb(var(--uv-tertiary-rgb)/0.65)] bg-[#06020e] shadow-[0_0_24px_rgb(var(--uv-tertiary-rgb)/0.3)]">
              <ResilientImage
                src={ASSETS.logoPlatypios}
                alt="PlatypiOS logo emblem"
                fallbackTitle="PlatypiOS"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-semibold neon-text-tertiary mb-1.5">
                PlatypiOS Live Preview
              </p>
              <h2 className="font-display-cyber text-[clamp(2.2rem,3.6vw,3.2rem)] font-bold leading-[1.06] text-[#f2f5ff]">
                Test-drive the blacklight desktop right here.
              </h2>
            </div>
          </div>

          <div
            role="group"
            aria-label="Desktop appearance theme"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#0b071b]/90 p-1.5 border border-[rgb(var(--uv-secondary-rgb)/0.36)] self-start lg:self-auto"
          >
            {(['basalt', 'slate', 'mist'] as OsThemeId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setThemeId(id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-all duration-150 ${
                  themeId === id
                    ? `${OS_THEMES[id].accentBg} shadow-[0_0_16px_rgb(var(--uv-primary-rgb)/0.45)]`
                    : 'text-[#c0c8e4] hover:text-white hover:bg-white/10'
                }`}
              >
                {OS_THEMES[id].name}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive OS Display Frame */}
        <div className="uv-frame-cyan overflow-hidden rounded-2xl bg-[#04020a]">
          <div className="relative min-h-[480px] sm:min-h-[520px] flex flex-col justify-between overflow-hidden">
            {/* Neon Skyline Wallpaper Layer */}
            <ResilientImage
              src={ASSETS.skylinePanorama}
              alt="Panoramic rain-soaked cyberpunk dystopian city skyline illuminated by cyan, purple, magenta, and acid green beacons"
              fallbackTitle="PlatypiOS Neon Skyline Wallpaper"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className={`absolute inset-0 transition-colors duration-200 ${theme.scrim}`} />

            {/* Top OS Menu Bar */}
            <div
              className={`relative z-10 flex h-10 items-center justify-between border-b px-4 text-xs font-medium backdrop-blur-md transition-colors duration-200 ${theme.barBg}`}
            >
              <div className="flex items-center gap-3">
                <img
                  src={ASSETS.logoPlatypios}
                  alt=""
                  className="h-5 w-5 rounded object-cover border border-white/25"
                />
                <span className="font-display-cyber text-base font-bold tracking-wide">PlatypiOS</span>
                <span className="hidden sm:inline opacity-75">
                  {DOCK_APPS.find((app) => app.id === activeApp)?.label}
                </span>
              </div>
              <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums opacity-90">
                <span className="hidden sm:inline">312 MB RAM</span>
                <span aria-hidden="true" className="hidden sm:inline opacity-45">·</span>
                <span>BillWM 2.4</span>
              </div>
            </div>

            {/* Active Window Stage */}
            <div className={`relative z-10 flex-1 flex items-center justify-center ${maximized ? 'p-0' : 'p-4 sm:p-8'}`}>
              <div
                data-testid="os-active-window"
                className={`w-full overflow-hidden border backdrop-blur-xl transition-all duration-200 ${theme.windowBg} ${theme.windowText} ${theme.border} ${
                  maximized
                    ? 'h-full min-h-[390px] rounded-none border-x-0'
                    : 'max-w-2xl rounded-xl shadow-[0_0_48px_rgb(0_0_0/0.6)]'
                }`}
              >
                {/* Window Chrome */}
                <div className={`flex items-center justify-between border-b px-4 py-2.5 ${theme.chrome} ${theme.border}`}>
                  <div className="flex items-center gap-2 text-xs font-medium">
                    <span className="font-display-cyber text-base font-bold tracking-wide">
                      {DOCK_APPS.find((app) => app.id === activeApp)?.label}
                    </span>
                    <span aria-hidden="true" className={theme.mutedText}>·</span>
                    <span className={`font-normal ${theme.mutedText}`}>
                      {activeApp === 'notes' && `${openNoteCount} open`}
                      {activeApp === 'player' && (isPlaying ? 'Playing' : 'Paused')}
                      {activeApp === 'system' && 'Local hardware'}
                      {activeApp === 'shell' && 'quack-sh'}
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label={maximized ? 'Restore window size' : 'Maximize window'}
                    onClick={() => setMaximized((prev) => !prev)}
                    className={`inline-flex h-7 w-7 items-center justify-center rounded transition-colors ${theme.mutedText} hover:text-white`}
                  >
                    {maximized ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                  </button>
                </div>

                {/* Window Body */}
                <div className="p-5 sm:p-6 min-h-[295px]">
                  {activeApp === 'notes' && (
                    <div>
                      <form onSubmit={handleAddNote} className="flex gap-2 mb-5">
                        <label htmlFor="burrow-note-input" className="sr-only">
                          Add a quick note to Burrow Notes
                        </label>
                        <input
                          id="burrow-note-input"
                          type="text"
                          value={draftNote}
                          onChange={(e) => setDraftNote(e.target.value)}
                          placeholder="Add a note to ~/burrow/..."
                          className={`flex-1 min-w-0 rounded-lg border px-3 py-2 text-sm bg-black/25 focus:border-[var(--uv-primary)] focus:outline-none ${theme.border} ${theme.windowText}`}
                        />
                        <button
                          type="submit"
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 hover:brightness-110 transition-all ${theme.accentBg}`}
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          Add Note
                        </button>
                      </form>

                      {notes.length === 0 ? (
                        <p className={`py-8 text-center text-sm ${theme.mutedText}`}>
                          Your burrow is clear. Add a quick note above.
                        </p>
                      ) : (
                        <ul className="divide-y divide-white/10">
                          {notes.map((note) => (
                            <li
                              key={note.id}
                              className="flex items-center justify-between gap-3 py-2.5"
                            >
                              <button
                                type="button"
                                onClick={() => setNotes((prev) => toggleBurrowNote(prev, note.id))}
                                aria-pressed={note.completed}
                                className="flex items-center gap-3 text-left flex-1 min-w-0 group"
                              >
                                <span
                                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                                    note.completed
                                      ? `${theme.accentBg} border-transparent`
                                      : `${theme.border} group-hover:border-white`
                                  }`}
                                >
                                  {note.completed && <Check className="h-3 w-3" strokeWidth={2.5} />}
                                </span>
                                <span
                                  className={`text-sm truncate ${
                                    note.completed ? 'line-through opacity-55' : ''
                                  }`}
                                >
                                  {note.text}
                                </span>
                              </button>
                              <span className={`hidden sm:inline text-xs shrink-0 ${theme.mutedText}`}>
                                {note.tag}
                              </span>
                              <button
                                type="button"
                                aria-label={`Delete note "${note.text}"`}
                                onClick={() => setNotes((prev) => removeBurrowNote(prev, note.id))}
                                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded transition-colors ${theme.mutedText} hover:text-[var(--uv-plasma)]`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {activeApp === 'player' && (
                    <div className="flex flex-col justify-between min-h-[245px]">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div>
                          <p className={`text-xs mb-1 ${theme.mutedText}`}>
                            Synth Tape <span aria-hidden="true" className="mx-1">·</span> {currentTrack.bpm} BPM
                          </p>
                          <h3 className="font-display-cyber text-3xl font-bold">
                            {currentTrack.title}
                          </h3>
                          <p className={`mt-1 text-sm ${theme.mutedText}`}>
                            {currentTrack.artist}
                          </p>
                        </div>

                        <div aria-hidden="true" className="flex h-12 items-end gap-1.5">
                          {['animate-eq-1', 'animate-eq-2', 'animate-eq-3', 'animate-eq-4', 'animate-eq-5'].map(
                            (cls, i) => (
                              <span
                                key={cls}
                                className={`w-2 rounded-sm origin-bottom transition-transform duration-150 ${
                                  isPlaying ? `h-12 ${cls}` : 'h-3 opacity-50'
                                }`}
                                style={{
                                  height: isPlaying ? undefined : `${12 + (i % 3) * 9}px`,
                                  background:
                                    i % 3 === 0
                                      ? 'var(--uv-primary)'
                                      : i % 3 === 1
                                      ? 'var(--uv-secondary)'
                                      : 'var(--uv-tertiary)',
                                  boxShadow: isPlaying ? '0 0 12px var(--uv-primary)' : undefined,
                                }}
                              />
                            )
                          )}
                        </div>
                      </div>

                      <div className="mt-8">
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                          <div
                            className="h-full transition-all duration-300"
                            style={{
                              width: `${progressPct}%`,
                              background:
                                'linear-gradient(90deg, var(--uv-primary), var(--uv-secondary), var(--uv-tertiary))',
                            }}
                          />
                        </div>
                        <div className={`mt-2 flex justify-between font-mono text-xs tabular-nums ${theme.mutedText}`}>
                          <span>{formatTrackTime(elapsedSec)}</span>
                          <span>{formatTrackTime(currentTrack.durationSec)}</span>
                        </div>

                        <div className="mt-5 flex items-center justify-center gap-4">
                          <button
                            type="button"
                            aria-label="Previous track"
                            onClick={handlePrevTrack}
                            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${theme.border} hover:bg-white/10`}
                          >
                            <SkipBack className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            aria-label={isPlaying ? 'Pause playback' : 'Start playback'}
                            onClick={() => setIsPlaying((prev) => !prev)}
                            className={`inline-flex h-12 w-12 items-center justify-center rounded-full transition-all hover:scale-105 ${theme.accentBg}`}
                          >
                            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
                          </button>
                          <button
                            type="button"
                            aria-label="Next track"
                            onClick={handleNextTrack}
                            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${theme.border} hover:bg-white/10`}
                          >
                            <SkipForward className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeApp === 'system' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                      {[
                        { label: 'Operating System', value: 'PlatypiOS 2.4.1 (Free Release)' },
                        { label: 'Kernel', value: 'river-kernel 6.12.8-monotreme' },
                        { label: 'Window Manager', value: 'BillWM tiling & UV glow' },
                        { label: 'Memory Footprint', value: '312 MB idle / 2 GB min' },
                        { label: 'Included Gotchis', value: 'Voltix · Nox · Moss · Nova' },
                        { label: 'Network Telemetry', value: 'Disabled by default (0 bytes)' },
                        { label: 'Filesystem Bridge', value: '~/burrow & ~/pond shared' },
                        { label: 'License & Price', value: '$0 forever · open downloads' },
                      ].map((row) => (
                        <div key={row.label} className={`border-b pb-3 ${theme.border}`}>
                          <p className={`text-xs ${theme.mutedText}`}>{row.label}</p>
                          <p className="mt-1 font-mono text-sm tabular-nums">{row.value}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeApp === 'shell' && (
                    <div className="flex flex-col justify-between min-h-[245px]">
                      <div
                        aria-live="polite"
                        className="font-mono text-xs leading-relaxed space-y-1.5 max-h-[200px] overflow-y-auto pr-1"
                      >
                        {shellHistory.map((line) => (
                          <p
                            key={line.id}
                            className={`whitespace-pre-wrap break-words ${
                              line.kind === 'input' ? `${theme.accentText} font-semibold` : ''
                            }`}
                          >
                            {line.text}
                          </p>
                        ))}
                      </div>
                      <form onSubmit={handleShellSubmit} className={`mt-4 flex items-center gap-2 border-t pt-3 ${theme.border}`}>
                        <label htmlFor="quack-shell-input" className={`font-mono text-xs shrink-0 ${theme.accentText}`}>
                          ~ $
                        </label>
                        <input
                          id="quack-shell-input"
                          type="text"
                          value={shellInput}
                          onChange={(e) => setShellInput(e.target.value)}
                          placeholder="Try: help, uname, notes, theme mist"
                          className={`flex-1 min-w-0 bg-transparent font-mono text-xs focus:outline-none ${theme.windowText}`}
                        />
                        <button
                          type="submit"
                          className={`rounded-md px-3 py-1 text-xs font-semibold whitespace-nowrap shrink-0 hover:brightness-110 ${theme.accentBg}`}
                        >
                          Run
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom OS Dock */}
            <div className="relative z-10 flex justify-center pb-4 px-3">
              <div
                role="tablist"
                aria-label="PlatypiOS dock applications"
                className={`inline-flex flex-wrap justify-center items-center gap-1 rounded-xl border px-2 py-1.5 backdrop-blur-md ${theme.barBg}`}
              >
                {DOCK_APPS.map((app) => {
                  const Icon = app.icon;
                  const active = activeApp === app.id;
                  return (
                    <button
                      key={app.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveApp(app.id)}
                      className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ${
                        active
                          ? theme.accentBg
                          : 'opacity-85 hover:opacity-100 hover:bg-white/10'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{app.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
