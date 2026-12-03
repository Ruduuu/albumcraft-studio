# Development, Build & Deployment Guide

## 1. Local Development Prerequisites (Windows 10/11)

1. **Node.js (v20+ or v24)**: Install from nodejs.org or via `winget install OpenJS.NodeJS.LTS`.
2. **Git**: `winget install Git.Git`.
3. **Rust & Cargo** (required for Tauri 2 desktop builds):
   ```powershell
   winget install Rustlang.Rustup
   ```
4. **Microsoft C++ Build Tools** (required by Rust/Tauri on Windows):
   Install "Desktop development with C++" via Visual Studio Build Tools (`winget install Microsoft.VisualStudio.2022.BuildTools`).
5. **Microsoft Edge WebView2 Runtime**: Pre-installed on Windows 11 and modern Windows 10.

## 2. Installing Dependencies & Running Dev Mode

```powershell
npm install
npm run dev
```
For the native Tauri 2 desktop window:
```powershell
npx @tauri-apps/cli@^2 dev
```

## 3. Verification Commands

```powershell
npm run lint    # Static lint check with oxlint
npm test        # Core template, DPI, auto-layout, and export validation tests
npm run build   # TypeScript typecheck (tsc -b) + Vite production bundle
```

## 4. Generating Windows Installers (.exe & .msi)

```powershell
npx @tauri-apps/cli@^2 build --bundles nsis,msi
```
Installers are generated in:
- `src-tauri/target/release/bundle/nsis/AlbumCraft Studio_1.0.0_x64-setup.exe`
- `src-tauri/target/release/bundle/msi/AlbumCraft Studio_1.0.0_x64_en-US.msi`

## 5. GitHub Repository & Automated Releases

1. Initialize Git and push to GitHub:
   ```powershell
   git init
   git add .
   git commit -m "Initial release of AlbumCraft Studio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/albumcraft-studio.git
   git push -u origin main
   ```
2. Trigger a versioned release build:
   ```powershell
   git tag v1.0.0
   git push origin v1.0.0
   ```
   GitHub Actions (`.github/workflows/build.yml`) automatically runs lint, tests, frontend build, compiles the Rust/Tauri 2 Windows installers on `windows-latest`, and publishes the `.exe` and `.msi` files to **GitHub Releases**.
