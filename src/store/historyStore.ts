import { create } from 'zustand';
import type { AlbumPage } from '../types/album';
import { generateId } from '../utils/helpers';

interface HistoryEntry {
  id: string;
  timestamp: number;
  description: string;
  pageSnapshot: AlbumPage;
}

interface HistoryStore {
  history: HistoryEntry[];
  currentIndex: number;
  maxHistory: number;
  
  pushHistory: (page: AlbumPage, description: string) => void;
  undo: () => AlbumPage | null;
  redo: () => AlbumPage | null;
  canUndo: () => boolean;
  canRedo: () => boolean;
  clearHistory: () => void;
  getUndoDescription: () => string | null;
  getRedoDescription: () => string | null;
}

export const useHistoryStore = create<HistoryStore>((set, get) => ({
  history: [],
  currentIndex: -1,
  maxHistory: 50,

  pushHistory: (page, description) => {
    const { history, currentIndex, maxHistory } = get();
    // Remove any "future" entries (redo stack)
    const newHistory = history.slice(0, currentIndex + 1);
    
    // Add new entry
    const entry: HistoryEntry = {
      id: generateId(),
      timestamp: Date.now(),
      description,
      pageSnapshot: JSON.parse(JSON.stringify(page)), // deep clone
    };
    
    newHistory.push(entry);
    
    // Trim to max
    if (newHistory.length > maxHistory) {
      newHistory.shift();
    }
    
    set({
      history: newHistory,
      currentIndex: newHistory.length - 1,
    });
  },

  undo: () => {
    const { history, currentIndex } = get();
    if (currentIndex <= 0) return null;
    const newIndex = currentIndex - 1;
    set({ currentIndex: newIndex });
    return JSON.parse(JSON.stringify(history[newIndex].pageSnapshot));
  },

  redo: () => {
    const { history, currentIndex } = get();
    if (currentIndex >= history.length - 1) return null;
    const newIndex = currentIndex + 1;
    set({ currentIndex: newIndex });
    return JSON.parse(JSON.stringify(history[newIndex].pageSnapshot));
  },

  canUndo: () => {
    const { currentIndex } = get();
    return currentIndex > 0;
  },

  canRedo: () => {
    const { history, currentIndex } = get();
    return currentIndex < history.length - 1;
  },

  clearHistory: () => set({ history: [], currentIndex: -1 }),

  getUndoDescription: () => {
    const { history, currentIndex } = get();
    if (currentIndex <= 0) return null;
    return history[currentIndex].description;
  },

  getRedoDescription: () => {
    const { history, currentIndex } = get();
    if (currentIndex >= history.length - 1) return null;
    return history[currentIndex + 1].description;
  },
}));
