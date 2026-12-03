import { create } from 'zustand';
import type {
  CanvasElement,
  AlbumPage,
  EditorState,
  Guide,
  SidebarPanel,
  ImageElement,
  TextElement,
  ShapeElement,
} from '../types/album';
import { generateId } from '../utils/helpers';

const DEFAULT_FILTERS = {
  brightness: 0,
  contrast: 0,
  saturation: 0,
  hue: 0,
  blur: 0,
  opacity: 1,
};

const DEFAULT_SHADOW = {
  enabled: false,
  color: '#000000',
  blur: 10,
  offsetX: 4,
  offsetY: 4,
  opacity: 0.5,
};

const DEFAULT_BORDER = {
  enabled: false,
  color: '#ffffff',
  width: 2,
  style: 'solid' as const,
};

interface EditorStore {
  // State
  editorState: EditorState;
  currentPageData: AlbumPage | null;
  activePanel: SidebarPanel;
  clipboard: CanvasElement | null;
  contextMenu: { x: number; y: number; elementId: string | null } | null;

  // Actions
  setCurrentPage: (page: AlbumPage) => void;
  setCurrentPageIndex: (index: number) => void;
  setActivePanel: (panel: SidebarPanel) => void;
  setSelectedIds: (ids: string[]) => void;
  addToSelection: (id: string) => void;
  clearSelection: () => void;
  setZoom: (zoom: number) => void;
  setStageOffset: (offset: { x: number; y: number }) => void;
  setActiveTool: (tool: EditorState['activeTool']) => void;
  toggleGrid: () => void;
  toggleGuides: () => void;
  toggleBleed: () => void;
  toggleSafe: () => void;
  addGuide: (guide: Guide) => void;
  removeGuide: (id: string) => void;

  // Element operations
  addElement: (element: CanvasElement) => void;
  updateElement: (id: string, updates: Partial<CanvasElement>) => void;
  removeElement: (id: string) => void;
  removeSelectedElements: () => void;
  duplicateElement: (id: string) => void;
  bringForward: (id: string) => void;
  sendBackward: (id: string) => void;
  bringToFront: (id: string) => void;
  sendToBack: (id: string) => void;
  lockElement: (id: string) => void;
  unlockElement: (id: string) => void;
  toggleVisibility: (id: string) => void;
  copyElement: (id: string) => void;
  pasteElement: () => void;
  flipHorizontal: (id: string) => void;
  flipVertical: (id: string) => void;
  groupElements: (ids: string[]) => void;

  // Context menu
  showContextMenu: (x: number, y: number, elementId: string | null) => void;
  hideContextMenu: () => void;

  // Add specific element types
  addImageElement: (src: string, x?: number, y?: number, width?: number, height?: number) => string;
  addTextElement: (text?: string, x?: number, y?: number) => string;
  addShapeElement: (shapeType: ShapeElement['shapeType'], x?: number, y?: number) => string;

  // Get selected elements
  getSelectedElements: () => CanvasElement[];
  getElementById: (id: string) => CanvasElement | undefined;
}

