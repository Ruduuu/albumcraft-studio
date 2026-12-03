import { useEditorStore } from '../../../../store/editorStore';
import { useHistoryStore } from '../../../../store/historyStore';
import type { ImageElement, PhotoMaskShape, ShapeElement } from '../../../../types/album';
import { Frame } from 'lucide-react';

interface FramePreset {
  id: string;
  label: string;
  maskShape: PhotoMaskShape;
  cornerRadius: number;
  borderEnabled: boolean;
  borderColor: string;
  borderWidth: number;
  shadowEnabled: boolean;
  previewBorderRadius: string;
  previewBorder: string;
}

const FRAME_PRESETS: FramePreset[] = [
  {
    id: 'clean',
    label: 'Sharp Editorial',
    maskShape: 'rect',
    cornerRadius: 0,
    borderEnabled: false,
    borderColor: '#ffffff',
    borderWidth: 0,
    shadowEnabled: false,
    previewBorderRadius: '1px',
    previewBorder: '1px solid rgba(255,255,255,0.2)',
  },
  {
    id: 'arch',
    label: 'Palace Arch',
    maskShape: 'arch',
    cornerRadius: 0,
    borderEnabled: true,
    borderColor: '#c5a467',
    borderWidth: 1.5,
    shadowEnabled: true,
    previewBorderRadius: '50% 50% 0 0 / 45% 45% 0 0',
    previewBorder: '1.5px solid #c5a467',
  },
  {
    id: 'circle',
    label: 'Cameo Circle',
    maskShape: 'circle',
    cornerRadius: 0,
    borderEnabled: true,
    borderColor: '#c5a467',
    borderWidth: 1.5,
    shadowEnabled: true,
    previewBorderRadius: '50%',
    previewBorder: '1.5px solid #c5a467',
  },
  {
    id: 'pill',
    label: 'Capsule Pill',
    maskShape: 'pill',
    cornerRadius: 0,
    borderEnabled: false,
    borderColor: '#ffffff',
    borderWidth: 0,
    shadowEnabled: true,
    previewBorderRadius: '999px',
    previewBorder: '1px solid rgba(255,255,255,0.25)',
  },
  {
    id: 'polaroid',
    label: 'Gallery Polaroid',
    maskShape: 'polaroid',
    cornerRadius: 2,
    borderEnabled: false,
    borderColor: '#faf8f5',
    borderWidth: 0,
    shadowEnabled: true,
    previewBorderRadius: '2px',
    previewBorder: '4px solid #faf8f5',
  },
  {
    id: 'ivory-mat',
    label: 'Museum White Mat',
    maskShape: 'rect',
    cornerRadius: 0,
    borderEnabled: true,
    borderColor: '#f8f5f0',
    borderWidth: 12,
    shadowEnabled: true,
    previewBorderRadius: '1px',
    previewBorder: '5px solid #f8f5f0',
  },
  {
    id: 'champagne-foil',
    label: 'Champagne Hairline',
    maskShape: 'rect',
    cornerRadius: 2,
    borderEnabled: true,
    borderColor: '#c5a467',
    borderWidth: 2.5,
    shadowEnabled: true,
    previewBorderRadius: '2px',
    previewBorder: '1.5px solid #c5a467',
  },
  {
    id: 'soft-round',
    label: 'Soft Studio Corner',
    maskShape: 'rect',
    cornerRadius: 14,
    borderEnabled: false,
    borderColor: '#ffffff',
    borderWidth: 0,
    shadowEnabled: true,
    previewBorderRadius: '8px',
    previewBorder: '1px solid rgba(255,255,255,0.25)',
  },
];

