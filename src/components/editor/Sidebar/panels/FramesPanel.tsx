import { useEditorStore } from '../../../../store/editorStore';
import { useHistoryStore } from '../../../../store/historyStore';
import type { ImageElement, ShapeElement } from '../../../../types/album';
import { Frame } from 'lucide-react';

interface FramePreset {
  id: string;
  label: string;
  cornerRadius: number;
  borderEnabled: boolean;
  borderColor: string;
  borderWidth: number;
  shadowEnabled: boolean;
  previewStyle: React.CSSProperties;
}

const FRAME_PRESETS: FramePreset[] = [
  {
    id: 'clean',
    label: 'Clean Edge',
    cornerRadius: 0,
    borderEnabled: false,
    borderColor: '#ffffff',
    borderWidth: 0,
    shadowEnabled: false,
    previewStyle: { borderRadius: 0, border: '1px solid #444' },
  },
  {
    id: 'soft-round',
    label: 'Soft Rounded',
    cornerRadius: 16,
    borderEnabled: false,
    borderColor: '#ffffff',
    borderWidth: 0,
    shadowEnabled: true,
    previewStyle: { borderRadius: 8, border: '1px solid #555', boxShadow: '0 4px 10px rgba(0,0,0,0.4)' },
  },
  {
    id: 'classic-white',
    label: 'White Matte',
    cornerRadius: 2,
    borderEnabled: true,
    borderColor: '#ffffff',
    borderWidth: 10,
    shadowEnabled: true,
    previewStyle: { borderRadius: 2, border: '4px solid #ffffff', boxShadow: '0 4px 10px rgba(0,0,0,0.4)' },
  },
  {
    id: 'royal-gold',
    label: 'Royal Gold',
    cornerRadius: 4,
    borderEnabled: true,
    borderColor: '#c9a84c',
    borderWidth: 8,
    shadowEnabled: true,
    previewStyle: { borderRadius: 2, border: '3px solid #c9a84c', boxShadow: '0 4px 10px rgba(201,168,76,0.25)' },
  },
  {
    id: 'crimson-trad',
    label: 'Crimson Silk',
    cornerRadius: 4,
    borderEnabled: true,
    borderColor: '#8B0000',
    borderWidth: 10,
    shadowEnabled: true,
    previewStyle: { borderRadius: 2, border: '4px solid #8B0000' },
  },
  {
    id: 'pill-capsule',
    label: 'Arch / Capsule',
    cornerRadius: 80,
    borderEnabled: true,
    borderColor: '#c9a84c',
    borderWidth: 4,
    shadowEnabled: false,
    previewStyle: { borderRadius: 24, border: '2px solid #c9a84c' },
  },
  {
    id: 'noir-thin',
    label: 'Noir Hairline',
    cornerRadius: 0,
    borderEnabled: true,
    borderColor: '#111111',
    borderWidth: 4,
    shadowEnabled: true,
    previewStyle: { border: '2px solid #111', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' },
  },
  {
    id: 'ivory-gallery',
    label: 'Ivory Gallery',
    cornerRadius: 0,
    borderEnabled: true,
    borderColor: '#f5f0eb',
    borderWidth: 14,
    shadowEnabled: true,
    previewStyle: { border: '5px solid #f5f0eb', boxShadow: '0 4px 12px rgba(0,0,0,0.4)' },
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
        },
      } as Partial<ImageElement>);
      if (currentPageData) historyStore.pushHistory(currentPageData, `Apply frame: ${preset.label}`);
      return;
    }

    // No image selected: insert a styled placeholder frame
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><defs><linearGradient id="pbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e8dfd3"/><stop offset="100%" stop-color="#c9bba8"/></linearGradient></defs><rect fill="url(#pbg)" width="400" height="300"/><text x="200" y="150" fill="#5b4e42" font-family="Georgia, serif" font-style="italic" font-size="18" text-anchor="middle" dominant-baseline="middle">Drop Photo Here</text></svg>`;
    const id = editorStore.addImageElement(
      `data:image/svg+xml,${encodeURIComponent(svg)}`,
      120,
      120,
      360,
      270
    );
    editorStore.updateElement(id, {
      name: `${preset.label} Frame`,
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
        blur: 14,
        offsetX: 4,
        offsetY: 6,
        opacity: 0.45,
      },
    } as Partial<ImageElement>);
    if (currentPageData) historyStore.pushHistory(currentPageData, `Add frame: ${preset.label}`);
  };

  const addDecorativeBorderBox = (color: string, doubleBorder = false) => {
    const id = editorStore.addShapeElement('rect', 40, 40);
    editorStore.updateElement(id, {
      name: doubleBorder ? 'Double Border Frame' : 'Border Frame',
      fill: 'transparent',
      stroke: color,
      strokeWidth: doubleBorder ? 6 : 3,
      transform: { x: 40, y: 40, width: 600, height: 420, rotation: 0, scaleX: 1, scaleY: 1 },
    } as Partial<ShapeElement>);
    if (currentPageData) historyStore.pushHistory(currentPageData, 'Add decorative border');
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
            ? `Click a frame to style "${selectedImage.name}"`
            : 'Click to insert a framed photo slot'}
        </span>
      </div>

      <div className="sidebar-label">Photo Frame Presets</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 16 }}>
        {FRAME_PRESETS.map((preset) => (
          <button
            key={preset.id}
            onClick={() => applyFrame(preset)}
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-default)',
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
                width: 68,
                height: 46,
                background: 'linear-gradient(135deg, #333, #222)',
                ...preset.previewStyle,
              }}
            />
            <span style={{ fontSize: 10, color: 'var(--text-primary)', fontWeight: 500 }}>
              {preset.label}
            </span>
          </button>
        ))}
      </div>

      <div className="sidebar-label">Page Overlay Borders</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <button className="btn-secondary" style={{ fontSize: 11 }} onClick={() => addDecorativeBorderBox('#c9a84c', false)}>
          + Gold Thin Page Border
        </button>
        <button className="btn-secondary" style={{ fontSize: 11 }} onClick={() => addDecorativeBorderBox('#ffffff', false)}>
          + White Gallery Border
        </button>
        <button className="btn-secondary" style={{ fontSize: 11 }} onClick={() => addDecorativeBorderBox('#c9a84c', true)}>
          + Heavy Gold Frame Overlay
        </button>
      </div>
    </div>
  );
}
