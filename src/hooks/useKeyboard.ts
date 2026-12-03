import { useEffect, useRef } from 'react';
import { useEditorStore } from '../store/editorStore';
import { useHistoryStore } from '../store/historyStore';
import { useProjectStore } from '../store/projectStore';
import { generateId } from '../utils/helpers';
import type { CanvasElement, EditorState } from '../types/album';

export function useKeyboard() {
  const {
    editorState,
    clearSelection,
    setSelectedIds,
    currentPageData,
    setCurrentPage,
    setZoom,
    setActiveTool,
  } = useEditorStore();
  const { undo, redo } = useHistoryStore();
  const { saveProject } = useProjectStore();

  const { selectedIds, zoom, activeTool } = editorState;
  const spaceHeldRef = useRef(false);
  const previousToolRef = useRef<EditorState['activeTool']>('select');
  const clipboardRef = useRef<CanvasElement[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInputFocused =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable;

      if (e.code === 'Space' && !isInputFocused && !spaceHeldRef.current) {
        e.preventDefault();
        spaceHeldRef.current = true;
        previousToolRef.current = activeTool;
        setActiveTool('pan');
        return;
      }

      if (isInputFocused) return;

      const ctrl = e.ctrlKey || e.metaKey;
      const shift = e.shiftKey;

      if (ctrl && e.key === 'z' && !shift) {
        e.preventDefault();
        const page = undo();
        if (page) setCurrentPage(page);
        return;
      }

      if ((ctrl && e.key === 'y') || (ctrl && shift && e.key === 'z')) {
        e.preventDefault();
        const page = redo();
        if (page) setCurrentPage(page);
        return;
      }

      if (ctrl && e.key === 's') {
        e.preventDefault();
        saveProject();
        return;
      }

      if (ctrl && e.key === 'c') {
        e.preventDefault();
        if (selectedIds.length > 0 && currentPageData) {
          const selectedElements = currentPageData.elements.filter((el) =>
            selectedIds.includes(el.id)
          );
          clipboardRef.current = selectedElements.map((el) => ({ ...el }));
        }
        return;
      }

      if (ctrl && e.key === 'v') {
        e.preventDefault();
        if (clipboardRef.current.length > 0 && currentPageData) {
          const offset = 20;
          const pasted = clipboardRef.current
            .filter((el) => el.type !== 'background')
            .map((el) => ({
              ...el,
              id: generateId(),
              transform: {
                ...el.transform,
                x: el.transform.x + offset,
                y: el.transform.y + offset,
              },
            }));
          const newElements = [...currentPageData.elements, ...pasted];
          setCurrentPage({ ...currentPageData, elements: newElements });
          setSelectedIds(pasted.map((el) => el.id));
        }
        return;
      }

      if (ctrl && e.key === 'd') {
        e.preventDefault();
        if (selectedIds.length > 0 && currentPageData) {
          const offset = 20;
          const selectedElements = currentPageData.elements.filter(
            (el) => selectedIds.includes(el.id) && el.type !== 'background'
          );
          const duplicated = selectedElements.map((el) => {
            if (el.type === 'background') return el;
            return {
              ...el,
              id: generateId(),
              transform: {
                ...el.transform,
                x: el.transform.x + offset,
                y: el.transform.y + offset,
              },
            };
          });
          const newElements = [...currentPageData.elements, ...duplicated];
          setCurrentPage({ ...currentPageData, elements: newElements });
          setSelectedIds(duplicated.map((el) => el.id));
        }
        return;
      }

      if (ctrl && e.key === 'a') {
        e.preventDefault();
        if (currentPageData) {
          setSelectedIds(
            currentPageData.elements
              .filter((el) => el.type !== 'background')
              .map((el) => el.id)
          );
        }
        return;
      }

      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedIds.length > 0) {
        e.preventDefault();
        if (currentPageData) {
          const newElements = currentPageData.elements.filter(
            (el) => !selectedIds.includes(el.id) || el.locked
          );
          setCurrentPage({ ...currentPageData, elements: newElements });
          clearSelection();
        }
        return;
      }

      if (e.key === 'Escape') {
        clearSelection();
        return;
      }

      if (ctrl && (e.key === '+' || e.key === '=')) {
        e.preventDefault();
        setZoom(Math.min(zoom * 1.2, 5));
        return;
      }

      if (ctrl && e.key === '-') {
        e.preventDefault();
        setZoom(Math.max(zoom / 1.2, 0.1));
        return;
      }

      if (ctrl && e.key === '0') {
        e.preventDefault();
        setZoom(1);
        return;
      }

      const nudgeAmount = shift ? 10 : 1;
      if (
        ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key) &&
        selectedIds.length > 0 &&
        currentPageData
      ) {
        e.preventDefault();
        const dx =
          e.key === 'ArrowLeft' ? -nudgeAmount : e.key === 'ArrowRight' ? nudgeAmount : 0;
        const dy =
          e.key === 'ArrowUp' ? -nudgeAmount : e.key === 'ArrowDown' ? nudgeAmount : 0;

        const newElements = currentPageData.elements.map((el) => {
          if (!selectedIds.includes(el.id) || el.type === 'background') return el;
          return {
            ...el,
            transform: {
              ...el.transform,
              x: el.transform.x + dx,
              y: el.transform.y + dy,
            },
          };
        });
        setCurrentPage({ ...currentPageData, elements: newElements });
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space' && spaceHeldRef.current) {
        spaceHeldRef.current = false;
        setActiveTool(previousToolRef.current);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [
    selectedIds,
    currentPageData,
    zoom,
    activeTool,
    clearSelection,
    setSelectedIds,
    setCurrentPage,
    setZoom,
    setActiveTool,
    undo,
    redo,
    saveProject,
  ]);

  return {};
}
