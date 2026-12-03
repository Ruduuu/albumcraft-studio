import { useEditorStore } from '../../../../store/editorStore';
import type { ShapeElement } from '../../../../types/album';
import { Square, Circle, Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';

type ShapeConfig = {
  label: string;
  shapeType: ShapeElement['shapeType'];
  fill: string;
  icon: ReactNode;
};

const SHAPES: ShapeConfig[] = [
  { label: 'Rectangle', shapeType: 'rect', fill: '#c5a467', icon: <Square size={20} strokeWidth={1.5} /> },
  { label: 'Ellipse', shapeType: 'ellipse', fill: '#c5a467', icon: <Circle size={20} strokeWidth={1.5} /> },
  { label: 'Foil Star', shapeType: 'star', fill: '#c5a467', icon: <Sparkles size={20} strokeWidth={1.5} /> },
];

const SHAPE_COLORS = [
  '#c5a467', '#e5c784', '#ffffff', '#f5f2ed', '#1c1a18',
  '#3b151e', '#1d3930', '#151c24', '#8a9685', '#b8898d',
];

export default function ShapesPanel() {
  const editorStore = useEditorStore();

  const addShape = (shapeType: ShapeElement['shapeType'], fill: string) => {
    editorStore.addShapeElement(shapeType, 100, 100);
    const sel = editorStore.editorState.selectedIds;
    if (sel.length > 0) {
      editorStore.updateElement(sel[0], { fill } as Partial<ShapeElement>);
    }
  };

  return (
    <div style={{ padding: 10, overflowY: 'auto', height: '100%' }}>
      <div className="sidebar-label">Architectural Shapes</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginBottom: 16 }}>
        {SHAPES.map((shape) => (
          <button
            key={shape.shapeType}
            className="btn-ghost"
            onClick={() => addShape(shape.shapeType, shape.fill)}
            style={{
              height: 60,
              flexDirection: 'column',
              gap: 6,
              fontSize: 11,
              border: '1px solid var(--border-default)',
              borderRadius: 6,
              justifyContent: 'center',
              color: 'var(--text-secondary)',
            }}
          >
            <span style={{ color: 'var(--accent-primary)' }}>{shape.icon}</span>
            <span style={{ fontSize: 10 }}>{shape.label}</span>
          </button>
        ))}
      </div>

      <div className="sidebar-label">Foil &amp; Matte Swatches</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 4, marginBottom: 16 }}>
        {SHAPE_COLORS.map((color) => (
          <div
            key={color}
            style={{
              height: 28,
              borderRadius: 4,
              background: color,
              cursor: 'pointer',
              border: '1px solid var(--border-subtle)',
            }}
            title={color}
            onClick={() => {
              const sel = editorStore.editorState.selectedIds;
              if (sel.length > 0) {
                editorStore.updateElement(sel[0], { fill: color } as Partial<ShapeElement>);
              }
            }}
          />
        ))}
      </div>

      <div
        style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 6,
          padding: 12,
          fontSize: 11,
          color: 'var(--text-muted)',
          lineHeight: 1.55,
        }}
      >
        Click a shape to place it on the spread, then refine stroke weight, fill opacity, and corner radius in Properties.
      </div>
    </div>
  );
}
