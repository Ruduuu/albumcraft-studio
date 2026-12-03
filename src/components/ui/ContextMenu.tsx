import { useCallback } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { useHistoryStore } from '../../store/historyStore';
import {
  Trash2,
  Copy,
  Clipboard,
  ArrowUpToLine,
  ArrowDownToLine,
  ChevronUp,
  ChevronDown,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  FlipHorizontal,
  FlipVertical,
} from 'lucide-react';

interface ContextMenuProps {
  x: number;
  y: number;
  elementId: string | null;
}

export default function ContextMenu({ x, y, elementId }: ContextMenuProps) {
  const editorStore = useEditorStore();
  const { currentPageData } = editorStore;
  const historyStore = useHistoryStore();

  const element = elementId ? editorStore.getElementById(elementId) : null;

  const action = useCallback(
    (fn: () => void) => () => {
      fn();
      editorStore.hideContextMenu();
      if (currentPageData) historyStore.pushHistory(currentPageData, 'Action');
    },
    [editorStore, historyStore, currentPageData]
  );

  const items = elementId
    ? [
        {
          label: 'Copy',
          icon: <Copy size={14} />,
          onClick: action(() => editorStore.copyElement(elementId)),
        },
        {
          label: 'Duplicate',
          icon: <Copy size={14} />,
          onClick: action(() => editorStore.duplicateElement(elementId)),
        },
        { separator: true },
        {
          label: 'Bring Forward',
          icon: <ChevronUp size={14} />,
          onClick: action(() => editorStore.bringForward(elementId)),
        },
        {
          label: 'Send Backward',
          icon: <ChevronDown size={14} />,
          onClick: action(() => editorStore.sendBackward(elementId)),
        },
        {
          label: 'Bring to Front',
          icon: <ArrowUpToLine size={14} />,
          onClick: action(() => editorStore.bringToFront(elementId)),
        },
        {
          label: 'Send to Back',
          icon: <ArrowDownToLine size={14} />,
          onClick: action(() => editorStore.sendToBack(elementId)),
        },
        { separator: true },
        element?.type === 'image' && {
          label: 'Flip Horizontal',
          icon: <FlipHorizontal size={14} />,
          onClick: action(() => editorStore.flipHorizontal(elementId)),
        },
        element?.type === 'image' && {
          label: 'Flip Vertical',
          icon: <FlipVertical size={14} />,
          onClick: action(() => editorStore.flipVertical(elementId)),
        },
        { separator: true },
        element?.locked
          ? {
              label: 'Unlock',
              icon: <Unlock size={14} />,
              onClick: action(() => editorStore.unlockElement(elementId)),
            }
          : {
              label: 'Lock',
              icon: <Lock size={14} />,
              onClick: action(() => editorStore.lockElement(elementId)),
            },
        element?.visible
          ? {
              label: 'Hide',
              icon: <EyeOff size={14} />,
              onClick: action(() => editorStore.toggleVisibility(elementId)),
            }
          : {
              label: 'Show',
              icon: <Eye size={14} />,
              onClick: action(() => editorStore.toggleVisibility(elementId)),
            },
        { separator: true },
        {
          label: 'Delete',
          icon: <Trash2 size={14} />,
          onClick: action(() => editorStore.removeElement(elementId)),
          danger: true,
        },
      ].filter(Boolean)
    : [
        {
          label: 'Paste',
          icon: <Clipboard size={14} />,
          onClick: action(() => editorStore.pasteElement()),
          disabled: !editorStore.clipboard,
        },
      ];

  return (
    <div
      className="context-menu animate-fade-in"
      style={{ left: x, top: y }}
      onClick={(e) => e.stopPropagation()}
    >
      {items.map((item, i) => {
        if (!item) return null;
        if ('separator' in item) {
          return <div key={`sep-${i}`} className="context-menu-separator" />;
        }
        return (
          <button
            key={item.label}
            className={`context-menu-item ${(item as { danger?: boolean }).danger ? 'danger' : ''}`}
            onClick={item.onClick}
            disabled={(item as { disabled?: boolean }).disabled}
            style={{ width: '100%', textAlign: 'left', opacity: (item as { disabled?: boolean }).disabled ? 0.4 : 1 }}
          >
            {item.icon}
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
