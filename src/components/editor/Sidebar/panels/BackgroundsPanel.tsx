import { useEditorStore } from '../../../../store/editorStore';
import { generateId } from '../../../../utils/helpers';
import type { BackgroundElement } from '../../../../types/album';

const SOLID_COLORS = [
  '#f8f3eb', '#efe5d6', '#fbf3f2', '#eef3ed', '#f1f6fa', '#e9dfd3',
  '#171311', '#29221d', '#151c24', '#10211c', '#380e16', '#251423',
  '#ffffff', '#f5f3ef', '#dcd3c6', '#cbbba6', '#b8898d', '#9caf99',
  '#c5a467', '#c67d63', '#5c1428', '#1d3930', '#420d22', '#0b252b',
];

const GRADIENTS = [
  { label: 'Warm Linen', stops: [{ offset: 0, color: '#f8f3eb' }, { offset: 1, color: '#eae0d0' }] },
  { label: 'Espresso Noir', stops: [{ offset: 0, color: '#171311' }, { offset: 1, color: '#2b231d' }] },
  { label: 'Dusty Rose', stops: [{ offset: 0, color: '#fbf3f2' }, { offset: 1, color: '#f0dddd' }] },
  { label: 'Velvet Maroon', stops: [{ offset: 0, color: '#380e16' }, { offset: 1, color: '#5c1724' }] },
  { label: 'Forest Sage', stops: [{ offset: 0, color: '#10211c' }, { offset: 1, color: '#1d3930' }] },
  { label: 'Olive & Cream', stops: [{ offset: 0, color: '#eff3ed' }, { offset: 1, color: '#dce5d8' }] },
  { label: 'Terracotta Sand', stops: [{ offset: 0, color: '#f7ede5' }, { offset: 1, color: '#ead5c7' }] },
  { label: 'Dusk Slate', stops: [{ offset: 0, color: '#151c24' }, { offset: 1, color: '#263442' }] },
  { label: 'Sky Pastel', stops: [{ offset: 0, color: '#f1f6fa' }, { offset: 1, color: '#dfebf4' }] },
  { label: 'Plum Silk', stops: [{ offset: 0, color: '#251423' }, { offset: 1, color: '#42223d' }] },
  { label: 'Turmeric Gold', stops: [{ offset: 0, color: '#fbf4e4' }, { offset: 1, color: '#f3e1bc' }] },
  { label: 'Midnight Vogue', stops: [{ offset: 0, color: '#111114' }, { offset: 1, color: '#222128' }] },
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
