import type { Context } from 'konva/lib/Context';
import type { PhotoMaskShape } from '../types/album';

/** Trace a Konva canvas clipping path for the given photo frame mask shape. */
export function traceMaskPath(
  ctx: Context,
  shape: PhotoMaskShape | undefined,
  w: number,
  h: number,
  cornerRadius = 0
): void {
  ctx.beginPath();
  if (shape === 'arch') {
    const r = Math.min(w / 2, h * 0.55);
    ctx.moveTo(0, h);
    ctx.lineTo(0, r);
    ctx.bezierCurveTo(0, r * 0.2, w * 0.22, 0, w / 2, 0);
    ctx.bezierCurveTo(w * 0.78, 0, w, r * 0.2, w, r);
    ctx.lineTo(w, h);
    ctx.closePath();
    return;
  }

  if (shape === 'circle') {
    ctx.ellipse(w / 2, h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.closePath();
    return;
  }

  if (shape === 'pill') {
    const r = Math.min(w, h) / 2;
    ctx.roundRect(0, 0, w, h, r);
    ctx.closePath();
    return;
  }

  if (cornerRadius > 0) {
    ctx.roundRect(0, 0, w, h, Math.min(cornerRadius, w / 2, h / 2));
    ctx.closePath();
    return;
  }

  ctx.rect(0, 0, w, h);
  ctx.closePath();
}

export function getMaskClipRadius(shape: PhotoMaskShape | undefined, cornerRadius = 0): string {
  if (shape === 'arch') return '50% 50% 0 0 / 38% 38% 0 0';
  if (shape === 'circle') return '50%';
  if (shape === 'pill') return '999px';
  if (cornerRadius > 0) return `${Math.min(12, cornerRadius / 2)}px`;
  return '1px';
}

export function createDarkroomSlotDataUrl(slotIndex: number): string {
  const label = `PHOTO ${String(slotIndex + 1).padStart(2, '0')}`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360"><rect fill="#232327" width="480" height="360"/><g fill="none" stroke="#c5a467" stroke-opacity="0.32" stroke-width="1.2"><path d="M18 42 L18 18 L42 18"/><path d="M438 18 L462 18 L462 42"/><path d="M18 318 L18 342 L42 342"/><path d="M438 342 L462 342 L462 318"/><circle cx="240" cy="168" r="18" stroke-opacity="0.22"/><line x1="228" y1="168" x2="252" y2="168" stroke-opacity="0.22"/><line x1="240" y1="156" x2="240" y2="180" stroke-opacity="0.22"/></g><text x="240" y="212" fill="#9a9a9f" font-family="Montserrat, sans-serif" font-size="11" letter-spacing="3" text-anchor="middle">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
