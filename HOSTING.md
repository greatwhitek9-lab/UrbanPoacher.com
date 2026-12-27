# Free Static Hosting & GitHub Pages Guide ($0/month)

This site is a 100% static Vite + React bundle with **no backend server, no database, and no paid API keys required**. Running `npm run build` outputs everything into `dist/` using relative asset paths (`base: './'`).

## What ships inside GitHub Pages (`public/downloads/`)
- `downloads/Naughty-Platypus-PlatypiOS-User-Guide-2.4.1.pdf` — Updated 4-page cyberpunk PDF user guide covering Naughty Platypus (macOS, Windows, Linux, Android APK), PlatypiOS (x86_64 ISO & Raspberry Pi 5 ARM64 image), all four Gotchis, blacklight presets, and Quack Shell commands.
- `downloads/SHA256SUMS.txt` — Checksum manifest for every release package.

## Step 1: Push to GitHub & Enable GitHub Pages
1. Use the **GitHub** action button in AI Studio to push this project to a repository on the `main` branch.
2. In your GitHub repository, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The included `.github/workflows/deploy-pages.yml` automatically builds `dist/` and deploys it live on every push to `main`.

## Step 2: Upload Compiled Binaries (`.dmg`, `.msi`, `.AppImage`, `.apk`, `.iso`, `.img.xz`)
Because GitHub caps single files in git at 100 MB (and GitHub Pages sites at 1 GB), attach compiled installers, the Android APK, and PlatypiOS OS images to a **GitHub Release** (`v2.4.1`) instead of committing them directly to git:
1. Open your GitHub repository → **Releases** → **Draft a new release**.
2. Tag the release `v2.4.1` and upload:
   - `NaughtyPlatypus-2.4.1-universal.dmg`
   - `NaughtyPlatypus-2.4.1-x64.msi`
   - `naughty-platypus-2.4.1-x86_64.AppImage`
   - `NaughtyPlatypus-2.4.1-universal.apk`
   - `platypios-2.4.1-amd64.iso`
   - `platypios-2.4.1-rpi5-arm64.img.xz`
3. Optionally set each item's `downloadUrl` in `src/data/siteContent.ts` to point directly at its GitHub Release asset link.

## Alternative Free Hosts
- **Cloudflare Pages**: Build command `npm run build`, output directory `dist`.
- **Netlify Drop**: Run `npm run build` locally and drag `dist/` into Netlify Drop.
