import React, { useMemo, useState } from 'react';
import {
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Image,
  Type,
  Square,
  Layers,
  Trash2,
  ChevronUp,
  ChevronDown,
  Circle,
} from 'lucide-react';
import { useEditorStore } from '../../../../store/editorStore';
import type { CanvasElement } from '../../../../types/album';

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getElementIcon(element: CanvasElement) {
  switch (element.type) {
    case 'image':
      return <Image size={13} />;
    case 'text':
      return <Type size={13} />;
    case 'shape': {
      const shape = (element as Extract<CanvasElement, { type: 'shape' }>).shapeType;
      if (shape === 'ellipse') return <Circle size={13} />;
      return <Square size={13} />;
    }
    case 'background':
      return <Square size={13} />;
    default:
      return <Layers size={13} />;
  }
}

function getElementLabel(element: CanvasElement): string {
  if (element.name) return element.name;
  switch (element.type) {
    case 'image':
      return 'Image';
    case 'text': {
      const te = element as Extract<CanvasElement, { type: 'text' }>;
      const preview = te.text?.slice(0, 20) ?? '';
      return preview ? `"${preview}${te.text.length > 20 ? '…' : ''}"` : 'Text';
    }
    case 'shape': {
      const se = element as Extract<CanvasElement, { type: 'shape' }>;
      return se.shapeType.charAt(0).toUpperCase() + se.shapeType.slice(1);
    }
    case 'background':
      return 'Background';
    default:
      return 'Element';
  }
}

// ─── Layer Item ───────────────────────────────────────────────────────────────

interface LayerItemProps {
  element: CanvasElement;
  isSelected: boolean;
  isFirst: boolean;
  isLast: boolean;
  onSelect: () => void;
  onToggleVisibility: () => void;
  onToggleLock: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

const LayerItem: React.FC<LayerItemProps> = ({
  element,
  isSelected,
  isFirst,
  isLast,
  onSelect,
  onToggleVisibility,
  onToggleLock,
  onMoveUp,
  onMoveDown,
}) => {
  const [hovered, setHovered] = useState(false);
  const isBackground = element.type === 'background';
  const locked = (element as { locked?: boolean }).locked ?? false;
  const visible = (element as { visible?: boolean }).visible ?? true;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onSelect}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 0,
        height: 36,
        padding: '0 8px 0 4px',
        borderRadius: 6,
        background: isSelected
          ? 'rgba(212,175,55,0.12)'
          : hovered
          ? 'rgba(255,255,255,0.04)'
          : 'transparent',
        border: `1px solid ${isSelected ? 'rgba(212,175,55,0.3)' : 'transparent'}`,
        cursor: 'pointer',
        transition: 'background 0.12s, border-color 0.12s',
        userSelect: 'none',
        marginBottom: 2,
      }}
    >
      {/* Visibility toggle */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleVisibility();
        }}
        title={visible ? 'Hide layer' : 'Show layer'}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 24,
          height: 24,
          borderRadius: 4,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: visible ? 'var(--text-secondary)' : 'var(--text-muted)',
          opacity: hovered || !visible ? 1 : 0.4,
          flexShrink: 0,
          transition: 'opacity 0.12s, color 0.12s',
        }}
      >
        {visible ? <Eye size={13} /> : <EyeOff size={13} />}
      </button>

      {/* Lock toggle */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleLock();
        }}
        title={locked ? 'Unlock layer' : 'Lock layer'}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 24,
          height: 24,
          borderRadius: 4,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: locked ? 'var(--gold)' : 'var(--text-muted)',
          opacity: hovered || locked ? 1 : 0.4,
          flexShrink: 0,
          transition: 'opacity 0.12s, color 0.12s',
        }}
      >
        {locked ? <Lock size={12} /> : <Unlock size={12} />}
      </button>

      {/* Type icon */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 20,
          flexShrink: 0,
          color: isSelected ? 'var(--gold)' : isBackground ? 'var(--text-muted)' : 'var(--text-secondary)',
        }}
      >
        {getElementIcon(element)}
      </div>

      {/* Label */}
      <span
        style={{
          flex: 1,
          fontSize: 12,
          fontWeight: isSelected ? 500 : 400,
          color: isSelected ? 'var(--text-primary)' : visible ? 'var(--text-secondary)' : 'var(--text-muted)',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          marginLeft: 4,
          textDecoration: !visible ? 'line-through' : 'none',
          fontStyle: isBackground ? 'italic' : 'normal',
        }}
      >
        {getElementLabel(element)}
      </span>

      {/* Reorder arrows */}
      {!isBackground && (hovered || isSelected) && (
        <div style={{ display: 'flex', gap: 1, flexShrink: 0 }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMoveUp();
            }}
            disabled={isFirst}
            title="Move up (bring forward)"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 20,
              height: 20,
              borderRadius: 3,
              background: 'none',
              border: 'none',
              cursor: isFirst ? 'default' : 'pointer',
              color: isFirst ? 'var(--text-muted)' : 'var(--text-secondary)',
              opacity: isFirst ? 0.3 : 1,
            }}
          >
            <ChevronUp size={12} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMoveDown();
            }}
            disabled={isLast}
            title="Move down (send backward)"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 20,
              height: 20,
              borderRadius: 3,
              background: 'none',
              border: 'none',
              cursor: isLast ? 'default' : 'pointer',
              color: isLast ? 'var(--text-muted)' : 'var(--text-secondary)',
              opacity: isLast ? 0.3 : 1,
            }}
          >
            <ChevronDown size={12} />
          </button>
        </div>
      )}
    </div>
  );
};

