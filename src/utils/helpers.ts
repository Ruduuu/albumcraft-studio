// Utility helpers for AlbumCraft Studio

/** Generate a unique ID */
export function generateId(): string {
  return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
}

/** Format file size to human readable */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Format date to human readable */
export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/** Convert inches to pixels at a given DPI */
export function inchesToPixels(inches: number, dpi: number): number {
  return Math.round(inches * dpi);
}

/** Convert mm to inches */
export function mmToInches(mm: number): number {
  return mm / 25.4;
}

/** Convert mm to pixels at a given DPI */
export function mmToPixels(mm: number, dpi: number): number {
  return Math.round(mmToInches(mm) * dpi);
}

/** Clamp a value between min and max */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Debounce a function */
export function debounce<T extends (...args: unknown[]) => void>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/** Download a file from data URL */
export function downloadFile(dataUrl: string, filename: string): void {
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  a.click();
}

/** Get aspect ratio string */
export function getAspectRatioLabel(w: number, h: number): string {
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const g = gcd(Math.round(w), Math.round(h));
  return `${Math.round(w) / g}:${Math.round(h) / g}`;
}

/** Capitalize first letter */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/** Convert camelCase to Title Case */
export function camelToTitle(str: string): string {
  return str.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase());
}

/** Check if image resolution is sufficient for print */
export function checkPrintResolution(
  imageWidth: number,
  imageHeight: number,
  printWidthInches: number,
  printHeightInches: number,
  requiredDpi = 300
): { ok: boolean; actualDpiX: number; actualDpiY: number; warning?: string } {
  const actualDpiX = imageWidth / printWidthInches;
  const actualDpiY = imageHeight / printHeightInches;
  const minDpi = Math.min(actualDpiX, actualDpiY);

  if (minDpi < 150) {
    return {
      ok: false,
      actualDpiX,
      actualDpiY,
      warning: `Image resolution too low (${Math.round(minDpi)} DPI). Minimum 150 DPI recommended.`,
    };
  }
  if (minDpi < requiredDpi) {
    return {
      ok: true,
      actualDpiX,
      actualDpiY,
      warning: `Image resolution is ${Math.round(minDpi)} DPI, below the ${requiredDpi} DPI target. Quality may be reduced.`,
    };
  }
  return { ok: true, actualDpiX, actualDpiY };
}

/** Canvas to data URL with quality */
export function canvasToDataUrl(
  canvas: HTMLCanvasElement,
  format: 'jpeg' | 'png' = 'jpeg',
  quality = 0.95
): string {
  return canvas.toDataURL(`image/${format}`, quality);
}

/** Load an image as HTMLImageElement */
export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** Percentage to canvas coordinate */
export function pctToCanvas(pct: number, totalSize: number): number {
  return (pct / 100) * totalSize;
}

/** Album category display names */
export const CATEGORY_NAMES: Record<string, string> = {
  wedding: 'Wedding',
  prewedding: 'Pre-Wedding',
  engagement: 'Engagement',
  birthday: 'Birthday',
  halfSaree: 'Half-Saree Function',
  saree: 'Saree Function',
  baby: 'Baby Photography',
  maternity: 'Maternity',
  traditional: 'Traditional',
  fashion: 'Fashion',
  outdoor: 'Outdoor',
  custom: 'Custom',
};

/** Standard album size presets */
export const ALBUM_SIZE_PRESETS = [
  { label: '8×12 inches (Standard)', widthInches: 12, heightInches: 8, orientation: 'landscape' as const, isSpread: false },
  { label: '10×15 inches (Large)', widthInches: 15, heightInches: 10, orientation: 'landscape' as const, isSpread: false },
  { label: '12×18 inches (XL)', widthInches: 18, heightInches: 12, orientation: 'landscape' as const, isSpread: false },
  { label: '12×24 inches (Two-Page Spread)', widthInches: 24, heightInches: 12, orientation: 'landscape' as const, isSpread: true },
  { label: '12×36 inches (Panoramic Spread)', widthInches: 36, heightInches: 12, orientation: 'landscape' as const, isSpread: true },
  { label: '12×12 inches (Square)', widthInches: 12, heightInches: 12, orientation: 'landscape' as const, isSpread: false },
  { label: '8×8 inches (Small Square)', widthInches: 8, heightInches: 8, orientation: 'landscape' as const, isSpread: false },
  { label: '5×7 inches (Portrait)', widthInches: 5, heightInches: 7, orientation: 'portrait' as const, isSpread: false },
  { label: '4×6 inches (Photo Print)', widthInches: 6, heightInches: 4, orientation: 'landscape' as const, isSpread: false },
  { label: 'A4 Portrait', widthInches: 8.27, heightInches: 11.69, orientation: 'portrait' as const, isSpread: false },
  { label: 'A4 Landscape', widthInches: 11.69, heightInches: 8.27, orientation: 'landscape' as const, isSpread: false },
  { label: 'A3 Landscape', widthInches: 16.54, heightInches: 11.69, orientation: 'landscape' as const, isSpread: false },
];

/** Get canvas display scale factor */
export function getCanvasScale(
  canvasWidth: number,
  canvasHeight: number,
  containerWidth: number,
  containerHeight: number,
  padding = 60
): number {
  const availW = containerWidth - padding * 2;
  const availH = containerHeight - padding * 2;
  const scaleW = availW / canvasWidth;
  const scaleH = availH / canvasHeight;
  return Math.min(scaleW, scaleH, 1);
}
