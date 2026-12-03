import { useEffect, useRef } from 'react';
import { useProjectStore } from '../store/projectStore';
import { useEditorStore } from '../store/editorStore';

export function useAutoSave(intervalMs = 30000) {
  const { currentProject, saveProject, hasUnsavedChanges } = useProjectStore();
  const { currentPageData } = useEditorStore();
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastRef = useRef<HTMLDivElement | null>(null);

  const showToast = (message: string) => {
    if (toastRef.current) {
      toastRef.current.remove();
      toastRef.current = null;
    }
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }

    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: #1a1a2e;
      color: #d4af37;
      border: 1px solid #d4af37;
      border-radius: 8px;
      padding: 10px 20px;
      font-size: 13px;
      font-weight: 500;
      z-index: 9999;
      opacity: 0;
      transition: opacity 0.3s ease;
      box-shadow: 0 4px 20px rgba(0,0,0,0.5);
    `;
    document.body.appendChild(toast);
    toastRef.current = toast;

    requestAnimationFrame(() => {
      toast.style.opacity = '1';
    });

    toastTimeoutRef.current = setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
        if (toastRef.current === toast) {
          toastRef.current = null;
        }
      }, 300);
    }, 2500);
  };

  useEffect(() => {
    if (!currentProject) return;

    const interval = setInterval(() => {
      if (hasUnsavedChanges) {
        if (currentPageData) {
          useProjectStore.getState().updatePage(currentPageData.id, currentPageData);
        }
        saveProject();
        showToast('✓ Autosaved');
      }
    }, intervalMs);

    return () => clearInterval(interval);
  }, [currentProject, hasUnsavedChanges, currentPageData, intervalMs, saveProject]);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
      if (toastRef.current && toastRef.current.parentNode) {
        toastRef.current.parentNode.removeChild(toastRef.current);
      }
    };
  }, []);

  return { showToast };
}