// ─── Layers Panel ─────────────────────────────────────────────────────────────

export const LayersPanel: React.FC = () => {
  const {
    currentPageData,
    editorState,
    setSelectedIds,
    removeSelectedElements,
    toggleVisibility,
    lockElement,
    unlockElement,
    bringForward,
    sendBackward,
    groupElements,
  } = useEditorStore();

  const selectedIds = editorState.selectedIds;

  // Sort: highest zIndex first (topmost layer at top of list), background always last
  const sortedElements = useMemo(() => {
    const elements = currentPageData?.elements ?? [];
    return [...elements].sort((a, b) => {
      if (a.type === 'background') return 1;
      if (b.type === 'background') return -1;
      return b.zIndex - a.zIndex;
    });
  }, [currentPageData?.elements]);

  // Elements that can be moved (non-background)
  const movableElements = useMemo(
    () => sortedElements.filter((e) => e.type !== 'background'),
    [sortedElements]
  );

  const handleToggleLock = (element: CanvasElement) => {
    const locked = (element as { locked?: boolean }).locked ?? false;
    if (locked) {
      unlockElement(element.id);
    } else {
      lockElement(element.id);
    }
  };

  const handleDelete = () => {
    if (selectedIds.length > 0) {
      removeSelectedElements();
    }
  };

  const handleGroup = () => {
    if (selectedIds.length >= 2) {
      groupElements(selectedIds);
    }
  };

  const hasNonBgSelected = selectedIds.some(
    (id) => currentPageData?.elements?.find((e) => e.id === id)?.type !== 'background'
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Header */}
      <div
        style={{
          padding: '10px 12px 8px',
          borderBottom: '1px solid var(--border-subtle)',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Layers size={14} style={{ color: 'var(--text-muted)' }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Layers
            </span>
          </div>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
            {sortedElements.length} element{sortedElements.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Action buttons */}
        {selectedIds.length > 0 && (
          <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
            {selectedIds.length >= 2 && (
              <button
                onClick={handleGroup}
                title="Group selected layers"
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 5,
                  padding: '5px 8px',
                  borderRadius: 5,
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-secondary)',
                  fontSize: 11,
                  cursor: 'pointer',
                  fontWeight: 500,
                }}
              >
                <Layers size={12} />
                Group ({selectedIds.length})
              </button>
            )}
            {hasNonBgSelected && (
              <button
                onClick={handleDelete}
                title="Delete selected"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 5,
                  padding: '5px 10px',
                  borderRadius: 5,
                  background: 'rgba(239,68,68,0.1)',
                  border: '1px solid rgba(239,68,68,0.3)',
                  color: '#ef4444',
                  fontSize: 11,
                  cursor: 'pointer',
                  fontWeight: 500,
                }}
              >
                <Trash2 size={12} />
                Delete
              </button>
            )}
          </div>
        )}
      </div>

      {/* Layer list */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 8px 8px' }}>
        {sortedElements.length === 0 ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              height: 160,
              color: 'var(--text-muted)',
              fontSize: 12,
            }}
          >
            <Layers size={28} style={{ opacity: 0.3 }} />
            <span>No elements on this page</span>
            <span style={{ fontSize: 11, opacity: 0.7 }}>
              Drag a photo or add elements to get started
            </span>
          </div>
        ) : (
          <>
            {sortedElements.map((element) => {
              const isBackground = element.type === 'background';
              // Find position among movable elements only
              const movableIndex = movableElements.findIndex((e) => e.id === element.id);
              const isFirst = isBackground ? true : movableIndex === 0;
              const isLast = isBackground ? true : movableIndex === movableElements.length - 1;

              return (
                <React.Fragment key={element.id}>
                  {/* Separator above background */}
                  {isBackground && sortedElements.length > 1 && (
                    <div
                      style={{
                        height: 1,
                        background: 'var(--border-subtle)',
                        margin: '4px 0',
                      }}
                    />
                  )}
                  <LayerItem
                    element={element}
                    isSelected={selectedIds.includes(element.id)}
                    isFirst={isFirst}
                    isLast={isLast}
                    onSelect={() => {
                      setSelectedIds([element.id]);
                    }}
                    onToggleVisibility={() => toggleVisibility(element.id)}
                    onToggleLock={() => handleToggleLock(element)}
                    onMoveUp={() => bringForward(element.id)}
                    onMoveDown={() => sendBackward(element.id)}
                  />
                </React.Fragment>
              );
            })}
          </>
        )}
      </div>

      {/* Footer info */}
      {selectedIds.length > 0 && (
        <div
          style={{
            padding: '6px 12px',
            borderTop: '1px solid var(--border-subtle)',
            fontSize: 11,
            color: 'var(--text-muted)',
            flexShrink: 0,
          }}
        >
          {selectedIds.length === 1 ? (
            <>
              Selected:{' '}
              <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
                {getElementLabel(
                  sortedElements.find((e) => e.id === selectedIds[0]) ?? sortedElements[0]
                )}
              </span>
            </>
          ) : (
            <>
              <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
                {selectedIds.length}
              </span>{' '}
              elements selected
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default LayersPanel;
