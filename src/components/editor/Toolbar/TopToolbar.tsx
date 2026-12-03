import React, { useCallback, useState } from 'react';
import { useEditorStore } from '../../../store/editorStore';
import { useProjectStore } from '../../../store/projectStore';
import { useHistoryStore } from '../../../store/historyStore';
import {
  Undo2,
  Redo2,
  Save,
  ZoomIn,
  ZoomOut,
  Grid3X3,
  Ruler,
  Eye,
  Download,
  Settings,
  ChevronLeft,
  Maximize2,
  FileDown,
  Loader2,
  Wand2,
} from 'lucide-react';
import Konva from 'konva';
import Modal from '../../ui/Modal';
import { Slider, Toggle } from '../../ui/Controls';
import { inchesToPixels, mmToPixels } from '../../../utils/helpers';
import {
  renderPageOffscreen,
  exportAsPdf,
  exportAllPages,
  validateExportOptions,
} from '../../../engine/exportEngine';
import type { AlbumPage, ExportOptions } from '../../../types/album';
import AutoLayoutModal from '../AutoLayoutModal';
import PreviewModal from '../PreviewModal';
import ProjectSettingsModal from '../ProjectSettingsModal';

interface TopToolbarProps {
  stageRef: React.RefObject<Konva.Stage | null>;
  onBack: () => void;
}

