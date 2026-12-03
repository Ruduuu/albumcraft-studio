import React, { useState, useRef } from 'react';
import { Sparkles, Upload, Wand2, Image, Check } from 'lucide-react';
import Modal from '../ui/Modal';
import { usePhotoStore } from '../../store/photoStore';
import { useProjectStore } from '../../store/projectStore';
import { useEditorStore } from '../../store/editorStore';
import { useHistoryStore } from '../../store/historyStore';
import { getAllTemplates } from '../../templates/index';
import { generateAutoLayout } from '../../engine/autoLayout';
import { CATEGORY_NAMES, inchesToPixels } from '../../utils/helpers';
import type { AlbumCategory, AutoLayoutConfig } from '../../types/album';

interface AutoLayoutModalProps {
  onClose: () => void;
}

const STYLES: Array<{ id: AutoLayoutConfig['style']; label: string; desc: string }> = [
  { id: 'balanced', label: 'Balanced', desc: 'Clean mix of 2–4 photos per page' },
  { id: 'minimal', label: 'Minimal', desc: 'Breathing space & single hero shots' },
  { id: 'luxury', label: 'Luxury', desc: 'Dark matte & cinematic spreads' },
  { id: 'traditional', label: 'Traditional', desc: 'Classic Indian ceremonial frames' },
  { id: 'collage', label: 'Collage', desc: 'Dynamic multi-photo grids' },
];

