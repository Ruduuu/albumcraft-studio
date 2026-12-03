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
