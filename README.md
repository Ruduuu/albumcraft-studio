# AlbumCraft Studio

**AlbumCraft Studio** is a professional, offline-first photography album designing desktop application for Windows 10/11. Built for photographers and studios, it combines Canva-style ease of use with print-ready layout precision — with **zero recurring subscriptions**, **zero cloud lock-in**, and **100% local privacy**.

---

## Key Features

- **131 Original Album Templates across 12 Categories**:
  - Wedding, Pre-Wedding, Engagement, Birthday, Half-Saree Function, Saree Function, Baby Photography, Maternity, Traditional Indian, Fashion Photography, Outdoor Photoshoot, and Custom Albums.
  - Styles include Minimal, Luxury, Traditional, Floral, Cinematic, Collage, Magazine, Full-Page, and Modern.
  - Save any page layout as a reusable custom template.
- **Automatic Album Designer**:
  - Import client photos and distribute them automatically across pages with orientation/aspect-ratio matching, duplicate avoidance, favorite prioritization, and 5 automatic layout styles (`Balanced`, `Minimal`, `Luxury`, `Traditional`, `Collage`).
- **Professional Konva Canvas Editor**:
  - Drag-and-drop photo placement (drop directly onto an existing frame to replace without breaking layout, or drop onto canvas).
  - Resize, rotate, flip H/V, crop & zoom/pan inside frames, opacity, rounded corners, borders, drop shadows, and brightness/contrast/saturation/blur adjustments.
  - Rich text editing (double-click inline edit, font family, size, bold/italic, letter spacing, line height, shadows).
  - Built-in Backgrounds, Decorative Frames, Traditional Indian Vector Elements, Celebration Stickers, Shapes, and Layer Management.
  - Alignment guides, grid overlay, print bleed & safe-area guides, two-page spread center-fold guide, context menus, keyboard shortcuts, and 50-step Undo/Redo history.
- **Photo Management & Print Safety**:
  - Multi-photo import (JPEG, PNG, WebP), duplicate detection, search, sort, favorites, and automatic low-resolution DPI print warnings.
- **Print-Ready Export**:
  - Export individual pages, custom ranges, or complete albums as **Multi-Page PDF**, **JPEG**, or **PNG** at **150 / 200 / 300 / Custom DPI** with configurable bleed margins.
- **Local Project Management & Recovery**:
  - Autosave every 30 seconds, crash recovery snapshots via IndexedDB, native SQLite metadata storage in the Tauri 2 Windows shell, and portable `.albumcraft.json` export/import.

---

## Technology Stack

- **Desktop Packaging**: Tauri 2 (Rust + WebView2, bundled SQLite via `rusqlite`)
- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide Icons
- **Canvas Engine**: Konva.js + React Konva
- **State Management**: Zustand
- **Export**: jsPDF + off-screen high-DPI Konva rendering
- **Storage**: IndexedDB + localStorage metadata index + Tauri native SQLite (`albumcraft.db`)

---

## Folder Structure

```text
albumcraft-studio/
├── .github/workflows/build.yml   # Automated Windows CI/CD & GitHub Releases
├── docs/                         # Setup, templates, export, and troubleshooting guides
├── src/
│   ├── components/
│   │   ├── editor/
│   │   │   ├── Canvas/           # Konva interactive canvas & guides
│   │   │   ├── Sidebar/panels/   # Templates, Photos, Backgrounds, Frames, Elements, Text, Stickers, Shapes, Layers
│   │   │   ├── Sidebar/          # RightSidebar property inspector
│   │   │   ├── Toolbar/          # TopToolbar & export workflow
│   │   │   ├── AutoLayoutModal.tsx
│   │   │   ├── PageNavigator.tsx
│   │   │   ├── PreviewModal.tsx
│   │   │   └── ProjectSettingsModal.tsx
│   │   └── ui/                   # Reusable Modal, ContextMenu, Controls
│   ├── engine/
│   │   ├── autoLayout.ts         # Intelligent photo distribution engine
│   │   └── exportEngine.ts       # Offscreen high-DPI PNG/JPEG & multi-page PDF exporter
│   ├── hooks/                    # useAutoSave, useKeyboard
│   ├── routes/                   # Dashboard.tsx, Editor.tsx
│   ├── store/                    # Zustand stores (project, editor, photo, history)
│   ├── templates/                # 131 original template definitions
│   ├── types/                    # TypeScript interfaces
│   └── utils/                    # Helpers, DPI math, IndexedDB + Tauri storage bridge
├── src-tauri/                    # Tauri 2 Rust backend (SQLite + Windows NSIS/MSI config)
└── tests/                        # Automated engine & template test suite
```

---

## Quick Start

### Prerequisites
- **Node.js 20+** and **npm**
- For Windows desktop packaging (`.exe` / `.msi`): **Rust** (`rustup`), **Visual Studio C++ Build Tools**, and **WebView2** (pre-installed on Windows 10/11).

### Run Locally (Web / Studio Mode)
```bash
npm install
npm run dev
```

### Run Tests, Linter & Production Build
```bash
npm run lint
npm test
npm run build
```

### Build Windows Installer (.exe & .msi)
```bash
npx @tauri-apps/cli@^2 build --bundles nsis,msi
```

See the documentation in `docs/` for detailed instructions:
- [Development & Build Guide](docs/DEVELOPMENT.md)
- [Templates & Asset Import Guide](docs/TEMPLATES_AND_ASSETS.md)
- [Export & Print Color Management Guide](docs/EXPORT_AND_PRINT_GUIDE.md)
- [Troubleshooting Guide](docs/TROUBLESHOOTING.md)
