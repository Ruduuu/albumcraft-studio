# Troubleshooting Guide

## 1. Tauri Windows Build Fails with Missing `rustc` or `link.exe`
- Ensure Rust is installed (`rustc --version`) and **Visual Studio Build Tools** with **Desktop development with C++** is installed.
- Restart your terminal after installing Rust/MSVC so `PATH` updates take effect.

## 2. White Screen or WebView2 Error on Windows
- Windows 10 older builds may require installing the **Microsoft Edge WebView2 Evergreen Bootstrapper** from Microsoft. Windows 11 includes it by default.

## 3. Large Photo Collection Slows Down Import
- AlbumCraft Studio generates 200px JPEG thumbnails for the Photo Library grid and skips duplicate files matching filename + size.
- For 500+ raw DSLR photos, export JPEGs from Lightroom/Capture One at ~4000px long edge before importing to keep RAM usage comfortably under 16 GB.

## 4. Crash Recovery
- AlbumCraft Studio autosaves every 30 seconds and writes crash recovery snapshots to IndexedDB on edits.
- If the app closes unexpectedly, reopening the project from the Dashboard will detect the newer recovery snapshot and prompt to restore unsaved changes.

## 5. Backing Up or Moving Projects Between PCs
- Open the project → click **Settings** (gear icon) → **Export .albumcraft File**.
- On the new PC, click **Import Project** on the Dashboard and select the `.albumcraft.json` file.
