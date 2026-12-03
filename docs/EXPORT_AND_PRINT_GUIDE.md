# Export & Print Color Management Guide

## Print Presets & Dimensions

AlbumCraft Studio ships with standard studio album sizes including:
- **8 × 12 in** (2400 × 3600 px @ 300 DPI)
- **10 × 15 in** (3000 × 4500 px @ 300 DPI)
- **12 × 18 in** (3600 × 5400 px @ 300 DPI)
- **12 × 24 in Two-Page Spread** (7200 × 3600 px @ 300 DPI)
- **12 × 36 in Panoramic Spread** (10800 × 3600 px @ 300 DPI)
- Custom dimensions up to 60 × 60 in.

When bleed is enabled (default `3mm`), export dimensions automatically expand by `2 × bleedMm` converted at the chosen DPI.

## Resolution Warnings

AlbumCraft Studio never silently hides low-resolution upscaling. When a photo is selected, the right Properties sidebar calculates its effective print DPI for the current frame size:
- **< 150 DPI**: Red warning — image may look pixelated in print.
- **150 – 299 DPI**: Amber warning — below 300 DPI studio target.
- **>= 300 DPI**: Print-ready.

## Exporting

1. Click **Export** in the top toolbar.
2. Choose **Multi-Page PDF**, **JPEG**, or **PNG**.
3. Select Page Range (**All**, **Current Page**, or **Custom** e.g. `1-4, 7`).
4. Select **150 / 200 / 300 / Custom DPI** and toggle bleed inclusion.
5. Click **Export Now**.

## CMYK Print Workflow Note

HTML5 Canvas / Konva exports high-resolution **sRGB (IEC61966-2.1)** images and PDFs. Most digital photo labs (Noritsu, Fuji Frontier, HP Indigo) accept 300 DPI sRGB JPEG/PDF directly. If your offset press specifically requires **CMYK (e.g. Coated FOGRA39 / US Web Coated SWOP v2)**, convert the exported 300 DPI PDF using free open-source tools:
- **Scribus** (free desktop publishing): Import PDF/pages and export with a CMYK ICC profile.
- **Ghostscript**:
  ```powershell
  gswin64c -dSAFER -dBATCH -dNOPAUSE -sDEVICE=pdfwrite -sProcessColorModel=DeviceCMYK -sColorConversionStrategy=CMYK -sOutputFile=album_cmyk.pdf album_srgb.pdf
  ```
