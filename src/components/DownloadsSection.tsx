import { useState } from 'react';
import { BookOpen, Check, Copy, Download, FileCheck2, ShieldCheck } from 'lucide-react';
import { ASSETS, RELEASES, USER_GUIDE_ASSET } from '../data/siteContent';
import { getReleaseByPlatform, type PlatformId } from '../utils/platypiLogic';
import { ResilientImage } from './ResilientImage';

export function DownloadsSection() {
  const [platform, setPlatform] = useState<PlatformId>('macos');
  const [copiedKey, setCopiedKey] = useState<'cmd' | 'sha' | null>(null);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const release = getReleaseByPlatform(RELEASES, platform);
  const isOsRelease = release.id === 'platypios' || release.id === 'platypios-pi5';
  const activeLogo = isOsRelease ? ASSETS.logoPlatypios : ASSETS.logoNaughtyPlatypus;

  const copyText = async (value: string, key: 'cmd' | 'sha') => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback safely when clipboard permissions are restricted
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2000);
  };

  const handleDownloadManifest = () => {
    const manifest = [
      `${release.productName} ${release.version}`,
      `Price: Free ($0 forever, no account or license key required)`,
      `File: ${release.fileName}`,
      `Size: ${release.fileSize}`,
      `Architecture: ${release.architecture}`,
      `Requirements: ${release.requirements}`,
      `Release date: ${release.releaseDate}`,
      `SHA-256: ${release.checksumSha256}`,
      `Install command: ${release.installCommand}`,
      ``,
      `Note: ${release.channelNote}`,
      `GitHub Pages Note: Attach compiled binaries (.dmg, .msi, .AppImage, .apk, .iso, .img.xz) to your GitHub Release (tag v${release.version}).`,
    ].join('\n');

    const blob = new Blob([manifest], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${release.fileName}.release-info.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setDownloadNotice(
      `Saved ${release.fileName}.release-info.txt with install instructions and the SHA-256 checksum.`
    );
  };

  const displayTitle =
    release.id === 'platypios'
      ? 'PlatypiOS — Bootable x86_64 ISO'
      : release.id === 'platypios-pi5'
      ? 'PlatypiOS — Raspberry Pi 5 ARM64 Image'
      : `${release.productName} for ${release.label}`;

  return (
    <section
      id="downloads"
      className="relative py-20 lg:py-24 border-b border-[rgb(var(--uv-secondary-rgb)/0.28)]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold neon-text-primary mb-2">
              Free Direct Downloads
            </p>
            <h2 className="font-display-cyber text-[clamp(2.2rem,3.6vw,3.2rem)] font-bold leading-[1.06] text-[#f2f5ff]">
              Zero paywalls. App builds, Android APK, OS images &amp; PDF guide.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Download platform selector"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-[#0b071b]/90 p-1.5 border border-[rgb(var(--uv-secondary-rgb)/0.34)] self-start"
          >
            {RELEASES.map((item) => {
              const active = platform === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setPlatform(item.id);
                    setDownloadNotice(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-all duration-150 ${
                    active
                      ? 'bg-[var(--uv-primary)] text-[#04020c] shadow-[0_0_16px_rgb(var(--uv-primary-rgb)/0.5)]'
                      : 'text-[#c0c8e4] hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Platform Release Panel */}
        <div className="uv-frame-cyan grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl p-6 lg:p-10">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-start gap-4 mb-5">
                <div className="anime-float h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[rgb(var(--uv-primary-rgb)/0.65)] bg-[#06020e] shadow-[0_0_26px_rgb(var(--uv-primary-rgb)/0.32)]">
                  <ResilientImage
                    src={activeLogo}
                    alt={`${release.productName} logo`}
                    fallbackTitle={release.productName}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs text-[#c0c8e4] mb-1">
                    <span className="text-[var(--uv-tertiary)] font-semibold">Free Release</span>
                    <span aria-hidden="true" className="mx-1.5 text-[#8b95b8]">·</span>
                    <span className="font-mono tabular-nums">{release.version}</span>
                    <span aria-hidden="true" className="mx-1.5 text-[#8b95b8]">·</span>
                    <span>{release.releaseDate}</span>
                  </p>
                  <h3 className="font-display-cyber text-2xl lg:text-3xl font-bold text-[#f2f5ff]">
                    {displayTitle}
                  </h3>
                </div>
              </div>

              <p className="text-[15px] text-[#c0c8e4] leading-relaxed">
                {release.channelNote}
              </p>

              <div className="mt-6">
                <p className="text-xs font-medium text-[#c0c8e4] mb-2">
                  Quick install / flash command
                </p>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[rgb(var(--uv-secondary-rgb)/0.36)] bg-[#05020d]/90 px-4 py-3">
                  <code className="flex-1 min-w-0 font-mono text-xs sm:text-[13px] text-[var(--uv-primary)] overflow-x-auto whitespace-nowrap pr-2">
                    {release.installCommand}
                  </code>
                  <button
                    type="button"
                    onClick={() => copyText(release.installCommand, 'cmd')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:border-[var(--uv-primary)] transition-colors"
                  >
                    {copiedKey === 'cmd' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--uv-tertiary)]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              {release.downloadUrl ? (
                <a
                  href={release.downloadUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 neon-button-primary"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download ({release.fileSize})
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleDownloadManifest}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 neon-button-primary"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Release Sheet ({release.fileSize})
                </button>
              )}
              <span className="inline-flex items-center gap-1.5 text-xs text-[#c0c8e4]">
                <ShieldCheck className="h-4 w-4 text-[var(--uv-tertiary)]" aria-hidden="true" />
                No account or payment needed
              </span>
            </div>

            <p className="mt-4 text-xs text-[#8b95b8] leading-relaxed">
              Compiled installers, Android APK, and OS images are published through GitHub Releases (over GitHub Pages file-size limits). Grab the release sheet above or check the PDF guide below.
            </p>

            {downloadNotice && (
              <p
                role="status"
                aria-live="polite"
                className="mt-3 text-xs font-medium text-[var(--uv-tertiary)]"
              >
                {downloadNotice}
              </p>
            )}
          </div>

          <dl className="lg:col-span-5 flex flex-col justify-center gap-4 border-t lg:border-t-0 lg:border-l border-white/12 pt-6 lg:pt-0 lg:pl-8 text-sm">
            <div>
              <dt className="text-xs text-[#8b95b8]">Package file</dt>
              <dd className="mt-0.5 font-mono text-[13px] text-[#f2f5ff] break-all">
                {release.fileName}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#8b95b8]">Architecture</dt>
              <dd className="mt-0.5 text-[#f2f5ff]">{release.architecture}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#8b95b8]">Requirements</dt>
              <dd className="mt-0.5 text-[#f2f5ff]">{release.requirements}</dd>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <dt className="text-xs text-[#8b95b8]">SHA-256 Checksum</dt>
                <button
                  type="button"
                  onClick={() => copyText(release.checksumSha256, 'sha')}
                  className="text-xs font-semibold text-[var(--uv-primary)] hover:underline whitespace-nowrap"
                >
                  {copiedKey === 'sha' ? 'Copied' : 'Copy hash'}
                </button>
              </div>
              <dd className="mt-0.5 font-mono text-[11px] leading-relaxed text-[#c0c8e4] break-all tabular-nums">
                {release.checksumSha256}
              </dd>
            </div>
          </dl>
        </div>

        {/* Direct PDF User Guide & Checksums Row (Bundled in GitHub Pages dist/downloads/) */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-8 uv-frame anime-glint-container flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[rgb(var(--uv-tertiary-rgb)/0.6)] bg-[rgb(var(--uv-tertiary-rgb)/0.14)] text-[var(--uv-tertiary)]">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-[#c0c8e4] mb-0.5">
                  Updated PDF Manual <span aria-hidden="true" className="mx-1.5 text-[#8b95b8]">·</span> {USER_GUIDE_ASSET.pages} pages <span aria-hidden="true" className="mx-1.5 text-[#8b95b8]">·</span> v{USER_GUIDE_ASSET.version}
                </p>
                <h3 className="font-display-cyber text-2xl font-bold text-[#f2f5ff]">
                  Naughty Platypus &amp; PlatypiOS User Guide
                </h3>
                <p className="mt-1 text-xs text-[#c0c8e4]">
                  Includes desktop, Android APK, ISO &amp; Pi 5 setup steps, all four Gotchis, blacklight presets, and Quack Shell commands.
                </p>
              </div>
            </div>

            <a
              href={USER_GUIDE_ASSET.href}
              download={USER_GUIDE_ASSET.fileName}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[rgb(var(--uv-tertiary-rgb)/0.75)] bg-[rgb(var(--uv-tertiary-rgb)/0.16)] px-5 py-2.5 text-sm font-semibold text-[var(--uv-tertiary)] whitespace-nowrap shrink-0 hover:bg-[var(--uv-tertiary)] hover:text-[#04020c] transition-colors"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download PDF
            </a>
          </div>

          <div className="md:col-span-4 uv-frame flex flex-col justify-between gap-4 rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[rgb(var(--uv-secondary-rgb)/0.6)] bg-[rgb(var(--uv-secondary-rgb)/0.14)] text-[var(--uv-secondary)]">
                <FileCheck2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display-cyber text-xl font-bold text-[#f2f5ff]">
                  Checksums File
                </h3>
                <p className="mt-0.5 text-xs text-[#c0c8e4]">
                  Verify all 6 package hashes before installing.
                </p>
              </div>
            </div>

            <a
              href={USER_GUIDE_ASSET.checksumsHref}
              download="SHA256SUMS.txt"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[rgb(var(--uv-secondary-rgb)/0.65)] bg-white/5 px-4 py-2 text-xs font-semibold text-[#f2f5ff] whitespace-nowrap hover:border-[var(--uv-primary)] hover:text-[var(--uv-primary)] transition-colors"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download SHA256SUMS.txt
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
