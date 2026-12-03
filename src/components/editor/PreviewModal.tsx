import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { useProjectStore } from '../../store/projectStore';
import { renderPageOffscreen } from '../../engine/exportEngine';
import type { ExportOptions } from '../../types/album';

interface PreviewModalProps {
  initialPageIndex: number;
  onClose: () => void;
}

export default function PreviewModal({ initialPageIndex, onClose }: PreviewModalProps) {
  const { currentProject } = useProjectStore();
  const [pageIndex, setPageIndex] = useState(initialPageIndex);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentProject) return;
    const page = currentProject.pages[pageIndex];
    if (!page) return;

    let cancelled = false;
    setLoading(true);

    const opts: ExportOptions = {
      format: 'jpeg',
      quality: 0.9,
      dpi: 96,
      pageRange: 'current',
      includeBleed: false,
    };

    renderPageOffscreen(page, currentProject, opts)
      .then((url) => {
        if (!cancelled) {
          setPreviewUrl(url);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [currentProject, pageIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') setPageIndex((i) => Math.max(0, i - 1));
      if (e.key === 'ArrowRight' && currentProject) {
        setPageIndex((i) => Math.min(currentProject.pages.length - 1, i + 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentProject, onClose]);

  if (!currentProject) return null;

  const total = currentProject.pages.length;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(5, 5, 8, 0.95)',
        zIndex: 3000,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          height: 54,
          padding: '0 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <BookOpen size={18} color="var(--accent-primary)" />
          <span style={{ fontWeight: 600, fontSize: 15 }}>{currentProject.name}</span>
          <span className="badge badge-gold">
            Page {pageIndex + 1} / {total}
          </span>
        </div>
        <button className="btn-ghost" onClick={onClose}>
          <X size={20} /> Close Preview
        </button>
      </div>

      {/* Center Viewer */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 32,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <button
          className="btn-secondary"
          disabled={pageIndex === 0}
          onClick={() => setPageIndex((i) => Math.max(0, i - 1))}
          style={{ position: 'absolute', left: 24, zIndex: 10, padding: '12px' }}
        >
          <ChevronLeft size={22} />
        </button>

        {loading ? (
          <div className="spinner" />
        ) : previewUrl ? (
          <img
            src={previewUrl}
            alt={`Page ${pageIndex + 1}`}
            style={{
              maxWidth: '88%',
              maxHeight: '88%',
              objectFit: 'contain',
              boxShadow: '0 24px 60px rgba(0,0,0,0.8)',
              borderRadius: 4,
            }}
          />
        ) : (
          <div style={{ color: 'var(--text-muted)' }}>Unable to render preview</div>
        )}

        <button
          className="btn-secondary"
          disabled={pageIndex >= total - 1}
          onClick={() => setPageIndex((i) => Math.min(total - 1, i + 1))}
          style={{ position: 'absolute', right: 24, zIndex: 10, padding: '12px' }}
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
}
