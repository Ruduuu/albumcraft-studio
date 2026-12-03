import { Image } from 'lucide-react';
import type { AlbumTemplate } from '../../types/album';
import { getAssetById, svgToDataUrl } from '../../assets/assetLibrary';

interface TemplateThumbnailProps {
  template: AlbumTemplate;
}

function getBackgroundCss(template: AlbumTemplate): string {
  const g = template.background.gradient;
  if (g && g.stops.length >= 2) {
    return `linear-gradient(135deg, ${g.stops.map((s) => `${s.color} ${Math.round(s.offset * 100)}%`).join(', ')})`;
  }
  return template.background.fill || template.previewColor || '#1a1a2e';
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
                width: `${dec.width || 16}%`,
                height: `${dec.height || 16}%`,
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

      {/* Photo Slots */}
      {template.photoSlots.map((slot, idx) => (
        <div
          key={slot.id}
          style={{
            position: 'absolute',
            left: `${slot.x}%`,
            top: `${slot.y}%`,
            width: `${slot.width}%`,
            height: `${slot.height}%`,
            background:
              idx % 2 === 0
                ? 'linear-gradient(135deg, rgba(255,255,255,0.22), rgba(255,255,255,0.08))'
                : 'linear-gradient(135deg, rgba(201,168,76,0.22), rgba(255,255,255,0.1))',
            border: '1px solid rgba(255,255,255,0.4)',
            borderRadius: `${Math.min(12, (slot.cornerRadius || 0) / 2)}px`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1,
          }}
        >
          <Image size={9} color="rgba(255,255,255,0.65)" />
        </div>
      ))}

      {/* Text Slots */}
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
            fontSize: 6,
            fontWeight: 700,
            color: slot.fill || '#ffffff',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            zIndex: 3,
            textShadow: '0 1px 2px rgba(0,0,0,0.4)',
          }}
        >
          {slot.placeholder}
        </div>
      ))}
    </div>
  );
}