export const useEditorStore = create<EditorStore>((set, get) => ({
  editorState: {
    currentPage: 0,
    selectedIds: [],
    zoom: 1,
    stageOffset: { x: 0, y: 0 },
    guides: [],
    showGrid: false,
    showGuides: true,
    showBleed: true,
    showSafe: true,
    isReadOnly: false,
    activeTool: 'select',
  },
  currentPageData: null,
  activePanel: 'templates',
  clipboard: null,
  contextMenu: null,

  setCurrentPage: (page) => set({ currentPageData: page }),

  setCurrentPageIndex: (index) =>
    set((s) => ({ editorState: { ...s.editorState, currentPage: index } })),

  setActivePanel: (panel) => set({ activePanel: panel }),

  setSelectedIds: (ids) =>
    set((s) => ({ editorState: { ...s.editorState, selectedIds: ids } })),

  addToSelection: (id) =>
    set((s) => ({
      editorState: {
        ...s.editorState,
        selectedIds: s.editorState.selectedIds.includes(id)
          ? s.editorState.selectedIds.filter((i) => i !== id)
          : [...s.editorState.selectedIds, id],
      },
    })),

  clearSelection: () =>
    set((s) => ({ editorState: { ...s.editorState, selectedIds: [] } })),

  setZoom: (zoom) =>
    set((s) => ({ editorState: { ...s.editorState, zoom: Math.min(Math.max(zoom, 0.1), 5) } })),

  setStageOffset: (offset) =>
    set((s) => ({ editorState: { ...s.editorState, stageOffset: offset } })),

  setActiveTool: (tool) =>
    set((s) => ({ editorState: { ...s.editorState, activeTool: tool } })),

  toggleGrid: () =>
    set((s) => ({
      editorState: { ...s.editorState, showGrid: !s.editorState.showGrid },
    })),

  toggleGuides: () =>
    set((s) => ({
      editorState: { ...s.editorState, showGuides: !s.editorState.showGuides },
    })),

  toggleBleed: () =>
    set((s) => ({
      editorState: { ...s.editorState, showBleed: !s.editorState.showBleed },
    })),

  toggleSafe: () =>
    set((s) => ({
      editorState: { ...s.editorState, showSafe: !s.editorState.showSafe },
    })),

  addGuide: (guide) =>
    set((s) => ({
      editorState: { ...s.editorState, guides: [...s.editorState.guides, guide] },
    })),

  removeGuide: (id) =>
    set((s) => ({
      editorState: {
        ...s.editorState,
        guides: s.editorState.guides.filter((g) => g.id !== id),
      },
    })),

  addElement: (element) => {
    const { currentPageData } = get();
    if (!currentPageData) return;
    const maxZ = currentPageData.elements.reduce((m, e) => Math.max(m, e.zIndex), 0);
    const withZ = { ...element, zIndex: maxZ + 1 };
    set({
      currentPageData: {
        ...currentPageData,
        elements: [...currentPageData.elements, withZ],
      },
    });
  },

  updateElement: (id, updates) => {
    const { currentPageData } = get();
    if (!currentPageData) return;
    set({
      currentPageData: {
        ...currentPageData,
        elements: currentPageData.elements.map((el) =>
          el.id === id ? { ...el, ...updates } as CanvasElement : el
        ),
      },
    });
  },

  removeElement: (id) => {
    const { currentPageData, editorState } = get();
    if (!currentPageData) return;
    set({
      currentPageData: {
        ...currentPageData,
        elements: currentPageData.elements.filter((el) => el.id !== id),
      },
      editorState: {
        ...editorState,
        selectedIds: editorState.selectedIds.filter((sid) => sid !== id),
      },
    });
  },

  removeSelectedElements: () => {
    const { currentPageData, editorState } = get();
    if (!currentPageData) return;
    const idsToRemove = new Set(editorState.selectedIds);
    set({
      currentPageData: {
        ...currentPageData,
        elements: currentPageData.elements.filter(
          (el) => !idsToRemove.has(el.id) && !el.locked
        ),
      },
      editorState: { ...editorState, selectedIds: [] },
    });
  },

  duplicateElement: (id) => {
    const { currentPageData } = get();
    if (!currentPageData) return;
    const el = currentPageData.elements.find((e) => e.id === id);
    if (!el || el.type === 'background') return;
    const copy: CanvasElement = {
      ...el,
      id: generateId(),
      name: el.name + ' copy',
      transform: { ...el.transform, x: el.transform.x + 20, y: el.transform.y + 20 },
      zIndex: el.zIndex + 1,
    } as CanvasElement;
    set({
      currentPageData: {
        ...currentPageData,
        elements: [...currentPageData.elements, copy],
      },
      editorState: { ...get().editorState, selectedIds: [copy.id] },
    });
  },

  bringForward: (id) => {
    const { currentPageData } = get();
    if (!currentPageData) return;
    const sorted = [...currentPageData.elements].sort((a, b) => a.zIndex - b.zIndex);
    const idx = sorted.findIndex((e) => e.id === id);
    if (idx < sorted.length - 1) {
      const current = sorted[idx].zIndex;
      sorted[idx] = { ...sorted[idx], zIndex: sorted[idx + 1].zIndex };
      sorted[idx + 1] = { ...sorted[idx + 1], zIndex: current };
    }
    set({ currentPageData: { ...currentPageData, elements: sorted } });
  },

  sendBackward: (id) => {
    const { currentPageData } = get();
    if (!currentPageData) return;
    const sorted = [...currentPageData.elements].sort((a, b) => a.zIndex - b.zIndex);
    const idx = sorted.findIndex((e) => e.id === id);
    if (idx > 0) {
      const current = sorted[idx].zIndex;
      sorted[idx] = { ...sorted[idx], zIndex: sorted[idx - 1].zIndex };
      sorted[idx - 1] = { ...sorted[idx - 1], zIndex: current };
    }
    set({ currentPageData: { ...currentPageData, elements: sorted } });
  },

  bringToFront: (id) => {
    const { currentPageData } = get();
    if (!currentPageData) return;
    const maxZ = Math.max(...currentPageData.elements.map((e) => e.zIndex)) + 1;
    set({
      currentPageData: {
        ...currentPageData,
        elements: currentPageData.elements.map((el) =>
          el.id === id ? { ...el, zIndex: maxZ } : el
        ),
      },
    });
  },

  sendToBack: (id) => {
    const { currentPageData } = get();
    if (!currentPageData) return;
    const minZ = Math.min(...currentPageData.elements.map((e) => e.zIndex)) - 1;
    set({
      currentPageData: {
        ...currentPageData,
        elements: currentPageData.elements.map((el) =>
          el.id === id ? { ...el, zIndex: minZ } : el
        ),
      },
    });
  },

  lockElement: (id) => {
    get().updateElement(id, { locked: true } as Partial<CanvasElement>);
  },

  unlockElement: (id) => {
    get().updateElement(id, { locked: false } as Partial<CanvasElement>);
  },

  toggleVisibility: (id) => {
    const { currentPageData } = get();
    if (!currentPageData) return;
    const el = currentPageData.elements.find((e) => e.id === id);
    if (el) get().updateElement(id, { visible: !el.visible } as Partial<CanvasElement>);
  },

  copyElement: (id) => {
    const { currentPageData } = get();
    if (!currentPageData) return;
    const el = currentPageData.elements.find((e) => e.id === id);
    if (el) set({ clipboard: el });
  },

  pasteElement: () => {
    const { clipboard } = get();
    if (!clipboard || clipboard.type === 'background') return;
    const copy: CanvasElement = {
      ...clipboard,
      id: generateId(),
      name: clipboard.name + ' copy',
      transform: {
        ...clipboard.transform,
        x: clipboard.transform.x + 20,
        y: clipboard.transform.y + 20,
      },
    } as CanvasElement;
    get().addElement(copy);
    get().setSelectedIds([copy.id]);
  },

  flipHorizontal: (id) => {
    const { currentPageData } = get();
    if (!currentPageData) return;
    const el = currentPageData.elements.find((e) => e.id === id);
    if (el && el.type === 'image') {
      get().updateElement(id, { flipX: !(el as ImageElement).flipX } as Partial<ImageElement>);
    }
  },

  flipVertical: (id) => {
    const { currentPageData } = get();
    if (!currentPageData) return;
    const el = currentPageData.elements.find((e) => e.id === id);
    if (el && el.type === 'image') {
      get().updateElement(id, { flipY: !(el as ImageElement).flipY } as Partial<ImageElement>);
    }
  },

  groupElements: (_ids) => {
    // Group functionality - simplified for now
    console.log('Group elements not yet implemented');
  },

  showContextMenu: (x, y, elementId) => set({ contextMenu: { x, y, elementId } }),
  hideContextMenu: () => set({ contextMenu: null }),

  addImageElement: (src, x = 100, y = 100, width = 300, height = 200) => {
    const id = generateId();
    const el: ImageElement = {
      id,
      type: 'image',
      name: 'Photo',
      transform: { x, y, width, height, rotation: 0, scaleX: 1, scaleY: 1 },
      src,
      cropX: 0,
      cropY: 0,
      cropWidth: 1,
      cropHeight: 1,
      filters: { ...DEFAULT_FILTERS },
      shadow: { ...DEFAULT_SHADOW },
      border: { ...DEFAULT_BORDER },
      cornerRadius: 0,
      locked: false,
      visible: true,
      zIndex: 0,
      flipX: false,
      flipY: false,
    };
    get().addElement(el);
    get().setSelectedIds([id]);
    return id;
  },

  addTextElement: (text = 'Double-click to edit', x = 100, y = 100) => {
    const id = generateId();
    const el: TextElement = {
      id,
      type: 'text',
      name: 'Text',
      transform: { x, y, width: 300, height: 60, rotation: 0, scaleX: 1, scaleY: 1 },
      text,
      fontFamily: 'Georgia',
      fontSize: 32,
      fontStyle: 'normal',
      textDecoration: '',
      align: 'left',
      fill: '#ffffff',
      stroke: '',
      strokeWidth: 0,
      letterSpacing: 0,
      lineHeight: 1.3,
      shadow: { ...DEFAULT_SHADOW },
      opacity: 1,
      locked: false,
      visible: true,
      zIndex: 0,
      padding: 4,
      wrap: 'word',
    };
    get().addElement(el);
    get().setSelectedIds([id]);
    return id;
  },

  addShapeElement: (shapeType, x = 100, y = 100) => {
    const id = generateId();
    const el: ShapeElement = {
      id,
      type: 'shape',
      shapeType,
      name: shapeType.charAt(0).toUpperCase() + shapeType.slice(1),
      transform: { x, y, width: 150, height: 150, rotation: 0, scaleX: 1, scaleY: 1 },
      fill: '#c9a84c',
      stroke: '',
      strokeWidth: 0,
      opacity: 1,
      shadow: { ...DEFAULT_SHADOW },
      cornerRadius: 0,
      locked: false,
      visible: true,
      zIndex: 0,
      numPoints: 5,
      innerRadius: 40,
      outerRadius: 70,
    };
    get().addElement(el);
    get().setSelectedIds([id]);
    return id;
  },

  getSelectedElements: () => {
    const { currentPageData, editorState } = get();
    if (!currentPageData) return [];
    const ids = new Set(editorState.selectedIds);
    return currentPageData.elements.filter((el) => ids.has(el.id));
  },

  getElementById: (id) => {
    const { currentPageData } = get();
    return currentPageData?.elements.find((el) => el.id === id);
  },
}));
