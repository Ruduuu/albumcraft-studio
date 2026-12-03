import type { AlbumProject } from '../types/album';

const DB_NAME = 'albumcraft_studio_db';
const DB_VERSION = 1;
const PROJECTS_STORE = 'projects';
const RECOVERY_STORE = 'recovery';

// Detect if running inside Tauri 2 desktop shell
export function isTauriRuntime(): boolean {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
}

async function invokeTauri<T>(cmd: string, args?: Record<string, unknown>): Promise<T> {
  const internals = (window as unknown as { __TAURI_INTERNALS__?: { invoke: <R>(c: string, a?: Record<string, unknown>) => Promise<R> } }).__TAURI_INTERNALS__;
  if (!internals?.invoke) throw new Error('Tauri runtime not available');
  return internals.invoke<T>(cmd, args);
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(PROJECTS_STORE)) {
        db.createObjectStore(PROJECTS_STORE, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(RECOVERY_STORE)) {
        db.createObjectStore(RECOVERY_STORE, { keyPath: 'projectId' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function persistProject(project: AlbumProject): Promise<void> {
  // Always keep lightweight metadata in localStorage for instant synchronous startup
  try {
    localStorage.setItem(`albumcraft_project_${project.id}`, JSON.stringify(project));
  } catch {
    // If localStorage exceeds 5MB quota due to embedded photos, store metadata summary only
    try {
      const lite = { ...project, pages: project.pages.map((p) => ({ ...p, elements: [] })) };
      localStorage.setItem(`albumcraft_meta_${project.id}`, JSON.stringify(lite));
    } catch {
      // Ignore
    }
  }

  // Persist full project payload to IndexedDB (hundreds of MB capacity)
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(PROJECTS_STORE, 'readwrite');
      tx.objectStore(PROJECTS_STORE).put(project);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch (err) {
    console.warn('IndexedDB persist warning:', err);
  }

  // If running in Tauri desktop, also persist to SQLite + local filesystem via Rust
  if (isTauriRuntime()) {
    try {
      await invokeTauri('save_project_db', {
        id: project.id,
        name: project.name,
        category: project.category,
        clientName: project.clientName || '',
        pageCount: project.pages.length,
        updatedAt: project.updatedAt,
        payloadJson: JSON.stringify(project),
      });
    } catch (err) {
      console.warn('Tauri SQLite persist warning:', err);
    }
  }
}

export async function fetchProjectById(projectId: string): Promise<AlbumProject | null> {
  if (isTauriRuntime()) {
    try {
      const raw = await invokeTauri<string | null>('load_project_db', { id: projectId });
      if (raw) return JSON.parse(raw) as AlbumProject;
    } catch {
      // Fallback to IndexedDB
    }
  }

  try {
    const db = await openDB();
    const fromIdb = await new Promise<AlbumProject | null>((resolve, reject) => {
      const tx = db.transaction(PROJECTS_STORE, 'readonly');
      const req = tx.objectStore(PROJECTS_STORE).get(projectId);
      req.onsuccess = () => resolve((req.result as AlbumProject) || null);
      req.onerror = () => reject(req.error);
    });
    if (fromIdb) return fromIdb;
  } catch {
    // Fallback to localStorage
  }

  try {
    const raw = localStorage.getItem(`albumcraft_project_${projectId}`);
    return raw ? (JSON.parse(raw) as AlbumProject) : null;
  } catch {
    return null;
  }
}

export async function removeProjectStorage(projectId: string): Promise<void> {
  localStorage.removeItem(`albumcraft_project_${projectId}`);
  localStorage.removeItem(`albumcraft_meta_${projectId}`);

  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(PROJECTS_STORE, 'readwrite');
      tx.objectStore(PROJECTS_STORE).delete(projectId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore
  }

  if (isTauriRuntime()) {
    try {
      await invokeTauri('delete_project_db', { id: projectId });
    } catch {
      // Ignore
    }
  }
}

export async function saveRecoverySnapshot(project: AlbumProject): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(RECOVERY_STORE, 'readwrite');
      tx.objectStore(RECOVERY_STORE).put({
        projectId: project.id,
        savedAt: new Date().toISOString(),
        project,
      });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore
  }
}

export async function getRecoverySnapshot(projectId: string): Promise<{ savedAt: string; project: AlbumProject } | null> {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(RECOVERY_STORE, 'readonly');
      const req = tx.objectStore(RECOVERY_STORE).get(projectId);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function clearRecoverySnapshot(projectId: string): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(RECOVERY_STORE, 'readwrite');
      tx.objectStore(RECOVERY_STORE).delete(projectId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore
  }
}
