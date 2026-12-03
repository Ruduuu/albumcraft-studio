import { useRef } from 'react';
import { useEditorStore } from '../../store/editorStore';
import { useProjectStore } from '../../store/projectStore';
import type { AlbumPage } from '../../types/album';
import { Plus, Trash2, Copy, ChevronLeft, ChevronRight } from 'lucide-react';

export default function PageNavigator() {
  const { currentProject, addPage, removePage, duplicatePage } = useProjectStore();
  const { editorState } = useEditorStore();
  const { currentPage } = editorState;
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!currentProject) return null;

  const pages = currentProject.pages;

  const goToPage = (index: number) => {
    const projectStore = useProjectStore.getState();
    const editorStore = useEditorStore.getState();
    // Save current page data back to project
    const currentPageData = editorStore.currentPageData;
    if (currentPageData && currentProject) {
      projectStore.updatePage(currentPageData.id, currentPageData);
    }
    // Navigate
    editorStore.setCurrentPageIndex(index);
    const newPage = currentProject.pages[index];
    if (newPage) {
      editorStore.setCurrentPage(newPage);
    }
  };

  const scrollLeft = () => {
    if (scrollRef.current) scrollRef.current.scrollLeft -= 200;
  };
  const scrollRight = () => {
    if (scrollRef.current) scrollRef.current.scrollLeft += 200;
  };

  return (
    <div
      style={{
        height: 100,
        background: 'var(--bg-panel)',
        borderTop: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        gap: 0,
        flexShrink: 0,
        position: 'relative',
      }}
    >
      {/* Page count label */}
      <div
        style={{
          padding: '0 12px',
          fontSize: 11,
          color: 'var(--text-muted)',
          whiteSpace: 'nowrap',
          borderRight: '1px solid var(--border-subtle)',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          minWidth: 80,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>
          {currentPage + 1}
        </div>
        <div>of {pages.length}</div>
      </div>

      {/* Scroll left */}
      <button className="btn-ghost" onClick={scrollLeft} style={{ flexShrink: 0 }}>
        <ChevronLeft size={16} />
      </button>

      {/* Pages strip */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowX: 'auto',
          display: 'flex',
          gap: 6,
          padding: '8px 4px',
          alignItems: 'center',
          scrollBehavior: 'smooth',
        }}
      >
        {pages.map((page: AlbumPage, index: number) => (
          <div
            key={page.id}
            style={{ position: 'relative', flexShrink: 0 }}
            className="page-nav-item"
          >
            {/* Page thumbnail */}
            <div
              onClick={() => goToPage(index)}
              style={{
                width: 72,
                height: 50,
                borderRadius: 4,
                border: `2px solid ${index === currentPage ? 'var(--accent-primary)' : 'var(--border-default)'}`,
                cursor: 'pointer',
                overflow: 'hidden',
                background: page.thumbnail ? 'transparent' : 'var(--bg-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'border-color 0.15s, transform 0.1s',
                transform: index === currentPage ? 'scale(1.05)' : 'scale(1)',
                position: 'relative',
              }}
            >
              {page.thumbnail ? (
                <img src={page.thumbnail} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={`Page ${page.pageNumber}`} />
              ) : (
                <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-muted)' }}>
                  {page.pageNumber}
                </span>
              )}
              {/* Hover actions */}
              <div
                className="page-nav-actions"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(0,0,0,0.6)',
                  display: 'none',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 4,
                }}
              >
                <button
                  onClick={(e) => { e.stopPropagation(); duplicatePage(page.id); }}
                  style={{ background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: 3, color: '#fff', cursor: 'pointer', padding: 3 }}
                  title="Duplicate page"
                >
                  <Copy size={10} />
                </button>
                {pages.length > 1 && (
                  <button
                    onClick={(e) => { e.stopPropagation(); removePage(page.id); }}
                    style={{ background: 'rgba(244,67,54,0.3)', border: 'none', borderRadius: 3, color: '#f44336', cursor: 'pointer', padding: 3 }}
                    title="Delete page"
                  >
                    <Trash2 size={10} />
                  </button>
                )}
              </div>
            </div>
            {/* Page number label */}
            <div
              style={{
                fontSize: 10,
                textAlign: 'center',
                marginTop: 3,
                color: index === currentPage ? 'var(--accent-primary)' : 'var(--text-muted)',
                fontWeight: index === currentPage ? 600 : 400,
              }}
            >
              {page.pageNumber}
            </div>
          </div>
        ))}
      </div>

      {/* Scroll right */}
      <button className="btn-ghost" onClick={scrollRight} style={{ flexShrink: 0 }}>
        <ChevronRight size={16} />
      </button>

      {/* Add page button */}
      <button
        className="btn-ghost"
        onClick={() => addPage(currentPage)}
        title="Add page after current"
        style={{ padding: '8px 12px', flexShrink: 0, borderLeft: '1px solid var(--border-subtle)', height: '100%', borderRadius: 0 }}
      >
        <Plus size={18} />
      </button>

      <style>{`
        .page-nav-item:hover .page-nav-actions { display: flex !important; }
      `}</style>
    </div>
  );
}
