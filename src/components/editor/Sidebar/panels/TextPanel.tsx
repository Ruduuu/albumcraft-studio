import { useEditorStore } from '../../../../store/editorStore';
import { Type } from 'lucide-react';

const TEXT_PRESETS = [
  {
    label: 'Heading',
    text: 'Wedding Album',
    fontFamily: 'Playfair Display',
    fontSize: 60,
    fontStyle: 'normal' as const,
    fill: '#c9a84c',
  },
  {
    label: 'Couple Names',
    text: 'John & Jane',
    fontFamily: 'Cormorant Garamond',
    fontSize: 48,
    fontStyle: 'italic' as const,
    fill: '#ffffff',
  },
  {
    label: 'Date',
    text: 'November 29, 2026',
    fontFamily: 'Georgia',
    fontSize: 20,
    fontStyle: 'normal' as const,
    fill: '#a08050',
  },
  {
    label: 'Caption',
    text: 'A beautiful moment captured forever',
    fontFamily: 'Georgia',
    fontSize: 16,
    fontStyle: 'italic' as const,
    fill: '#d0d0d0',
  },
  {
    label: 'Quote',
    text: '"Love is a journey, not a destination"',
    fontFamily: 'Cormorant Garamond',
    fontSize: 22,
    fontStyle: 'italic' as const,
    fill: '#c9a84c',
  },
  {
    label: 'Venue',
    text: 'Grand Palace, Mumbai',
    fontFamily: 'Raleway',
    fontSize: 18,
    fontStyle: 'normal' as const,
    fill: '#a0a0a0',
  },
  {
    label: 'Subheading',
    text: 'Forever & Always',
    fontFamily: 'Raleway',
    fontSize: 28,
    fontStyle: 'normal' as const,
    fill: '#ffffff',
  },
  {
    label: 'Body Text',
    text: 'The beginning of a beautiful journey together...',
    fontFamily: 'Georgia',
    fontSize: 14,
    fontStyle: 'normal' as const,
    fill: '#c0c0c0',
  },
];

export default function TextPanel() {
  const editorStore = useEditorStore();

  const addText = (preset?: typeof TEXT_PRESETS[0]) => {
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
        fill: preset.fill,
      } as any);
    }
  };

  return (
    <div style={{ padding: 10, overflowY: 'auto', height: '100%' }}>
      {/* Add basic text */}
      <button
        className="btn-primary"
        onClick={() => addText()}
        style={{ width: '100%', marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
      >
        <Type size={14} /> Add Text Box
      </button>

      <div className="sidebar-label">Text Style Presets</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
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
              gap: 2,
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
                fontSize: Math.min(preset.fontSize / 3, 18),
                color: preset.fill !== '#ffffff' && preset.fill !== '#d0d0d0' && preset.fill !== '#c0c0c0' && preset.fill !== '#a0a0a0'
                  ? preset.fill
                  : 'var(--text-primary)',
                fontStyle: preset.fontStyle === 'italic' ? 'italic' : 'normal',
                lineHeight: 1.3,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {preset.text}
            </span>
            <span style={{ fontSize: 9, color: 'var(--text-muted)', fontFamily: 'system-ui' }}>
              {preset.label} · {preset.fontFamily} · {preset.fontSize}px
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
        💡 Double-click any text on canvas to edit it in-place. Use the Properties panel to change font, size and color.
      </div>
    </div>
  );
}
