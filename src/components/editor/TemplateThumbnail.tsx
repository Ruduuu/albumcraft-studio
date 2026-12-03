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
  return template.background.fill || template.previewColor || '#f5efe6';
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
 * Generates an editorial neutral photographic mat gradient (no cartoon illustrations)
 * calibrated to harmonize with the spread background tone.
 */
function getStudioMatGradient(bgColor: string, idx: number): string {
  const dark = isDarkHex(bgColor);
  const lightMats = [
    'linear-gradient(155deg, #d7cec4 0%, #bfb3a4 52%, #a89989 100%)',
    'linear-gradient(155deg, #cfc7be 0%, #b5aaa0 52%, #9a8d82 100%)',
    'linear-gradient(155deg, #ddd4ca 0%, #c6b9ab 52%, #b0a191 100%)',
  ];
  const darkMats = [
    'linear-gradient(155deg, #32302d 0%, #262421 52%, #1c1a18 100%)',
    'linear-gradient(155deg, #3a3631 0%, #2b2824 52%, #201d1a 100%)',
    'linear-gradient(155deg, #2d2c2b 0%, #222120 52%, #181716 100%)',
  ];
  const palette = dark ? darkMats : lightMats;
  return palette[idx % palette.length];
}

export default function TemplateThumbnail({ template }: TemplateThumbnailProps) {
  const baseBg = template.background.fill || template.previewColor || '#f5efe6';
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
      {/* Decorative Shapes & Editorial Rule Lines */}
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
                opacity: dec.opacity ?? 0.8,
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
                opacity: dec.opacity ?? 0.9,
                pointerEvents: 'none',
                zIndex: 2,
              }}
            />
          );
        }
        return null;
      })}

      {/* Architectural Photographic Slots */}
      {template.photoSlots.map((slot, idx) => {
        const normalizedShape: PhotoMaskShape =
          slot.shape === 'ellipse' ? 'circle' : (slot.shape as PhotoMaskShape | undefined) || 'rect';
        const isPolaroid = normalizedShape === 'polaroid';
        const radius = isPolaroid ? '1px' : getMaskClipRadius(normalizedShape, slot.cornerRadius);
        const slotBorder =
          slot.borderWidth && slot.borderColor
            ? `1px solid ${slot.borderColor}`
            : `1px solid ${darkBg ? 'rgba(255,255,255,0.14)' : 'rgba(24,20,16,0.12)'}`;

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
                background: '#faf7f2',
                padding: '3% 3% 9% 3%',
                boxShadow: '0 3px 8px rgba(0,0,0,0.22)',
                transform: slot.rotation ? `rotate(${slot.rotation}deg)` : undefined,
                zIndex: 1,
                boxSizing: 'border-box',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  background: getStudioMatGradient(baseBg, idx),
                  border: '1px solid rgba(0,0,0,0.06)',
                }}
              />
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
              background: getStudioMatGradient(baseBg, idx),
              border: slotBorder,
              boxShadow: slot.shadow ? '0 3px 10px rgba(0,0,0,0.22)' : '0 1px 4px rgba(0,0,0,0.12)',
              borderRadius: radius,
              transform: slot.rotation ? `rotate(${slot.rotation}deg)` : undefined,
              overflow: 'hidden',
              zIndex: 1,
            }}
          >
            {/* Subtle museum inner aperture hairline */}
            <div
              style={{
                position: 'absolute',
                inset: '6%',
                border: `1px solid ${darkBg ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.34)'}`,
                borderRadius: radius,
                pointerEvents: 'none',
              }}
            />
          </div>
        );
      })}

      {/* Editorial Typography Slots */}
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

      {/* Lay-flat book spine crease on panoramic spreads */}
      {template.isSpread && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '50%',
            width: '12px',
            transform: 'translateX(-50%)',
            background:
              'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.16) 48%, rgba(255,255,255,0.12) 50%, rgba(0,0,0,0.14) 52%, rgba(0,0,0,0) 100%)',
            pointerEvents: 'none',
            zIndex: 4,
          }}
        />
      )}
    </div>
  );
}
