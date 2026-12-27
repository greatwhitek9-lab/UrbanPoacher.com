import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addBurrowNote,
  executeShellCommand,
  formatTrackTime,
  getReleaseByPlatform,
  removeBurrowNote,
  toggleBurrowNote,
  trackLabel,
  validateWaitlistEmail,
  type BurrowNote,
  type ReleaseSpec,
} from './platypiLogic';

test('validateWaitlistEmail rejects empty and malformed emails', () => {
  assert.equal(validateWaitlistEmail('').valid, false);
  assert.equal(validateWaitlistEmail('   ').valid, false);
  assert.equal(validateWaitlistEmail('not-an-email').valid, false);
  assert.equal(validateWaitlistEmail('hello@domain').valid, false);
  assert.equal(validateWaitlistEmail('mira@platypus.dev').valid, true);
  assert.equal(validateWaitlistEmail('  mira@platypus.dev  ').error, '');
});

test('formatTrackTime formats minutes and padded seconds cleanly', () => {
  assert.equal(formatTrackTime(0), '0:00');
  assert.equal(formatTrackTime(65), '1:05');
  assert.equal(formatTrackTime(248.9), '4:08');
  assert.equal(formatTrackTime(-12), '0:00');
});

test('Burrow Notes add, toggle, and remove operations stay immutable', () => {
  const initial: BurrowNote[] = [
    { id: 'n1', text: 'Inspect kernel logs', completed: false, tag: 'OS' },
  ];
  const ignored = addBurrowNote(initial, '   ');
  assert.equal(ignored.length, 1);

  const added = addBurrowNote(initial, 'Test rotary dial mapping', 'n2');
  assert.equal(added.length, 2);
  assert.equal(added[0].id, 'n2');
  assert.equal(added[0].text, 'Test rotary dial mapping');

  const toggled = toggleBurrowNote(added, 'n2');
  assert.equal(toggled[0].completed, true);
  assert.equal(added[0].completed, false);

  const removed = removeBurrowNote(toggled, 'n1');
  assert.equal(removed.length, 1);
  assert.equal(removed[0].id, 'n2');
});

test('executeShellCommand handles built-ins, theme switch, clear, and unknown commands', () => {
  const ctx = { theme: 'basalt' as const, noteCount: 4, openNotes: 2 };

  const uname = executeShellCommand('uname', ctx);
  assert.ok(uname.lines[0].includes('PlatypiOS'));

  const notes = executeShellCommand('notes', ctx);
  assert.ok(notes.lines[0].includes('4 total'));
  assert.ok(notes.lines[0].includes('2 open'));

  const theme = executeShellCommand('theme mist', ctx);
  assert.equal(theme.switchTheme, 'mist');

  const invalidTheme = executeShellCommand('theme neon', ctx);
  assert.equal(invalidTheme.switchTheme, undefined);

  const cleared = executeShellCommand('clear', ctx);
  assert.equal(cleared.clear, true);

  const unknown = executeShellCommand('sudo-rm', ctx);
  assert.ok(unknown.lines[0].includes('command not found'));
});

test('getReleaseByPlatform falls back cleanly and returns matched spec', () => {
  const specs: ReleaseSpec[] = [
    {
      id: 'macos',
      label: 'macOS',
      productName: 'Naughty Platypus',
      version: '2.4.1',
      releaseDate: 'Dec 2026',
      fileName: 'NaughtyPlatypus.dmg',
      fileSize: '42 MB',
      architecture: 'Universal',
      requirements: 'macOS 13+',
      checksumSha256: 'abc',
      installCommand: 'brew install naughty-platypus',
      channelNote: 'Notarized',
    },
    {
      id: 'platypios',
      label: 'PlatypiOS ISO',
      productName: 'PlatypiOS',
      version: '2.4.1',
      releaseDate: 'Dec 2026',
      fileName: 'platypios.iso',
      fileSize: '680 MB',
      architecture: 'x86_64',
      requirements: '2 GB RAM',
      checksumSha256: 'def',
      installCommand: 'dd if=platypios.iso',
      channelNote: 'Bootable',
    },
  ];
  assert.equal(getReleaseByPlatform(specs, 'platypios').fileName, 'platypios.iso');
  assert.equal(getReleaseByPlatform(specs, 'linux').id, 'macos');
  assert.equal(trackLabel('both'), 'Naughty Platypus app & PlatypiOS');
});
