import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type {
  AlbumProject,
  AlbumPage,
  AlbumDimensions,
  AlbumCategory,
} from '../types/album';
import { generateId } from '../utils/helpers';
import {
  persistProject,
  removeProjectStorage,
  clearRecoverySnapshot,
  saveRecoverySnapshot,
} from '../utils/storage';

interface ProjectState {
  currentProject: AlbumProject | null;
  recentProjects: AlbumProject[];
  isSaving: boolean;
  lastSavedAt: string | null;
  hasUnsavedChanges: boolean;
}

interface ProjectActions {
  createProject: (
    name: string,
    category: AlbumCategory,
    dimensions: AlbumDimensions,
    pageCount: number
  ) => AlbumProject;
  loadProject: (project: AlbumProject) => void;
  updateProject: (updates: Partial<AlbumProject>) => void;
  saveProject: () => void;
  closeProject: () => void;
  addPage: (afterIndex?: number) => void;
  removePage: (pageId: string) => void;
  movePage: (fromIndex: number, toIndex: number) => void;
  updatePage: (pageId: string, updates: Partial<AlbumPage>) => void;
  duplicatePage: (pageId: string) => void;
  loadRecentProjects: () => void;
  deleteProject: (projectId: string) => void;
  setProjectThumbnail: (thumbnail: string) => void;
  markSaved: () => void;
  markChanged: () => void;
}

const DEFAULT_DIMENSIONS: AlbumDimensions = {
  widthInches: 12,
  heightInches: 8,
  dpi: 300,
  bleedMm: 3,
  safeMm: 5,
  orientation: 'landscape',
};

function createDefaultPage(pageNumber: number, isSpread = false): AlbumPage {
  return {
    id: generateId(),
    pageNumber,
    elements: [],
    isSpread,
    thumbnail: undefined,
  };
}

function getStorageKey(projectId: string) {
  return `albumcraft_project_${projectId}`;
}

function getRecentKey() {
  return 'albumcraft_recent_projects';
}

