import { useEditorStore } from '../../../../store/editorStore';
import type { ShapeElement } from '../../../../types/album';

type ShapeConfig = {
  label: string;
  shapeType: ShapeElement['shapeType'];
  fill: string;
  emoji: string;
};

const SHAPES: ShapeConfig[] = [
  { label: 'Rectangle', shapeType: 'rect', fill: '#c9a84c', emoji: '▭' },
  { label: 'Ellipse', shapeType: 'ellipse', fill: '#c9a84c', emoji: '⬭' },
  { label: 'Star', shapeType: 'star', fill: '#c9a84c', emoji: '★' },
];

const SHAPE_COLORS = [
  '#c9a84c', '#ffffff', '#000000', '#8B0000', '#1a3a5c',
  '#4a0d4a', '#2d7d32', '#e91e63', '#ff9800', '#00bcd4',
];

export default function ShapesPanel() {
  const editorStore = useEditorStore();

  const addShape = (shapeType: ShapeElement['shapeType'], fill: string) => {
    editorStore.addShapeElement(shapeType, 100, 100);
    // Update fill color immediately
    const sel = editorStore.editorState.selectedIds;
    if (sel.length > 0) {
      editorStore.updateElement(sel[0], { fill } as Partial<ShapeElement>);
    }
  };

  return (
    <div style={{ padding: 10, overflowY: 'auto', height: '100%' }}>
      <div className="sidebar-label">Basic Shapes</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginBottom: 16 }}>
        {SHAPES.map((shape) => (
          <button
            key={shape.shapeType}
            className="btn-ghost"
            onClick={() => addShape(shape.shapeType, shape.fill)}
            style={{
              height: 60,
              flexDirection: 'column',
              gap: 4,
              fontSize: 11,
              border: '1px solid var(--border-default)',
              borderRadius: 6,
              justifyContent: 'center',
            }}
          >
            <span style={{ fontSize: 24 }}>{shape.emoji}</span>
            <span style={{ fontSize: 10 }}>{shape.label}</span>
          </button>
        ))}
      </div>

      <div className="sidebar-label">Quick Colors</div>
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
          borderRadius: 8,
          padding: 12,
          fontSize: 11,
          color: 'var(--text-muted)',
          lineHeight: 1.6,
        }}
      >
        💡 Click a shape to add it to the canvas. Use the Properties panel on the right to change color, size, and more.
      </div>
    </div>
  );
}
