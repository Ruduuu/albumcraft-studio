import {
  ArrowUp,
  AlignCenterHorizontal,
  Copy,
  FlipHorizontal,
  ImagePlus,
  Lock,
  Trash2,
  Unlock,
  AlignLeft,
  AlignCenter,
  AlignRight,
} from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';
import { useProjectStore } from '../../store/projectStore';
import { useHistoryStore } from '../../store/historyStore';
import type { ImageElement, PhotoMaskShape, ShapeElement, TextElement } from '../../types/album';

const QUICK_MASKS: Array<{ id: PhotoMaskShape; label: string }> = [
  { id: 'rect', label: 'Rect' },
  { id: 'arch', label: 'Arch' },
  { id: 'circle', label: 'Circle' },
  { id: 'pill', label: 'Pill' },
  { id: 'polaroid', label: 'Mat' },
];

export default function FloatingElementBar() {
  const editorStore = useEditorStore();
  const projectStore = useProjectStore();
  const historyStore = useHistoryStore();

  const selected = editorStore.getSelectedElements();
  if (selected.length !== 1 || !editorStore.currentPageData) return null;

  const el = selected[0];
  if (el.type === 'background') return null;

  const project = projectStore.currentProject;
  const pageWidthPx = project
    ? Math.round(project.dimensions.widthInches * project.dimensions.dpi)
    : 3600;

  const centerHorizontal = () => {
    const newX = Math.round((pageWidthPx - el.transform.width) / 2);
    editorStore.updateElement(el.id, {
      transform: { ...el.transform, x: newX },
    });
    if (editorStore.currentPageData) {
      historyStore.pushHistory(editorStore.currentPageData, 'Center element horizontally');
    }
  };

  const toggleLock = () => {
    if (el.locked) {
      editorStore.unlockElement(el.id);
    } else {
      editorStore.lockElement(el.id);
    }
  };

  return (
    <div
      style={{
        position: 'absolute',
        top: 12,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 120,
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        padding: '5px 8px',
        background: 'rgba(20, 20, 23, 0.92)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: 10,
        boxShadow: '0 8px 28px rgba(0, 0, 0, 0.45)',
        maxWidth: 'calc(100% - 32px)',
        overflowX: 'auto',
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {el.type === 'image' && (() => {
        const img = el as ImageElement;
        const currentMask: PhotoMaskShape = img.maskShape || 'rect';
        return (
          <>
            <button
              className="btn-ghost"
              onClick={() => editorStore.setActivePanel('photos')}
              title="Swap or Replace Photo"
              style={{
                padding: '4px 8px',
                fontSize: 11,
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                color: 'var(--accent-primary)',
                background: 'var(--accent-muted)',
              }}
            >
              <ImagePlus size={13} /> Replace
            </button>
            <div style={{ width: 1, height: 18, background: 'var(--border-subtle)', margin: '0 2px' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {QUICK_MASKS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => {
                    editorStore.updateElement(el.id, { maskShape: m.id });
                    if (editorStore.currentPageData) {
                      historyStore.pushHistory(editorStore.currentPageData, `Set mask ${m.label}`);
                    }
                  }}
                  style={{
                    padding: '3px 7px',
                    fontSize: 10,
                    fontWeight: 600,
                    borderRadius: 5,
                    border: 'none',
                    cursor: 'pointer',
                    background: currentMask === m.id ? 'rgba(201, 168, 76, 0.22)' : 'transparent',
                    color: currentMask === m.id ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <div style={{ width: 1, height: 18, background: 'var(--border-subtle)', margin: '0 2px' }} />
            <button
              className="btn-ghost"
              onClick={() => editorStore.flipHorizontal(el.id)}
              title="Flip Horizontal"
              style={{ padding: 5 }}
            >
              <FlipHorizontal size={13} />
            </button>
          </>
        );
      })()}

      {el.type === 'text' && (() => {
        const txt = el as TextElement;
        return (
          <>
            <span
              style={{
                fontSize: 11,
                color: 'var(--text-secondary)',
                padding: '0 6px',
                fontFamily: txt.fontFamily,
                maxWidth: 110,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {txt.fontFamily}
            </span>
            <div style={{ width: 1, height: 18, background: 'var(--border-subtle)', margin: '0 2px' }} />
            {(['left', 'center', 'right'] as const).map((a) => (
              <button
                key={a}
                className="btn-ghost"
                onClick={() => {
                  editorStore.updateElement(el.id, { align: a });
                  if (editorStore.currentPageData) {
                    historyStore.pushHistory(editorStore.currentPageData, `Align ${a}`);
                  }
                }}
                title={`Align ${a}`}
                style={{
                  padding: 5,
                  color: txt.align === a ? 'var(--accent-primary)' : 'var(--text-secondary)',
                }}
              >
                {a === 'left' ? <AlignLeft size={13} /> : a === 'center' ? <AlignCenter size={13} /> : <AlignRight size={13} />}
              </button>
            ))}
            <div style={{ width: 1, height: 18, background: 'var(--border-subtle)', margin: '0 2px' }} />
          </>
        );
      })()}

      {el.type === 'shape' && (() => {
        const shp = el as ShapeElement;
        return (
          <>
            <label
              title="Shape Fill Color"
              style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '0 4px', cursor: 'pointer', fontSize: 11, color: 'var(--text-secondary)' }}
            >
              <input
                type="color"
                value={shp.fill && shp.fill !== 'transparent' ? shp.fill : '#c9a84c'}
                onChange={(e) => editorStore.updateElement(el.id, { fill: e.target.value })}
                style={{ width: 18, height: 18, border: 'none', background: 'none', cursor: 'pointer' }}
              />
              Fill
            </label>
            <div style={{ width: 1, height: 18, background: 'var(--border-subtle)', margin: '0 2px' }} />
          </>
        );
      })()}

      <button
        className="btn-ghost"
        onClick={centerHorizontal}
        title="Center on Spread"
        style={{ padding: 5 }}
      >
        <AlignCenterHorizontal size={13} />
      </button>
      <button
        className="btn-ghost"
        onClick={() => editorStore.bringForward(el.id)}
        title="Bring Forward"
        style={{ padding: 5 }}
      >
        <ArrowUp size={13} />
      </button>
      <button
        className="btn-ghost"
        onClick={toggleLock}
        title={el.locked ? 'Unlock' : 'Lock'}
        style={{ padding: 5, color: el.locked ? 'var(--warning)' : 'var(--text-secondary)' }}
      >
        {el.locked ? <Lock size={13} /> : <Unlock size={13} />}
      </button>
      <button
        className="btn-ghost"
        onClick={() => editorStore.duplicateElement(el.id)}
        title="Duplicate (Ctrl+D)"
        style={{ padding: 5 }}
      >
        <Copy size={13} />
      </button>
      <button
        className="btn-ghost"
        onClick={() => editorStore.removeElement(el.id)}
        title="Delete (Del)"
        style={{ padding: 5, color: '#ef7b7b' }}
      >
        <Trash2 size={13} />
      </button>
    </div>
  );
}
