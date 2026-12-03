# Template Creation & Asset Import Guide

## Creating Custom Reusable Templates

### Method 1: Save Any Designed Page Directly in the Editor
1. Design your layout on any album page (arrange photo placeholders/frames, text styles, and background).
2. Open **Project & Print Settings** (gear icon in the top toolbar).
3. Click **Save Page as Template**.
4. Your layout is saved locally and immediately appears in both the **Templates** panel and the Dashboard Template Library.

### Method 2: Define Templates in Code (`src/templates/`)
Each `AlbumTemplate` follows this TypeScript structure (`src/types/album.ts`):
- `id`: unique string (e.g. `wedding-021`)
- `category`: one of `wedding | prewedding | engagement | birthday | halfSaree | saree | baby | maternity | traditional | fashion | outdoor | custom`
- `style`: `minimal | luxury | traditional | floral | cinematic | collage | magazine | fullpage | modern`
- `photoSlots`: percentage coordinates (`0–100`) for `x`, `y`, `width`, `height`, plus `cornerRadius` and `shape`
- `textSlots`: percentage box + `placeholder`, `fontFamily`, `fontSize`, `fontStyle`, `fill`, `align`
- `background`: `{ fill }` or `{ gradient: { type, stops } }`

## Importing & Organizing Custom Design Assets

1. Open the **Elements** tab in the left sidebar.
2. Scroll to **Custom Assets**.
3. Click **+ Folder** to organize assets by shoot type (e.g. `Haldi`, `Gold Borders`, `Studio Logos`).
4. Click **Import** and choose `.png`, `.svg`, `.webp`, or `.jpg` overlays.
5. Click any imported asset to place it onto the active page. Custom assets persist locally across projects.