export default function AutoLayoutModal({ onClose }: AutoLayoutModalProps) {
  const { photos, importPhotos, isImporting, importProgress } = usePhotoStore();
  const projectStore = useProjectStore();
  const editorStore = useEditorStore();
  const historyStore = useHistoryStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentProject = projectStore.currentProject;

  const [category, setCategory] = useState<AlbumCategory>(currentProject?.category || 'wedding');
  const [style, setStyle] = useState<AutoLayoutConfig['style']>('balanced');
  const [photosPerPage, setPhotosPerPage] = useState<number>(3);
  const [prioritizeFavorites, setPrioritizeFavorites] = useState<boolean>(true);
  const [coverStyle, setCoverStyle] = useState<'single' | 'full'>('single');
  const [endStyle, setEndStyle] = useState<'single' | 'collage'>('collage');
  const [targetPages, setTargetPages] = useState<number>(currentProject?.pageCount || 10);
  const [generating, setGenerating] = useState(false);

  if (!currentProject) return null;

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      await importPhotos(files);
    }
    e.target.value = '';
  };

  const handleGenerate = () => {
    if (photos.length === 0) return;
    setGenerating(true);

    try {
      // Order favorites first if requested, deduplicate by id
      const orderedPhotos = prioritizeFavorites
        ? [...photos.filter((p) => p.isFavorite), ...photos.filter((p) => !p.isFavorite)]
        : [...photos];

      const allTemplates = getAllTemplates();
      const categoryTemplates = allTemplates.filter((t) => t.category === category);
      const pool = categoryTemplates.length >= 3 ? categoryTemplates : allTemplates;

      const canvasW = inchesToPixels(currentProject.dimensions.widthInches, 96);
      const canvasH = inchesToPixels(currentProject.dimensions.heightInches, 96);

      const generated = generateAutoLayout(
        orderedPhotos,
        {
          ...currentProject,
          dimensions: { ...currentProject.dimensions, dpi: 96 },
          category,
        },
        pool,
        {
          style,
          photosPerPage,
          gap: 2,
          coverStyle,
          endStyle,
        }
      );

      // Ensure at least targetPages pages exist (or match generated count)
      const finalPages = [...generated];
      while (finalPages.length < targetPages && orderedPhotos.length > 0) {
        const nextIndex = finalPages.length + 1;
        const sliceStart = ((nextIndex - 1) * photosPerPage) % orderedPhotos.length;
        const batch = orderedPhotos.slice(sliceStart, sliceStart + photosPerPage);
        const extra = generateAutoLayout(
          batch,
          { ...currentProject, dimensions: { ...currentProject.dimensions, dpi: 96 }, category },
          pool,
          { style, photosPerPage, gap: 2, coverStyle: 'full', endStyle: 'single' }
        );
        if (extra.length > 0) {
          finalPages.push({ ...extra[0], pageNumber: nextIndex });
        } else {
          break;
        }
      }

      // Normalize width/height in case template used 96 DPI screen coordinates
      const normalized = finalPages.slice(0, Math.max(generated.length, targetPages)).map((p, idx) => ({
        ...p,
        pageNumber: idx + 1,
        isSpread: currentProject.isSpreadMode,
      }));

      // Avoid unused warning for canvasW/canvasH
      void canvasW;
      void canvasH;

      projectStore.updateProject({
        category,
        pages: normalized,
        pageCount: normalized.length,
      });

      if (normalized.length > 0) {
        editorStore.setCurrentPageIndex(0);
        editorStore.setCurrentPage(normalized[0]);
        editorStore.clearSelection();
        historyStore.pushHistory(normalized[0], 'Auto-generate album layout');
      }

      onClose();
    } finally {
      setGenerating(false);
    }
  };

  return (
    <Modal
      title="Automatic Album Designer"
      onClose={onClose}
      width={620}
      footer={
        <>
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn-primary"
            onClick={handleGenerate}
            disabled={photos.length === 0 || generating}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              opacity: photos.length === 0 ? 0.5 : 1,
            }}
          >
            <Wand2 size={14} />
            {generating ? 'Designing...' : `Auto-Design ${photos.length} Photos`}
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Photo source status */}
        <div
          style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-default)',
            borderRadius: 8,
            padding: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 8,
              background: 'var(--accent-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Image size={20} color="var(--accent-primary)" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>
              {photos.length} Photo{photos.length !== 1 ? 's' : ''} in Library
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
              {photos.length === 0
                ? 'Import your client photos to automatically distribute them across pages.'
                : 'Orientation, aspect ratio & duplicate avoidance applied automatically.'}
            </div>
          </div>
          <button
            className="btn-secondary"
            onClick={() => fileInputRef.current?.click()}
            disabled={isImporting}
            style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}
          >
            <Upload size={13} />
            {isImporting ? `${importProgress}%` : 'Import Photos'}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            style={{ display: 'none' }}
            onChange={handleFileImport}
          />
        </div>

        {/* Category + Target Pages */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label className="sidebar-label" style={{ display: 'block', marginBottom: 6 }}>
              Album Category
            </label>
            <select
              className="select-field"
              value={category}
              onChange={(e) => setCategory(e.target.value as AlbumCategory)}
            >
              {(Object.keys(CATEGORY_NAMES) as AlbumCategory[]).map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_NAMES[cat]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="sidebar-label" style={{ display: 'block', marginBottom: 6 }}>
              Target Page Count: {targetPages}
            </label>
            <input
              type="range"
              min={2}
              max={80}
              step={1}
              value={targetPages}
              onChange={(e) => setTargetPages(Number(e.target.value))}
            />
          </div>
        </div>

        {/* Layout Style */}
        <div>
          <label className="sidebar-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={12} color="var(--accent-primary)" /> Automatic Layout Style
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
            {STYLES.map((s) => (
              <button
                key={s.id}
                onClick={() => setStyle(s.id)}
                style={{
                  padding: '8px 6px',
                  borderRadius: 6,
                  border: `1.5px solid ${style === s.id ? 'var(--accent-primary)' : 'var(--border-default)'}`,
                  background: style === s.id ? 'var(--accent-muted)' : 'var(--bg-secondary)',
                  color: style === s.id ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
                title={s.desc}
              >
                <div style={{ fontSize: 12, fontWeight: 600 }}>{s.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Density & Cover/End Options */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          <div>
            <label className="sidebar-label" style={{ display: 'block', marginBottom: 6 }}>
              Photos / Page: {photosPerPage}
            </label>
            <input
              type="range"
              min={1}
              max={5}
              value={photosPerPage}
              onChange={(e) => setPhotosPerPage(Number(e.target.value))}
            />
          </div>
          <div>
            <label className="sidebar-label" style={{ display: 'block', marginBottom: 6 }}>
              Cover Page
            </label>
            <select
              className="select-field"
              value={coverStyle}
              onChange={(e) => setCoverStyle(e.target.value as 'single' | 'full')}
            >
              <option value="single">Single Hero Shot</option>
              <option value="full">Multi-Photo Cover</option>
            </select>
          </div>
          <div>
            <label className="sidebar-label" style={{ display: 'block', marginBottom: 6 }}>
              Closing Page
            </label>
            <select
              className="select-field"
              value={endStyle}
              onChange={(e) => setEndStyle(e.target.value as 'single' | 'collage')}
            >
              <option value="collage">Closing Collage</option>
              <option value="single">Single Portrait</option>
            </select>
          </div>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--text-secondary)', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={prioritizeFavorites}
            onChange={(e) => setPrioritizeFavorites(e.target.checked)}
          />
          <Check size={12} color="var(--accent-primary)" />
          Prioritize starred/favorite photos for cover & early pages
        </label>
      </div>
    </Modal>
  );
}