export default function TopToolbar({ stageRef, onBack }: TopToolbarProps) {
  const editorStore = useEditorStore();
  const projectStore = useProjectStore();
  const historyStore = useHistoryStore();
  const { editorState, currentPageData } = editorStore;
  const { currentProject, isSaving, hasUnsavedChanges, saveProject, updatePage, setProjectThumbnail } = projectStore;

  const [showExport, setShowExport] = useState(false);
  const [showAutoLayout, setShowAutoLayout] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const [exportFormat, setExportFormat] = useState<'jpeg' | 'png' | 'pdf'>('pdf');
  const [exportQuality, setExportQuality] = useState(95);
  const [exportDpi, setExportDpi] = useState(300);
  const [customDpiInput, setCustomDpiInput] = useState(300);
  const [useCustomDpi, setUseCustomDpi] = useState(false);
  const [pageRange, setPageRange] = useState<'all' | 'current' | 'custom'>('all');
  const [customRangeStr, setCustomRangeStr] = useState('1-4');
  const [includeBleed, setIncludeBleed] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportError, setExportError] = useState('');

  const handleUndo = useCallback(() => {
    const page = historyStore.undo();
    if (page) editorStore.setCurrentPage(page);
  }, [historyStore, editorStore]);

  const handleRedo = useCallback(() => {
    const page = historyStore.redo();
    if (page) editorStore.setCurrentPage(page);
  }, [historyStore, editorStore]);

  const handleSave = useCallback(() => {
    if (currentPageData && currentProject) {
      updatePage(currentPageData.id, currentPageData);
      if (stageRef.current) {
        try {
          const thumb = stageRef.current.toDataURL({ pixelRatio: 0.25, mimeType: 'image/jpeg', quality: 0.7 });
          if (editorState.currentPage === 0) setProjectThumbnail(thumb);
          updatePage(currentPageData.id, { thumbnail: thumb });
        } catch {
          // Ignore tainted canvas thumbnail error if external image
        }
      }
    }
    saveProject();
  }, [currentPageData, currentProject, updatePage, stageRef, editorState.currentPage, setProjectThumbnail, saveProject]);

  const handleZoomIn = () => editorStore.setZoom(editorState.zoom * 1.25);
  const handleZoomOut = () => editorStore.setZoom(editorState.zoom * 0.8);
  const handleFit = () => {
    editorStore.setZoom(1);
    editorStore.setStageOffset({ x: 0, y: 0 });
  };

  const parseCustomPages = (input: string, maxPages: number): number[] => {
    const pages = new Set<number>();
    for (const part of input.split(',')) {
      const trimmed = part.trim();
      if (!trimmed) continue;
      if (trimmed.includes('-')) {
        const [a, b] = trimmed.split('-').map((n) => parseInt(n.trim(), 10));
        if (!isNaN(a) && !isNaN(b)) {
          for (let p = Math.max(1, Math.min(a, b)); p <= Math.min(maxPages, Math.max(a, b)); p++) {
            pages.add(p);
          }
        }
      } else {
        const n = parseInt(trimmed, 10);
        if (!isNaN(n) && n >= 1 && n <= maxPages) pages.add(n);
      }
    }
    return Array.from(pages).sort((a, b) => a - b);
  };

  const handleExport = async () => {
    if (!currentProject) return;
    // Sync current edited page into project first
    if (currentPageData) {
      updatePage(currentPageData.id, currentPageData);
    }
    const latestProject = useProjectStore.getState().currentProject;
    if (!latestProject) return;

    const effectiveDpi = useCustomDpi ? customDpiInput : exportDpi;
    const customPages =
      pageRange === 'custom'
        ? parseCustomPages(customRangeStr, latestProject.pages.length)
        : undefined;

    const options: ExportOptions = {
      format: exportFormat,
      quality: exportQuality / 100,
      dpi: effectiveDpi,
      pageRange,
      customPages,
      includeBleed,
      pdfTitle: latestProject.name,
      pdfAuthor: latestProject.clientName || 'AlbumCraft Studio',
    };

    const errors = validateExportOptions(options, latestProject);
    if (errors.length > 0) {
      setExportError(errors.join(' '));
      return;
    }

    setExportError('');
    setIsExporting(true);
    setExportProgress(0);

    try {
      const targetPages: AlbumPage[] =
        pageRange === 'current'
          ? [latestProject.pages[editorState.currentPage] || latestProject.pages[0]].filter(Boolean)
          : pageRange === 'custom' && customPages
          ? latestProject.pages.filter((p) => customPages.includes(p.pageNumber))
          : latestProject.pages;

      let completed = 0;
      const imageCache = new Map<string, HTMLImageElement>();

      const renderPage = async (page: AlbumPage): Promise<string> => {
        const url = await renderPageOffscreen(page, latestProject, options, imageCache);
        completed += 1;
        setExportProgress(Math.round((completed / Math.max(1, targetPages.length)) * 100));
        return url;
      };

      if (exportFormat === 'pdf') {
        await exportAsPdf(targetPages, latestProject, options, renderPage);
      } else {
        await exportAllPages(targetPages, latestProject, options, renderPage);
      }

      setExportProgress(100);
      setTimeout(() => setShowExport(false), 500);
    } catch (err) {
      console.error('Export error:', err);
      setExportError(err instanceof Error ? err.message : 'Export failed');
    } finally {
      setIsExporting(false);
    }
  };

  const activeDpi = useCustomDpi ? customDpiInput : exportDpi;
  const zoomPct = Math.round(editorState.zoom * 100);

  return (
    <>
      <div
        style={{
          height: 48,
          background: 'var(--bg-panel)',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 12px',
          gap: 4,
          flexShrink: 0,
        }}
      >
        <button className="btn-ghost" onClick={onBack} title="Back to Dashboard">
          <ChevronLeft size={16} />
        </button>

        <div style={{ width: 1, height: 20, background: 'var(--border-subtle)', margin: '0 4px' }} />

        <div style={{ marginRight: 8, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
            {currentProject?.name || 'Untitled'}
          </span>
          {hasUnsavedChanges && (
            <span style={{ marginLeft: 6, fontSize: 10, color: 'var(--accent-primary)' }}>●</span>
          )}
        </div>

        <div style={{ width: 1, height: 20, background: 'var(--border-subtle)', margin: '0 4px' }} />

        <button
          className="btn-ghost"
          onClick={handleUndo}
          disabled={!historyStore.canUndo()}
          title={`Undo (Ctrl+Z)${historyStore.getUndoDescription() ? ` — ${historyStore.getUndoDescription()}` : ''}`}
          style={{ opacity: historyStore.canUndo() ? 1 : 0.4 }}
        >
          <Undo2 size={16} />
        </button>
        <button
          className="btn-ghost"
          onClick={handleRedo}
          disabled={!historyStore.canRedo()}
          title="Redo (Ctrl+Y)"
          style={{ opacity: historyStore.canRedo() ? 1 : 0.4 }}
        >
          <Redo2 size={16} />
        </button>

        <div style={{ width: 1, height: 20, background: 'var(--border-subtle)', margin: '0 4px' }} />

        <button
          className="btn-ghost"
          onClick={handleSave}
          title="Save (Ctrl+S)"
          style={{ color: hasUnsavedChanges ? 'var(--accent-primary)' : undefined }}
        >
          {isSaving ? <Loader2 size={16} style={{ animation: 'spin 0.7s linear infinite' }} /> : <Save size={16} />}
        </button>

        <div style={{ width: 1, height: 20, background: 'var(--border-subtle)', margin: '0 4px' }} />

        <button className="btn-ghost" onClick={handleZoomOut} title="Zoom Out (Ctrl+-)">
          <ZoomOut size={16} />
        </button>
        <button
          onClick={handleFit}
          style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-default)',
            borderRadius: 4,
            color: 'var(--text-secondary)',
            fontSize: 12,
            padding: '3px 8px',
            cursor: 'pointer',
            minWidth: 52,
            textAlign: 'center',
          }}
          title="Click to fit (Ctrl+0)"
        >
          {zoomPct}%
        </button>
        <button className="btn-ghost" onClick={handleZoomIn} title="Zoom In (Ctrl++)">
          <ZoomIn size={16} />
        </button>
        <button className="btn-ghost" onClick={handleFit} title="Fit to screen">
          <Maximize2 size={14} />
        </button>

        <div style={{ width: 1, height: 20, background: 'var(--border-subtle)', margin: '0 4px' }} />

        <button
          className={`btn-ghost ${editorState.showGrid ? 'active' : ''}`}
          onClick={editorStore.toggleGrid}
          title="Toggle Grid"
        >
          <Grid3X3 size={16} />
        </button>
        <button
          className={`btn-ghost ${editorState.showGuides ? 'active' : ''}`}
          onClick={editorStore.toggleGuides}
          title="Toggle Alignment & Spread Guides"
        >
          <Ruler size={16} />
        </button>
        <button
          className={`btn-ghost ${editorState.showBleed ? 'active' : ''}`}
          onClick={editorStore.toggleBleed}
          title="Toggle Bleed Margin Guide"
          style={{ fontSize: 10, fontWeight: 700 }}
        >
          B
        </button>
        <button
          className={`btn-ghost ${editorState.showSafe ? 'active' : ''}`}
          onClick={editorStore.toggleSafe}
          title="Toggle Safe Area Guide"
          style={{ fontSize: 10, fontWeight: 700 }}
        >
          S
        </button>

        <div style={{ flex: 1 }} />

        <button
          className="btn-secondary"
          onClick={() => setShowAutoLayout(true)}
          style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', fontSize: 12 }}
          title="Automatically design album pages from your photos"
        >
          <Wand2 size={14} color="var(--accent-primary)" />
          Auto Design
        </button>

        <button
          className="btn-ghost"
          onClick={() => setShowPreview(true)}
          title="Full-screen Album Preview"
        >
          <Eye size={16} />
          <span style={{ fontSize: 12 }}>Preview</span>
        </button>

        <button
          className="btn-ghost"
          onClick={() => setShowSettings(true)}
          title="Project & Print Settings"
        >
          <Settings size={16} />
        </button>

        <button
          className="btn-primary"
          onClick={() => setShowExport(true)}
          style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 4 }}
        >
          <Download size={15} />
          Export
        </button>
      </div>

      {/* Export Modal */}
      {showExport && (
        <Modal
          title="Export Print-Ready Album"
          onClose={() => !isExporting && setShowExport(false)}
          width={560}
          footer={
            <>
              <button className="btn-secondary" disabled={isExporting} onClick={() => setShowExport(false)}>
                Cancel
              </button>
              <button
                className="btn-primary"
                onClick={handleExport}
                disabled={isExporting}
                style={{ display: 'flex', alignItems: 'center', gap: 6 }}
              >
                {isExporting ? (
                  <>
                    <Loader2 size={14} style={{ animation: 'spin 0.7s linear infinite' }} />
                    Exporting... {exportProgress}%
                  </>
                ) : (
                  <>
                    <FileDown size={14} /> Export Now
                  </>
                )}
              </button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Format */}
            <div>
              <label className="sidebar-label" style={{ display: 'block', marginBottom: 6 }}>Format</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {(['pdf', 'jpeg', 'png'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => setExportFormat(fmt)}
                    style={{
                      flex: 1,
                      padding: '8px',
                      borderRadius: 6,
                      border: `1.5px solid ${exportFormat === fmt ? 'var(--accent-primary)' : 'var(--border-default)'}`,
                      background: exportFormat === fmt ? 'var(--accent-muted)' : 'var(--bg-secondary)',
                      color: exportFormat === fmt ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      fontSize: 12,
                      fontWeight: 600,
                      textTransform: 'uppercase',
                    }}
                  >
                    {fmt === 'pdf' ? 'Multi-Page PDF' : fmt.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Page Range */}
            <div>
              <label className="sidebar-label" style={{ display: 'block', marginBottom: 6 }}>Page Range</label>
              <div style={{ display: 'flex', gap: 8, marginBottom: pageRange === 'custom' ? 8 : 0 }}>
                {([
                  { id: 'all', label: `All (${currentProject?.pages.length || 0})` },
                  { id: 'current', label: `Current (P.${editorState.currentPage + 1})` },
                  { id: 'custom', label: 'Custom Range' },
                ] as const).map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setPageRange(opt.id)}
                    style={{
                      flex: 1,
                      padding: '7px',
                      borderRadius: 6,
                      border: `1.5px solid ${pageRange === opt.id ? 'var(--accent-primary)' : 'var(--border-default)'}`,
                      background: pageRange === opt.id ? 'var(--accent-muted)' : 'var(--bg-secondary)',
                      color: pageRange === opt.id ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {pageRange === 'custom' && (
                <input
                  className="input-field"
                  placeholder="e.g. 1-5, 8, 10-12"
                  value={customRangeStr}
                  onChange={(e) => setCustomRangeStr(e.target.value)}
                />
              )}
            </div>

            {/* DPI */}
            <div>
              <label className="sidebar-label" style={{ display: 'block', marginBottom: 6 }}>Resolution (DPI)</label>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                {[150, 200, 300].map((d) => (
                  <button
                    key={d}
                    onClick={() => { setUseCustomDpi(false); setExportDpi(d); }}
                    style={{
                      flex: 1,
                      padding: '8px',
                      borderRadius: 6,
                      border: `1.5px solid ${!useCustomDpi && exportDpi === d ? 'var(--accent-primary)' : 'var(--border-default)'}`,
                      background: !useCustomDpi && exportDpi === d ? 'var(--accent-muted)' : 'var(--bg-secondary)',
                      color: !useCustomDpi && exportDpi === d ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    {d} DPI
                  </button>
                ))}
                <button
                  onClick={() => setUseCustomDpi(true)}
                  style={{
                    flex: 1,
                    padding: '8px',
                    borderRadius: 6,
                    border: `1.5px solid ${useCustomDpi ? 'var(--accent-primary)' : 'var(--border-default)'}`,
                    background: useCustomDpi ? 'var(--accent-muted)' : 'var(--bg-secondary)',
                    color: useCustomDpi ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  Custom
                </button>
              </div>
              {useCustomDpi && (
                <input
                  type="number"
                  className="input-field"
                  min={72}
                  max={600}
                  value={customDpiInput}
                  onChange={(e) => setCustomDpiInput(Number(e.target.value))}
                  style={{ marginTop: 8 }}
                />
              )}
            </div>

            {exportFormat !== 'png' && (
              <Slider
                label="JPEG Quality"
                value={exportQuality}
                onChange={setExportQuality}
                min={50}
                max={100}
                unit="%"
                showValue
              />
            )}

            <Toggle
              checked={includeBleed}
              onChange={setIncludeBleed}
              label={`Include ${currentProject?.dimensions.bleedMm ?? 3}mm print bleed margin`}
            />

            {currentProject && (
              <div
                style={{
                  background: 'var(--bg-secondary)',
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 12,
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                }}
              >
                <div>
                  <strong>Output Pixel Dimensions:</strong>{' '}
                  {inchesToPixels(currentProject.dimensions.widthInches, activeDpi) +
                    (includeBleed ? mmToPixels(currentProject.dimensions.bleedMm, activeDpi) * 2 : 0)}{' '}
                  ×{' '}
                  {inchesToPixels(currentProject.dimensions.heightInches, activeDpi) +
                    (includeBleed ? mmToPixels(currentProject.dimensions.bleedMm, activeDpi) * 2 : 0)}{' '}
                  px
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  Color Space: sRGB IEC61966-2.1 (browser canvas output). For CMYK lab press workflows, convert exported 300 DPI PDF/TIFF via ICC profile in your print RIP or Ghostscript/Scribus (see Export Guide).
                </div>
              </div>
            )}

            {exportError && (
              <div style={{ color: 'var(--danger)', fontSize: 12 }}>{exportError}</div>
            )}

            {isExporting && (
              <div>
                <div style={{ marginBottom: 4, fontSize: 12, color: 'var(--text-secondary)' }}>
                  Rendering pages... {exportProgress}%
                </div>
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: `${exportProgress}%` }} />
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}

      {showAutoLayout && <AutoLayoutModal onClose={() => setShowAutoLayout(false)} />}
      {showPreview && (
        <PreviewModal
          initialPageIndex={editorState.currentPage}
          onClose={() => setShowPreview(false)}
        />
      )}
      {showSettings && <ProjectSettingsModal onClose={() => setShowSettings(false)} />}
    </>
  );
}
