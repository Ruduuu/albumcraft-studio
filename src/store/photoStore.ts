import { create } from 'zustand';
import type { PhotoItem } from '../types/album';
import { generateId } from '../utils/helpers';

interface PhotoStore {
  photos: PhotoItem[];
  selectedPhotoIds: string[];
  searchQuery: string;
  sortBy: 'name' | 'date' | 'size';
  filterFavorites: boolean;
  isImporting: boolean;
  importProgress: number;

  importPhotos: (files: File[]) => Promise<void>;
  removePhoto: (id: string) => void;
  toggleFavorite: (id: string) => void;
  setSearchQuery: (q: string) => void;
  setSortBy: (sort: 'name' | 'date' | 'size') => void;
  toggleFilterFavorites: () => void;
  selectPhoto: (id: string) => void;
  clearSelection: () => void;
  getFilteredPhotos: () => PhotoItem[];
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target?.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function createThumbnail(dataUrl: string, maxSize = 200): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const scale = Math.min(maxSize / img.width, maxSize / img.height);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', 0.7));
    };
    img.src = dataUrl;
  });
}

function getOrientation(w: number, h: number): PhotoItem['orientation'] {
  const ratio = w / h;
  if (ratio > 1.1) return 'landscape';
  if (ratio < 0.9) return 'portrait';
  return 'square';
}

function getImageDimensions(dataUrl: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => reject(new Error('Invalid or corrupted image file'));
    img.src = dataUrl;
  });
}

export const usePhotoStore = create<PhotoStore>((set, get) => ({
  photos: [],
  selectedPhotoIds: [],
  searchQuery: '',
  sortBy: 'date',
  filterFavorites: false,
  isImporting: false,
  importProgress: 0,

  importPhotos: async (files) => {
    const existing = get().photos;
    const validFiles = files.filter((f) => {
      const isSupported = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(f.type);
      const isDuplicate = existing.some((p) => p.name === f.name && p.fileSize === f.size);
      return isSupported && !isDuplicate;
    });

    if (validFiles.length === 0) return;

    set({ isImporting: true, importProgress: 0 });

    const newPhotos: PhotoItem[] = [];
    
    for (let i = 0; i < validFiles.length; i++) {
      const file = validFiles[i];
      try {
        const dataUrl = await fileToDataUrl(file);
        const thumbnail = await createThumbnail(dataUrl);
        const dims = await getImageDimensions(dataUrl);

        const photo: PhotoItem = {
          id: generateId(),
          name: file.name,
          path: file.name,
          dataUrl,
          thumbnailUrl: thumbnail,
          width: dims.width,
          height: dims.height,
          fileSize: file.size,
          mimeType: file.type,
          orientation: getOrientation(dims.width, dims.height),
          aspectRatio: dims.width / dims.height,
          isFavorite: false,
          tags: [],
          importedAt: new Date().toISOString(),
        };
        newPhotos.push(photo);
        
        set({ importProgress: Math.round(((i + 1) / validFiles.length) * 100) });
      } catch (e) {
        console.error(`Failed to import ${file.name}:`, e);
      }
    }

    set((s) => ({
      photos: [...s.photos, ...newPhotos],
      isImporting: false,
      importProgress: 0,
    }));
  },

  removePhoto: (id) => {
    set((s) => ({ photos: s.photos.filter((p) => p.id !== id) }));
  },

  toggleFavorite: (id) => {
    set((s) => ({
      photos: s.photos.map((p) =>
        p.id === id ? { ...p, isFavorite: !p.isFavorite } : p
      ),
    }));
  },

  setSearchQuery: (q) => set({ searchQuery: q }),

  setSortBy: (sort) => set({ sortBy: sort }),

  toggleFilterFavorites: () =>
    set((s) => ({ filterFavorites: !s.filterFavorites })),

  selectPhoto: (id) =>
    set((s) => ({
      selectedPhotoIds: s.selectedPhotoIds.includes(id)
        ? s.selectedPhotoIds.filter((i) => i !== id)
        : [...s.selectedPhotoIds, id],
    })),

  clearSelection: () => set({ selectedPhotoIds: [] }),

  getFilteredPhotos: () => {
    const { photos, searchQuery, sortBy, filterFavorites } = get();
    let filtered = [...photos];

    if (filterFavorites) {
      filtered = filtered.filter((p) => p.isFavorite);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter((p) => p.name.toLowerCase().includes(q));
    }

    filtered.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'size') return b.fileSize - a.fileSize;
      return new Date(b.importedAt).getTime() - new Date(a.importedAt).getTime();
    });

    return filtered;
  },
}));