export default function FramesPanel() {
  const editorStore = useEditorStore();
  const historyStore = useHistoryStore();
  const { currentPageData } = editorStore;
  const selected = editorStore.getSelectedElements();
  const selectedImage = selected.find((e) => e.type === 'image') as ImageElement | undefined;

  const applyFrame = (preset: FramePreset) => {
    if (selectedImage) {
      editorStore.updateElement(selectedImage.id, {
        maskShape: preset.maskShape,
        cornerRadius: preset.cornerRadius,
        border: {
          enabled: preset.borderEnabled,
          color: preset.borderColor,
          width: preset.borderWidth,
          style: 'solid',
        },
        shadow: {
          ...selectedImage.shadow,
          enabled: preset.shadowEnabled,
          blur: 20,
          offsetX: 0,
          offsetY: 6,
          opacity: 0.22,
        },
      } as Partial<ImageElement>);
      if (currentPageData) historyStore.pushHistory(currentPageData, `Apply frame: ${preset.label}`);
      return;
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><defs><linearGradient id="pbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e8dfd3"/><stop offset="100%" stop-color="#c9bba8"/></linearGradient></defs><rect fill="url(#pbg)" width="400" height="300"/><text x="200" y="150" fill="#5b4e42" font-family="Georgia, serif" font-style="italic" font-size="18" text-anchor="middle" dominant-baseline="middle">Drop Photo Here</text></svg>`;
    const dims = preset.maskShape === 'circle' ? { w: 280, h: 280 } : preset.maskShape === 'arch' ? { w: 260, h: 340 } : { w: 360, h: 270 };
    const id = editorStore.addImageElement(
      `data:image/svg+xml,${encodeURIComponent(svg)}`,
      120,
      100,
      dims.w,
      dims.h
    );
    editorStore.updateElement(id, {
      name: `${preset.label} Frame`,
      maskShape: preset.maskShape,
      cornerRadius: preset.cornerRadius,
      border: {
        enabled: preset.borderEnabled,
        color: preset.borderColor,
        width: preset.borderWidth,
        style: 'solid',
      },
      shadow: {
        enabled: preset.shadowEnabled,
        color: '#000000',
        blur: 20,
        offsetX: 0,
        offsetY: 6,
        opacity: 0.22,
      },
    } as Partial<ImageElement>);
    if (currentPageData) historyStore.pushHistory(currentPageData, `Add frame: ${preset.label}`);
  };

  const addDecorativeBorderBox = (color: string, width = 1.5) => {
    const id = editorStore.addShapeElement('rect', 36, 36);
    editorStore.updateElement(id, {
      name: 'Gallery Border Rule',
      fill: 'transparent',
      stroke: color,
      strokeWidth: width,
      transform: { x: 36, y: 36, width: 620, height: 420, rotation: 0, scaleX: 1, scaleY: 1 },
    } as Partial<ShapeElement>);
    if (currentPageData) historyStore.pushHistory(currentPageData, 'Add hairline border');
  };

  return (
    <div style={{ padding: 10, overflowY: 'auto', height: '100%' }}>
      <div
        style={{
          background: 'var(--bg-secondary)',
          borderRadius: 6,
          padding: '8px 10px',
          fontSize: 11,
          color: 'var(--text-secondary)',
          marginBottom: 12,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <Frame size={14} color="var(--accent-primary)" />
        <span>
          {selectedImage
            ? `Apply mask/mat to "${selectedImage.name}"`
            : 'Click to insert shaped photo frame'}
        </span>
      </div>

      <div className="sidebar-label">Photo Masks & Gallery Mats</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 16 }}>
        {FRAME_PRESETS.map((preset) => (
          <button
            key={preset.id}
            onClick={() => applyFrame(preset)}
            style={{
              background: 'var(--bg-secondary)',
              border: `1px solid ${selectedImage?.maskShape === preset.maskShape ? 'var(--accent-primary)' : 'var(--border-default)'}`,
              borderRadius: 6,
              padding: 10,
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <div
              style={{
                width: preset.maskShape === 'circle' ? 46 : 64,
                height: 46,
                background: 'linear-gradient(135deg, #3c3630, #25211d)',
                borderRadius: preset.previewBorderRadius,
                border: preset.previewBorder,
                boxShadow: preset.shadowEnabled ? '0 4px 10px rgba(0,0,0,0.4)' : 'none',
              }}
            />
            <span style={{ fontSize: 10, color: 'var(--text-primary)', fontWeight: 500 }}>
              {preset.label}
            </span>
          </button>
        ))}
      </div>

      <div className="sidebar-label">Page Overlay Rules</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <button className="btn-secondary" style={{ fontSize: 11 }} onClick={() => addDecorativeBorderBox('#c5a467', 1.5)}>
          + Champagne Foil Hairline Rule
        </button>
        <button className="btn-secondary" style={{ fontSize: 11 }} onClick={() => addDecorativeBorderBox('#f8f5f0', 1.5)}>
          + Ivory Gallery Rule
        </button>
      </div>
    </div>
  );
}
