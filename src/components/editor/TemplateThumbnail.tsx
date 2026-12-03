import type { AlbumCategory, AlbumTemplate } from '../../types/album';
import { getAssetById, svgToDataUrl } from '../../assets/assetLibrary';

interface TemplateThumbnailProps {
  template: AlbumTemplate;
}

function getBackgroundCss(template: AlbumTemplate): string {
  const g = template.background.gradient;
  if (g && g.stops.length >= 2) {
    return `linear-gradient(135deg, ${g.stops.map((s) => `${s.color} ${Math.round(s.offset * 100)}%`).join(', ')})`;
  }
  return template.background.fill || template.previewColor || '#f5efe6';
}

// Atmospheric editorial photo-style SVG scenes for realistic Canva-Pro-like template previews
function getRealisticSlotArtwork(category: AlbumCategory, idx: number): string {
  const scenes: Record<AlbumCategory, string[]> = {
    wedding: [
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#d8be9e"/><stop offset="100%" stop-color="#8b6b52"/></linearGradient></defs><rect width="120" height="90" fill="url(#g)"/><circle cx="88" cy="24" r="18" fill="#fff3e0" fill-opacity="0.35"/><path d="M0 90 L0 64 Q36 52 72 68 Q98 76 120 62 L120 90 Z" fill="#4e3629" fill-opacity="0.45"/><circle cx="52" cy="48" r="8" fill="#3a261c" fill-opacity="0.55"/><circle cx="67" cy="50" r="7.5" fill="#3a261c" fill-opacity="0.55"/><path d="M40 86 Q52 60 60 66 Q68 60 80 86 Z" fill="#fffaf3" fill-opacity="0.65"/></svg>`,
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e8d5c4"/><stop offset="100%" stop-color="#9c7a63"/></linearGradient></defs><rect width="120" height="90" fill="url(#g)"/><circle cx="60" cy="40" r="22" fill="#ffffff" fill-opacity="0.22"/><path d="M18 90 Q60 54 102 90 Z" fill="#5e4334" fill-opacity="0.38"/></svg>`,
    ],
    prewedding: [
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e39d82"/><stop offset="55%" stop-color="#c97a7e"/><stop offset="100%" stop-color="#4e3447"/></linearGradient></defs><rect width="120" height="90" fill="url(#g)"/><circle cx="60" cy="36" r="20" fill="#ffe8d6" fill-opacity="0.55"/><path d="M0 90 L0 68 Q45 58 120 72 L120 90 Z" fill="#2d1a26" fill-opacity="0.65"/></svg>`,
    ],
    engagement: [
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#b8a18c"/><stop offset="100%" stop-color="#4b3e36"/></linearGradient></defs><rect width="120" height="90" fill="url(#g)"/><circle cx="54" cy="46" r="14" fill="none" stroke="#f6e6c9" stroke-width="2.5" stroke-opacity="0.8"/><circle cx="68" cy="46" r="14" fill="none" stroke="#f6e6c9" stroke-width="2.5" stroke-opacity="0.8"/></svg>`,
    ],
    birthday: [
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f5c6aa"/><stop offset="100%" stop-color="#c67d63"/></linearGradient></defs><rect width="120" height="90" fill="url(#g)"/><circle cx="34" cy="28" r="10" fill="#fff5eb" fill-opacity="0.45"/><circle cx="86" cy="60" r="16" fill="#fff5eb" fill-opacity="0.3"/></svg>`,
    ],
    halfSaree: [
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#d48996"/><stop offset="55%" stop-color="#9e4259"/><stop offset="100%" stop-color="#471a26"/></linearGradient></defs><rect width="120" height="90" fill="url(#g)"/><circle cx="90" cy="24" r="16" fill="#f7d68a" fill-opacity="0.4"/><path d="M16 90 Q60 44 104 90 Z" fill="#f3d68f" fill-opacity="0.35"/></svg>`,
    ],
    saree: [
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#c48f5a"/><stop offset="100%" stop-color="#5e242a"/></linearGradient></defs><rect width="120" height="90" fill="url(#g)"/><circle cx="32" cy="26" r="18" fill="#ffe6ba" fill-opacity="0.3"/><path d="M0 90 Q60 52 120 90 Z" fill="#2d0c12" fill-opacity="0.45"/></svg>`,
    ],
    baby: [
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e8d8cd"/><stop offset="100%" stop-color="#c9b4a7"/></linearGradient></defs><rect width="120" height="90" fill="url(#g)"/><circle cx="60" cy="45" r="24" fill="#ffffff" fill-opacity="0.42"/></svg>`,
    ],
    maternity: [
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#edd1c9"/><stop offset="100%" stop-color="#b58d84"/></linearGradient></defs><rect width="120" height="90" fill="url(#g)"/><circle cx="82" cy="28" r="22" fill="#fff7f2" fill-opacity="0.45"/><path d="M0 90 Q50 56 120 82 L120 90 Z" fill="#70514a" fill-opacity="0.3"/></svg>`,
    ],
    traditional: [
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#d49e54"/><stop offset="100%" stop-color="#69201b"/></linearGradient></defs><rect width="120" height="90" fill="url(#g)"/><circle cx="60" cy="42" r="20" fill="#fce4a6" fill-opacity="0.3"/></svg>`,
    ],
    fashion: [
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#78736c"/><stop offset="100%" stop-color="#222120"/></linearGradient></defs><rect width="120" height="90" fill="url(#g)"/><ellipse cx="60" cy="42" rx="16" ry="26" fill="#e6e1da" fill-opacity="0.25"/></svg>`,
    ],
    outdoor: [
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#9cb8b5"/><stop offset="60%" stop-color="#dfd3be"/><stop offset="100%" stop-color="#586e5c"/></linearGradient></defs><rect width="120" height="90" fill="url(#g)"/><path d="M0 90 L38 54 L70 72 L96 48 L120 70 L120 90 Z" fill="#3a4f3e" fill-opacity="0.55"/></svg>`,
    ],
    custom: [
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#cfc3b4"/><stop offset="100%" stop-color="#7a6d60"/></linearGradient></defs><rect width="120" height="90" fill="url(#g)"/><circle cx="84" cy="28" r="18" fill="#ffffff" fill-opacity="0.28"/></svg>`,
    ],
  };

  const list = scenes[category] || scenes.custom;
  const svg = list[idx % list.length];
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export default function TemplateThumbnail({ template }: TemplateThumbnailProps) {
  return (
    <div
      style={{
        background: getBackgroundCss(template),
        aspectRatio: '3/2',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative Shapes & Borders */}
      {template.decorations.map((dec) => {
        if (dec.type === 'shape') {
          return (
            <div
              key={dec.id}
              style={{
                position: 'absolute',
                left: `${dec.x}%`,
                top: `${dec.y}%`,
                width: `${dec.width || 10}%`,
                height: `${dec.height || 10}%`,
                background: dec.fill && dec.fill !== 'transparent' ? dec.fill : 'transparent',
                border: dec.stroke ? `1px solid ${dec.stroke}` : undefined,
                borderRadius: dec.shapeType === 'ellipse' ? '50%' : `${dec.cornerRadius || 2}px`,
                opacity: dec.opacity ?? 0.8,
                pointerEvents: 'none',
              }}
            />
          );
        }
        if (dec.type === 'ornament') {
          const asset = dec.assetId ? getAssetById(dec.assetId) : undefined;
          const src = dec.svgMarkup
            ? svgToDataUrl(dec.svgMarkup)
            : asset
            ? svgToDataUrl(asset.svg)
            : null;
          if (!src) return null;
          return (
            <img
              key={dec.id}
              src={src}
              alt=""
              style={{
                position: 'absolute',
                left: `${dec.x}%`,
                top: `${dec.y}%`,
                width: `${dec.width || 14}%`,
                height: `${dec.height || 14}%`,
                objectFit: 'contain',
                opacity: dec.opacity ?? 0.9,
                pointerEvents: 'none',
                zIndex: 2,
              }}
            />
          );
        }
        return null;
      })}

      {/* Realistic Editorial Photo Slots */}
      {template.photoSlots.map((slot, idx) => (
        <div
          key={slot.id}
          style={{
            position: 'absolute',
            left: `${slot.x}%`,
            top: `${slot.y}%`,
            width: `${slot.width}%`,
            height: `${slot.height}%`,
            backgroundImage: getRealisticSlotArtwork(template.category, idx),
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            border: '1px solid rgba(255,255,255,0.45)',
            boxShadow: '0 2px 6px rgba(0,0,0,0.18)',
            borderRadius: `${Math.min(12, (slot.cornerRadius || 0) / 2)}px`,
            zIndex: 1,
          }}
        />
      ))}

      {/* Real Typography Text Slots */}
      {template.textSlots.map((slot) => (
        <div
          key={slot.id}
          style={{
            position: 'absolute',
            left: `${slot.x}%`,
            top: `${slot.y}%`,
            width: `${slot.width}%`,
            height: `${Math.max(4, slot.height)}%`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: slot.align === 'left' ? 'flex-start' : slot.align === 'right' ? 'flex-end' : 'center',
            fontFamily: slot.fontFamily,
            fontStyle: slot.fontStyle?.includes('italic') ? 'italic' : 'normal',
            fontSize: 6.5,
            fontWeight: 600,
            letterSpacing: '0.04em',
            color: slot.fill || '#ffffff',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            zIndex: 3,
          }}
        >
          {slot.placeholder}
        </div>
      ))}
    </div>
  );
}
