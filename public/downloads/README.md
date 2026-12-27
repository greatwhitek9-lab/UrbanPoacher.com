# Downloads Bundle (GitHub Pages)

Files in `public/downloads/` are copied directly into `dist/downloads/` when running `npm run build` and deployed to GitHub Pages via `.github/workflows/deploy-pages.yml`.

## Included right now
- `Naughty-Platypus-PlatypiOS-User-Guide-2.4.1.pdf` — Updated 4-page user guide covering both products, Android APK, PlatypiOS ISO & Pi 5 images, all four Gotchis, blacklight presets, and Quack Shell commands.
- `SHA256SUMS.txt` — Reference checksums for release verification.

## Where to put large binaries (`.dmg`, `.msi`, `.AppImage`, `.apk`, `.iso`, `.img.xz`)
GitHub enforces a 100 MB per-file git limit and a 1 GB GitHub Pages limit, so compiled installers and OS images should be uploaded to a **GitHub Release** (for example tag `v2.4.1`) instead of committed directly into git:

1. Push this repo to GitHub using the GitHub button in AI Studio.
2. Open your repo on GitHub → **Releases** → **Draft a new release** (`v2.4.1`).
3. Upload:
   - `NaughtyPlatypus-2.4.1-universal.dmg`
   - `NaughtyPlatypus-2.4.1-x64.msi`
   - `naughty-platypus-2.4.1-x86_64.AppImage`
   - `NaughtyPlatypus-2.4.1-universal.apk`
   - `platypios-2.4.1-amd64.iso`
   - `platypios-2.4.1-rpi5-arm64.img.xz`
4. Optional: Update each release's `downloadUrl` in `src/data/siteContent.ts` to point directly at its GitHub Release asset URL.