export const useProjectStore = create<ProjectState & ProjectActions>()(
  subscribeWithSelector((set, get) => ({
    currentProject: null,
    recentProjects: [],
    isSaving: false,
    lastSavedAt: null,
    hasUnsavedChanges: false,

    createProject: (name, category, dimensions = DEFAULT_DIMENSIONS, pageCount = 20) => {
      const id = generateId();
      const pages: AlbumPage[] = Array.from({ length: pageCount }, (_, i) =>
        createDefaultPage(i + 1)
      );

      const project: AlbumProject = {
        id,
        name,
        category,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        dimensions,
        pages,
        photoPaths: [],
        tags: [],
        pageCount,
        isSpreadMode: false,
      };

      set({ currentProject: project, hasUnsavedChanges: true });
      return project;
    },

    loadProject: (project) => {
      set({ currentProject: project, hasUnsavedChanges: false, lastSavedAt: project.updatedAt });
      // Add to recent
      const { recentProjects } = get();
      const filtered = recentProjects.filter((p) => p.id !== project.id);
      const updated = [project, ...filtered].slice(0, 20);
      set({ recentProjects: updated });
      localStorage.setItem(getRecentKey(), JSON.stringify(updated.map((p) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        updatedAt: p.updatedAt,
        thumbnail: p.thumbnail,
        pageCount: p.pageCount,
      }))));
    },

    updateProject: (updates) => {
      const { currentProject } = get();
      if (!currentProject) return;
      set({
        currentProject: { ...currentProject, ...updates, updatedAt: new Date().toISOString() },
        hasUnsavedChanges: true,
      });
    },

    saveProject: () => {
      const { currentProject } = get();
      if (!currentProject) return;
      set({ isSaving: true });
      try {
        const updated = { ...currentProject, updatedAt: new Date().toISOString() };
        void persistProject(updated);
        void clearRecoverySnapshot(updated.id);

        const recentRaw = localStorage.getItem(getRecentKey());
        const recent: AlbumProject[] = recentRaw ? JSON.parse(recentRaw) : [];
        const filtered = recent.filter((p: AlbumProject) => p.id !== updated.id);
        const summary = {
          id: updated.id,
          name: updated.name,
          category: updated.category,
          clientName: updated.clientName,
          createdAt: updated.createdAt,
          updatedAt: updated.updatedAt,
          dimensions: updated.dimensions,
          thumbnail: updated.thumbnail,
          pageCount: updated.pages.length,
          pages: updated.pages.map((p) => ({ id: p.id, pageNumber: p.pageNumber, elements: [], isSpread: p.isSpread })),
          photoPaths: [],
          tags: updated.tags,
          isSpreadMode: updated.isSpreadMode,
        };
        const updatedRecent = [summary, ...filtered].slice(0, 20);
        localStorage.setItem(getRecentKey(), JSON.stringify(updatedRecent));
        set({
          currentProject: updated,
          isSaving: false,
          lastSavedAt: updated.updatedAt,
          hasUnsavedChanges: false,
          recentProjects: updatedRecent,
        });
      } catch (e) {
        console.error('Save failed:', e);
        set({ isSaving: false });
      }
    },

    closeProject: () => {
      set({ currentProject: null, hasUnsavedChanges: false });
    },

    addPage: (afterIndex) => {
      const { currentProject } = get();
      if (!currentProject) return;
      const pages = [...currentProject.pages];
      const insertAt = afterIndex !== undefined ? afterIndex + 1 : pages.length;
      const newPage = createDefaultPage(insertAt + 1);
      pages.splice(insertAt, 0, newPage);
      // Re-number
      const renumbered = pages.map((p, i) => ({ ...p, pageNumber: i + 1 }));
      set({
        currentProject: { ...currentProject, pages: renumbered, pageCount: renumbered.length, hasUnsavedChanges: true } as AlbumProject,
        hasUnsavedChanges: true,
      });
    },

    removePage: (pageId) => {
      const { currentProject } = get();
      if (!currentProject || currentProject.pages.length <= 1) return;
      const pages = currentProject.pages.filter((p) => p.id !== pageId);
      const renumbered = pages.map((p, i) => ({ ...p, pageNumber: i + 1 }));
      set({
        currentProject: { ...currentProject, pages: renumbered, pageCount: renumbered.length },
        hasUnsavedChanges: true,
      });
    },

    movePage: (fromIndex, toIndex) => {
      const { currentProject } = get();
      if (!currentProject) return;
      const pages = [...currentProject.pages];
      const [moved] = pages.splice(fromIndex, 1);
      pages.splice(toIndex, 0, moved);
      const renumbered = pages.map((p, i) => ({ ...p, pageNumber: i + 1 }));
      set({
        currentProject: { ...currentProject, pages: renumbered },
        hasUnsavedChanges: true,
      });
    },

    updatePage: (pageId, updates) => {
      const { currentProject } = get();
      if (!currentProject) return;
      const pages = currentProject.pages.map((p) =>
        p.id === pageId ? { ...p, ...updates } : p
      );
      set({ currentProject: { ...currentProject, pages }, hasUnsavedChanges: true });
    },

    duplicatePage: (pageId) => {
      const { currentProject } = get();
      if (!currentProject) return;
      const idx = currentProject.pages.findIndex((p) => p.id === pageId);
      if (idx === -1) return;
      const original = currentProject.pages[idx];
      const copy: AlbumPage = {
        ...original,
        id: generateId(),
        elements: original.elements.map((el) => ({ ...el, id: generateId() })),
        thumbnail: undefined,
      };
      const pages = [...currentProject.pages];
      pages.splice(idx + 1, 0, copy);
      const renumbered = pages.map((p, i) => ({ ...p, pageNumber: i + 1 }));
      set({
        currentProject: { ...currentProject, pages: renumbered, pageCount: renumbered.length },
        hasUnsavedChanges: true,
      });
    },

    loadRecentProjects: () => {
      try {
        const raw = localStorage.getItem(getRecentKey());
        if (raw) {
          set({ recentProjects: JSON.parse(raw) });
        }
      } catch (e) {
        console.error('Failed to load recent projects:', e);
      }
    },

    deleteProject: (projectId) => {
      void removeProjectStorage(projectId);
      const { recentProjects, currentProject } = get();
      const updated = recentProjects.filter((p) => p.id !== projectId);
      localStorage.setItem(getRecentKey(), JSON.stringify(updated));
      set({ recentProjects: updated });
      if (currentProject?.id === projectId) {
        set({ currentProject: null });
      }
    },

    setProjectThumbnail: (thumbnail) => {
      const { currentProject } = get();
      if (!currentProject) return;
      set({ currentProject: { ...currentProject, thumbnail } });
    },

    markSaved: () => set({ hasUnsavedChanges: false, lastSavedAt: new Date().toISOString() }),
    markChanged: () => {
      const { currentProject } = get();
      if (currentProject) void saveRecoverySnapshot(currentProject);
      set({ hasUnsavedChanges: true });
    },
  }))
);

// Load project by ID from localStorage
export function loadProjectById(projectId: string): AlbumProject | null {
  try {
    const raw = localStorage.getItem(getStorageKey(projectId));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
