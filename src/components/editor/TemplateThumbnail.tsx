import type { AlbumTemplate, PhotoMaskShape } from '../../types/album';
import { getAssetById, svgToDataUrl } from '../../assets/assetLibrary';
import { getMaskClipRadius } from '../../utils/maskPaths';

interface TemplateThumbnailProps {
  template: AlbumTemplate;
}

function getBackgroundCss(template: AlbumTemplate): string {
  const g = template.background.gradient;
  if (g && g.stops.length >= 2) {
    return `linear-gradient(135deg, ${g.stops.map((s) => `${s.color} ${Math.round(s.offset * 100)}%`).join(', ')})`;
  }
  return template.background.fill || template.previewColor || '#f7f4ee';
}

function isDarkHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b < 115;
}

/**
 * Neutral darkroom photographic placeholder wells calibrated to print paper luminance.
 */
function getDarkroomWellFill(darkBg: boolean, idx: number): string {
  if (darkBg) {
    const darkShades = [
      'linear-gradient(155deg, #2b2b30 0%, #202024 100%)',
      'linear-gradient(155deg, #27272b 0%, #1c1c20 100%)',
    ];
    return darkShades[idx % darkShades.length];
  }
  const lightShades = [
    'linear-gradient(155deg, #2d2d31 0%, #212125 100%)',
    'linear-gradient(155deg, #343439 0%, #252529 100%)',
  ];
  return lightShades[idx % lightShades.length];
}

export default function TemplateThumbnail({ template }: TemplateThumbnailProps) {
  const baseBg = template.background.fill || template.previewColor || '#f7f4ee';
  const darkBg = isDarkHex(baseBg);

  return (
    <div
      style={{
        background: getBackgroundCss(template),
        aspectRatio: '3/2',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle architectural hairlines */}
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
                borderRadius: dec.shapeType === 'ellipse' ? '50%' : `${dec.cornerRadius || 0}px`,
                transform: dec.rotation ? `rotate(${dec.rotation}deg)` : undefined,
                opacity: dec.opacity ?? 0.5,
                pointerEvents: 'none',
                zIndex: 2,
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
                transform: dec.rotation ? `rotate(${dec.rotation}deg)` : undefined,
                opacity: dec.opacity ?? 0.85,
                pointerEvents: 'none',
                zIndex: 2,
              }}
            />
          );
        }
        return null;
      })}

      {/* Calibrated Photographic Drop Zones */}
      {template.photoSlots.map((slot, idx) => {
        const normalizedShape: PhotoMaskShape =
          slot.shape === 'ellipse' ? 'circle' : (slot.shape as PhotoMaskShape | undefined) || 'rect';
        const isPolaroid = normalizedShape === 'polaroid';
        const radius = isPolaroid ? '1px' : getMaskClipRadius(normalizedShape, slot.cornerRadius);
        const slotBorder =
          slot.borderWidth && slot.borderColor
            ? `1px solid ${slot.borderColor}`
            : `1px solid ${darkBg ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.14)'}`;

        const innerIndex = (
          <span
            style={{
              fontSize: 6.5,
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 500,
              letterSpacing: '0.16em',
              color: 'rgba(255,255,255,0.34)',
              userSelect: 'none',
            }}
          >
            {String(idx + 1).padStart(2, '0')}
          </span>
        );

        if (isPolaroid) {
          return (
            <div
              key={slot.id}
              style={{
                position: 'absolute',
                left: `${slot.x}%`,
                top: `${slot.y}%`,
                width: `${slot.width}%`,
                height: `${slot.height}%`,
                background: '#faf8f4',
                padding: '3% 3% 9% 3%',
                boxShadow: '0 3px 8px rgba(0,0,0,0.24)',
                transform: slot.rotation ? `rotate(${slot.rotation}deg)` : undefined,
                zIndex: 1,
                boxSizing: 'border-box',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  background: getDarkroomWellFill(false, idx),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {innerIndex}
              </div>
            </div>
          );
        }

        return (
          <div
            key={slot.id}
            style={{
              position: 'absolute',
              left: `${slot.x}%`,
              top: `${slot.y}%`,
              width: `${slot.width}%`,
              height: `${slot.height}%`,
              background: getDarkroomWellFill(darkBg, idx),
              border: slotBorder,
              boxShadow: slot.shadow ? '0 3px 10px rgba(0,0,0,0.24)' : '0 1px 3px rgba(0,0,0,0.12)',
              borderRadius: radius,
              transform: slot.rotation ? `rotate(${slot.rotation}deg)` : undefined,
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1,
            }}
          >
            {innerIndex}
          </div>
        );
      })}

      {/* Editorial Typography Lockups */}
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
            justifyContent:
              slot.align === 'left' ? 'flex-start' : slot.align === 'right' ? 'flex-end' : 'center',
            fontFamily: slot.fontFamily,
            fontStyle: slot.fontStyle?.includes('italic') ? 'italic' : 'normal',
            fontSize: Math.max(5.5, Math.min(9.5, (slot.fontSize || 18) * 0.22)),
            fontWeight: slot.fontStyle?.includes('bold') ? 600 : 400,
            letterSpacing: slot.letterSpacing ? `${Math.min(0.28, slot.letterSpacing * 0.03)}em` : '0.06em',
            color: slot.fill || '#ffffff',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            zIndex: 3,
            pointerEvents: 'none',
          }}
        >
          {slot.placeholder}
        </div>
      ))}

      {/* Lay-flat book spine crease */}
      {template.isSpread && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '50%',
            width: '10px',
            transform: 'translateX(-50%)',
            background:
              'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.18) 48%, rgba(255,255,255,0.1) 50%, rgba(0,0,0,0.14) 52%, rgba(0,0,0,0) 100%)',
            pointerEvents: 'none',
            zIndex: 4,
          }}
        />
      )}
    </div>
  );
}
