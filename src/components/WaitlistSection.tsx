import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import {
  trackLabel,
  validateWaitlistEmail,
  type WaitlistRecord,
  type WaitlistTrack,
} from '../utils/platypiLogic';

const STORAGE_KEY = 'naughty_platypus_updates_v1';

function loadSavedRecord(): WaitlistRecord | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<WaitlistRecord>;
    if (
      typeof parsed.email === 'string' &&
      (parsed.track === 'app' || parsed.track === 'os' || parsed.track === 'both') &&
      typeof parsed.submittedAt === 'string'
    ) {
      return {
        email: parsed.email,
        track: parsed.track,
        submittedAt: parsed.submittedAt,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function WaitlistSection() {
  const [saved, setSaved] = useState<WaitlistRecord | null>(() => loadSavedRecord());
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState<WaitlistTrack>('both');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validateWaitlistEmail(email);
    if (!check.valid) {
      setError(check.error);
      return;
    }
    setError('');
    const record: WaitlistRecord = {
      email: email.trim(),
      track,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    setSaved(record);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Safe fallback if localStorage is unavailable
    }
  };

  const handleReset = () => {
    setSaved(null);
    setEmail('');
    setError('');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Safe fallback
    }
  };

  return (
    <section id="updates" className="relative py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="uv-frame grid grid-cols-1 lg:grid-cols-12 gap-10 items-start rounded-2xl p-6 lg:p-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold neon-text-tertiary mb-2">
              Optional Release Notes
            </p>
            <h2 className="font-display-cyber text-[clamp(2rem,3.2vw,2.8rem)] font-bold leading-[1.1] text-[#f2f5ff]">
              Get a quiet ping when new Gotchis and free builds drop.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#c0c8e4] max-w-[44ch]">
              Downloads never require an email. Leave yours here only if you want occasional release notes, fresh anime animation packs, and ARM64 ISO updates. Zero spam, zero upsells.
            </p>
          </div>

          <div className="lg:col-span-6">
            {saved ? (
              <div
                data-testid="updates-confirmed"
                className="rounded-xl border border-[rgb(var(--uv-tertiary-rgb)/0.45)] bg-[#061513]/70 p-6"
              >
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#f2f5ff]">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--uv-tertiary)] text-[#04020c]">
                    <Check className="h-3 w-3" strokeWidth={2.75} aria-hidden="true" />
                  </span>
                  Release-note preference saved
                </div>
                <p className="mt-3 text-sm text-[#c0c8e4] leading-relaxed">
                  Saved <span className="font-semibold text-[#f2f5ff]">{saved.email}</span> for{' '}
                  <span className="font-semibold text-[#f2f5ff]">{trackLabel(saved.track)}</span> updates locally in this browser on {saved.submittedAt}.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-5 text-xs font-semibold text-[var(--uv-primary)] hover:underline underline-offset-4"
                >
                  Change email or unsubscribe
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="updates-email"
                    className="block text-sm font-medium text-[#f2f5ff] mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="updates-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'updates-email-error' : undefined}
                    placeholder="you@example.com"
                    className={`w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm text-[#f2f5ff] bg-[#05020d]/90 transition-colors focus:border-[var(--uv-primary)] focus:outline-none ${
                      error ? 'border-[var(--uv-plasma)]' : 'border-[rgb(var(--uv-secondary-rgb)/0.38)]'
                    }`}
                  />
                  {error && (
                    <p
                      id="updates-email-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[var(--uv-plasma)]"
                    >
                      {error}
                    </p>
                  )}
                </div>

                <fieldset>
                  <legend className="text-sm font-medium text-[#f2f5ff] mb-2">
                    Notify me about
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'both', label: 'Both App & OS' },
                        { id: 'app', label: 'App only' },
                        { id: 'os', label: 'PlatypiOS only' },
                      ] as const
                    ).map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={track === option.id}
                        onClick={() => setTrack(option.id)}
                        className={`min-h-[42px] rounded-lg border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                          track === option.id
                            ? 'border-[var(--uv-primary)] bg-[rgb(var(--uv-primary-rgb)/0.16)] text-[var(--uv-primary)] shadow-[0_0_16px_rgb(var(--uv-primary-rgb)/0.25)]'
                            : 'border-[rgb(var(--uv-secondary-rgb)/0.3)] bg-[#080417] text-[#c0c8e4] hover:text-white'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center rounded-lg px-6 py-2.5 text-sm font-semibold whitespace-nowrap neon-button-primary"
                >
                  Subscribe Free
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
