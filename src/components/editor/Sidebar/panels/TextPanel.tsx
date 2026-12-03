import { useEditorStore } from '../../../../store/editorStore';
import { useHistoryStore } from '../../../../store/historyStore';
import { Type } from 'lucide-react';

const TEXT_PRESETS = [
  {
    label: '2026 Editorial Serif',
    text: 'FOREVER BEGINS',
    fontFamily: 'Italiana',
    fontSize: 54,
    fontStyle: 'normal' as const,
    letterSpacing: 4,
    fill: '#f6efe4',
  },
  {
    label: 'Fine-Art Couple Script',
    text: 'Aarav & Meera',
    fontFamily: 'Great Vibes',
    fontSize: 58,
    fontStyle: 'normal' as const,
    letterSpacing: 1,
    fill: '#c5a467',
  },
  {
    label: 'Luxury Monograph',
    text: 'The Wedding Story',
    fontFamily: 'Cormorant Garamond',
    fontSize: 44,
    fontStyle: 'italic' as const,
    letterSpacing: 1,
    fill: '#ffffff',
  },
  {
    label: 'Vogue Masthead',
    text: 'COLLECTION 2026',
    fontFamily: 'Cinzel',
    fontSize: 36,
    fontStyle: 'bold' as const,
    letterSpacing: 6,
    fill: '#c5a467',
  },
  {
    label: 'Minimalist Date Stamp',
    text: '14  •  NOVEMBER  •  2026',
    fontFamily: 'Montserrat',
    fontSize: 16,
    fontStyle: 'normal' as const,
    letterSpacing: 4,
    fill: '#d6ccc2',
  },
  {
    label: 'Editorial Caption',
    text: 'Golden hour memories in Udaipur',
    fontFamily: 'Lora',
    fontSize: 18,
    fontStyle: 'italic' as const,
    letterSpacing: 0,
    fill: '#e3dcd3',
  },
  {
    label: 'Modern Sans Title',
    text: 'CHAPTER ONE',
    fontFamily: 'Plus Jakarta Sans',
    fontSize: 28,
    fontStyle: 'bold' as const,
    letterSpacing: 3,
    fill: '#ffffff',
  },
  {
    label: 'Classic Serif Headline',
    text: 'Timeless Moments',
    fontFamily: 'Playfair Display',
    fontSize: 42,
    fontStyle: 'normal' as const,
    letterSpacing: 0,
    fill: '#f3e5c8',
  },
];

export default function TextPanel() {
  const editorStore = useEditorStore();
  const historyStore = useHistoryStore();

  const addText = (preset?: (typeof TEXT_PRESETS)[0]) => {
    const id = editorStore.addTextElement(
      preset?.text || 'Double-click to edit',
      100,
      100
    );
    if (preset && id) {
      editorStore.updateElement(id, {
        fontFamily: preset.fontFamily,
        fontSize: preset.fontSize,
        fontStyle: preset.fontStyle,
        letterSpacing: preset.letterSpacing,
        fill: preset.fill,
      } as never);
    }
    if (editorStore.currentPageData) {
      historyStore.pushHistory(editorStore.currentPageData, `Add text: ${preset?.label || 'Text Box'}`);
    }
  };

  return (
    <div style={{ padding: 10, overflowY: 'auto', height: '100%' }}>
      <button
        className="btn-primary"
        onClick={() => addText()}
        style={{ width: '100%', marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
      >
        <Type size={14} /> Add Text Box
      </button>

      <div className="sidebar-label">2026 Editorial Typography</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {TEXT_PRESETS.map((preset) => (
          <button
            key={preset.label}
            onClick={() => addText(preset)}
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: 6,
              border: '1px solid var(--border-default)',
              background: 'var(--bg-secondary)',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'border-color 0.15s, background 0.15s',
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent-primary)';
              (e.currentTarget as HTMLElement).style.background = 'var(--accent-muted)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-default)';
              (e.currentTarget as HTMLElement).style.background = 'var(--bg-secondary)';
            }}
          >
            <span
              style={{
                fontFamily: preset.fontFamily,
                fontSize: Math.min(preset.fontSize / 2.6, 20),
                color: preset.fill,
                fontStyle: preset.fontStyle === 'italic' ? 'italic' : 'normal',
                fontWeight: preset.fontStyle === 'bold' ? 700 : 400,
                letterSpacing: `${Math.min(preset.letterSpacing, 3)}px`,
                lineHeight: 1.3,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {preset.text}
            </span>
            <span style={{ fontSize: 9, color: 'var(--text-muted)', fontFamily: 'Plus Jakarta Sans, system-ui' }}>
              {preset.label} · {preset.fontFamily}
            </span>
          </button>
        ))}
      </div>

      <div
        style={{
          marginTop: 12,
          background: 'var(--bg-secondary)',
          borderRadius: 8,
          padding: 10,
          fontSize: 11,
          color: 'var(--text-muted)',
        }}
      >
        All 8 Fontsource editorial fonts are bundled offline for crisp 300 DPI PDF/image export.
      </div>
    </div>
  );
}
