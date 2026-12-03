import { useEditorStore } from '../../../../store/editorStore';
import { generateId } from '../../../../utils/helpers';
import type { BackgroundElement } from '../../../../types/album';

const SOLID_COLORS = [
  '#000000', '#1a1a1a', '#2d2d2d', '#0d0a1a', '#1a0a0a', '#0a1a0a',
  '#0a0a1a', '#1a1008', '#ffffff', '#faf8f5', '#f5f0eb', '#fff8f0',
  '#f0ece8', '#ede8e3', '#e8e3dd', '#ddd8d2',
  '#8B0000', '#c9a84c', '#1a3a5c', '#0d2d1a',
  '#4a0d4a', '#2d1b4e', '#3d1515', '#1a0d2d',
];

const GRADIENTS = [
  { label: 'Dark Gold', stops: [{ offset: 0, color: '#0d0905' }, { offset: 1, color: '#3d2d10' }] },
  { label: 'Luxury Black', stops: [{ offset: 0, color: '#000000' }, { offset: 1, color: '#1a1a1a' }] },
  { label: 'Royal Purple', stops: [{ offset: 0, color: '#0d0520' }, { offset: 1, color: '#3d1b6e' }] },
  { label: 'Deep Red', stops: [{ offset: 0, color: '#1a0505' }, { offset: 1, color: '#5c1414' }] },
  { label: 'Forest', stops: [{ offset: 0, color: '#0a1a0a' }, { offset: 1, color: '#1a3d1a' }] },
  { label: 'Ocean', stops: [{ offset: 0, color: '#050d1a' }, { offset: 1, color: '#0a2a4a' }] },
  { label: 'Warm White', stops: [{ offset: 0, color: '#faf5ef' }, { offset: 1, color: '#fff8f2' }] },
  { label: 'Ivory', stops: [{ offset: 0, color: '#fffff0' }, { offset: 1, color: '#f5f0e8' }] },
  { label: 'Blush', stops: [{ offset: 0, color: '#fff0f0' }, { offset: 1, color: '#ffe4e8' }] },
  { label: 'Sage', stops: [{ offset: 0, color: '#f0f4f0' }, { offset: 1, color: '#e4ede4' }] },
  { label: 'Gold Dust', stops: [{ offset: 0, color: '#1a1008' }, { offset: 0.5, color: '#3d2a0a' }, { offset: 1, color: '#1a1008' }] },
  { label: 'Maroon Silk', stops: [{ offset: 0, color: '#2d0a0a' }, { offset: 1, color: '#8B0000' }] },
];

export default function BackgroundsPanel() {
  const editorStore = useEditorStore();

  const applyBackground = (fill: string, gradient?: BackgroundElement['gradient']) => {
    const { currentPageData } = editorStore;
    if (!currentPageData) return;

    // Remove existing background
    const withoutBg = currentPageData.elements.filter((el) => el.type !== 'background');
    
    const bg: BackgroundElement = {
      id: generateId(),
      type: 'background',
      fill: fill,
      gradient,
      opacity: 1,
      locked: true,
      visible: true,
      name: 'Background',
      zIndex: 0,
    };
    
    editorStore.setCurrentPage({
      ...currentPageData,
      elements: [bg, ...withoutBg],
    });
  };

  const removeBackground = () => {
    const { currentPageData } = editorStore;
    if (!currentPageData) return;
    editorStore.setCurrentPage({
      ...currentPageData,
      elements: currentPageData.elements.filter((el) => el.type !== 'background'),
    });
  };

  return (
    <div style={{ padding: 10, overflowY: 'auto', height: '100%' }}>
      {/* Solid colors */}
      <div className="sidebar-label">Solid Colors</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 4, marginBottom: 16 }}>
        {SOLID_COLORS.map((color) => (
          <div
            key={color}
            onClick={() => applyBackground(color)}
            title={color}
            style={{
              width: '100%',
              aspectRatio: '1',
              borderRadius: 4,
              background: color,
              cursor: 'pointer',
              border: '1px solid var(--border-subtle)',
              transition: 'transform 0.1s',
            }}
            onMouseEnter={(e) => ((e.target as HTMLDivElement).style.transform = 'scale(1.1)')}
            onMouseLeave={(e) => ((e.target as HTMLDivElement).style.transform = 'scale(1)')}
          />
        ))}
      </div>

      {/* Custom color */}
      <div className="sidebar-label">Custom Color</div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <input
          type="color"
          defaultValue="#ffffff"
          onChange={(e) => applyBackground(e.target.value)}
          style={{
            width: 40,
            height: 32,
            border: '1px solid var(--border-default)',
            borderRadius: 4,
            cursor: 'pointer',
            padding: 2,
            background: 'transparent',
          }}
        />
        <span style={{ fontSize: 11, color: 'var(--text-muted)', alignSelf: 'center' }}>
          Click to pick any color
        </span>
      </div>

      {/* Gradients */}
      <div className="sidebar-label">Gradients</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 16 }}>
        {GRADIENTS.map((grad) => (
          <div
            key={grad.label}
            onClick={() => applyBackground(grad.stops[0].color, { type: 'linear', stops: grad.stops })}
            title={grad.label}
            style={{
              height: 44,
              borderRadius: 6,
              background: `linear-gradient(135deg, ${grad.stops.map((s) => s.color).join(', ')})`,
              cursor: 'pointer',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'flex-end',
              padding: '4px 6px',
              transition: 'transform 0.1s',
            }}
            onMouseEnter={(e) => ((e.target as HTMLDivElement).style.transform = 'scale(1.03)')}
            onMouseLeave={(e) => ((e.target as HTMLDivElement).style.transform = 'scale(1)')}
          >
            <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.8)', fontWeight: 500 }}>
              {grad.label}
            </span>
          </div>
        ))}
      </div>

      {/* Remove background */}
      <button
        className="btn-secondary"
        onClick={removeBackground}
        style={{ width: '100%', fontSize: 12 }}
      >
        Remove Background
      </button>
    </div>
  );
}
