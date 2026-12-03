import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Camera, Plus, Folder, Clock, Search,
  Grid3X3, Trash2, Copy, Edit2, Settings, Upload,
  BookOpen, X, Check,
  MoreVertical, HardDrive,
} from 'lucide-react';
import { useProjectStore, loadProjectById } from '../store/projectStore';
import { fetchProjectById, getRecoverySnapshot, clearRecoverySnapshot } from '../utils/storage';
import { useEditorStore } from '../store/editorStore';
import { useHistoryStore } from '../store/historyStore';
import { getAllTemplates } from '../templates/index';
import { applyTemplateWithPhotos } from '../engine/autoLayout';
import {
  ALBUM_SIZE_PRESETS, CATEGORY_NAMES, formatDate,
  inchesToPixels, generateId,
} from '../utils/helpers';
import type { AlbumCategory, AlbumDimensions, AlbumProject, AlbumTemplate } from '../types/album';

// ─── Category colors ─────────────────────────────────────────────────────────
const CATEGORY_GRADIENTS: Partial<Record<AlbumCategory, string>> = {
  wedding: 'linear-gradient(135deg, #2d1b4e 0%, #6b2d6b 100%)',
  prewedding: 'linear-gradient(135deg, #1a0a2e 0%, #9c3a8e 100%)',
  engagement: 'linear-gradient(135deg, #2d1a0e 0%, #8B3a0e 100%)',
  birthday: 'linear-gradient(135deg, #1e2a4a 0%, #c0392b 100%)',
  halfSaree: 'linear-gradient(135deg, #2d0a2d 0%, #8B0066 100%)',
  saree: 'linear-gradient(135deg, #2d0a0a 0%, #8B0000 100%)',
  baby: 'linear-gradient(135deg, #2a1a2e 0%, #ad1457 100%)',
  maternity: 'linear-gradient(135deg, #1a2e1a 0%, #2e7d32 100%)',
  traditional: 'linear-gradient(135deg, #2a1a0d 0%, #c77c08 100%)',
  fashion: 'linear-gradient(135deg, #1a1a1a 0%, #424242 100%)',
  outdoor: 'linear-gradient(135deg, #0d1b2a 0%, #1565c0 100%)',
  custom: 'linear-gradient(135deg, #1a1a2e 0%, #d4af37 100%)',
};

const CATEGORY_ICONS: Record<AlbumCategory, string> = {
  wedding: '💍',
  prewedding: '💑',
  engagement: '💍',
  birthday: '🎂',
  halfSaree: '🪷',
  saree: '🌺',
  baby: '👶',
  maternity: '🌸',
  traditional: '🕌',
  fashion: '📸',
  outdoor: '🌿',
  custom: '⭐',
};

// ─── Create Album Modal ───────────────────────────────────────────────────────
interface CreateAlbumModalProps {
  onClose: () => void;
  onCreated: (project: AlbumProject) => void;
  preSelectedTemplate: AlbumTemplate | null;
}

function CreateAlbumModal({ onClose, onCreated, preSelectedTemplate }: CreateAlbumModalProps) {
  const projectStore = useProjectStore();
  const [step, setStep] = useState(1);
  const [name, setName] = useState(preSelectedTemplate ? `${preSelectedTemplate.name} Album` : '');
  const [clientName, setClientName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [category, setCategory] = useState<AlbumCategory>(preSelectedTemplate?.category || 'wedding');
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [customW, setCustomW] = useState(12);
  const [customH, setCustomH] = useState(8);
  const [orientation] = useState<'landscape' | 'portrait'>('landscape');
  const [dpi, setDpi] = useState(300);
  const [pageCount, setPageCount] = useState(20);
  const [bleedMm, setBleedMm] = useState(3);
  const [safeMm] = useState(5);
  const [isCustomSize, setIsCustomSize] = useState(false);
  const [creating, setCreating] = useState(false);

  const selectedSize = ALBUM_SIZE_PRESETS[selectedPreset];

  const handleCreate = async () => {
    if (!name.trim()) return;
    setCreating(true);

    const dims: AlbumDimensions = isCustomSize
      ? { widthInches: customW, heightInches: customH, dpi, bleedMm, safeMm, orientation }
      : {
          widthInches: selectedSize.widthInches,
          heightInches: selectedSize.heightInches,
          dpi,
          bleedMm,
          safeMm,
          orientation: selectedSize.orientation,
        };

    const project = projectStore.createProject(name.trim(), category, dims, pageCount);
    const isSpread = isCustomSize ? customW >= customH * 1.8 : Boolean(selectedSize.isSpread);
    const updates: Partial<AlbumProject> = { isSpreadMode: isSpread };
    if (clientName) updates.clientName = clientName;
    if (eventDate) updates.eventDate = eventDate;
    if (preSelectedTemplate && project.pages.length > 0) {
      const canvasW = inchesToPixels(dims.widthInches, 96);
      const canvasH = inchesToPixels(dims.heightInches, 96);
      const populatedPage = applyTemplateWithPhotos(preSelectedTemplate, [], 1, canvasW, canvasH);
      updates.templateId = preSelectedTemplate.id;
      updates.pages = [
        { ...populatedPage, id: project.pages[0].id, isSpread },
        ...project.pages.slice(1),
      ];
    }
    projectStore.updateProject(updates);
    projectStore.saveProject();
    const saved = useProjectStore.getState().currentProject || project;
    onCreated(saved);
  };

  const categories = Object.keys(CATEGORY_NAMES) as AlbumCategory[];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-box animate-fade-in"
        style={{ maxWidth: 640, width: '90%' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}>
              Create New Album
            </h2>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
              Step {step} of 2
            </div>
          </div>
          <button className="btn-ghost" style={{ marginLeft: 'auto', padding: 4 }} onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Progress */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 24 }}>
          {[1, 2].map((s) => (
            <div
              key={s}
              style={{
                flex: 1,
                height: 3,
                borderRadius: 2,
                background: s <= step ? 'var(--accent-primary)' : 'var(--border-default)',
                transition: 'background 0.3s',
              }}
            />
          ))}
        </div>

        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label className="sidebar-label" style={{ display: 'block', marginBottom: 6 }}>
                Album Name *
              </label>
              <input
                className="input-field"
                placeholder="e.g. John & Jane Wedding 2026"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoFocus
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label className="sidebar-label" style={{ display: 'block', marginBottom: 6 }}>
                  Client Name
                </label>
                <input
                  className="input-field"
                  placeholder="Client name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                />
              </div>
              <div>
                <label className="sidebar-label" style={{ display: 'block', marginBottom: 6 }}>
                  Event Date
                </label>
                <input
                  type="date"
                  className="input-field"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="sidebar-label" style={{ display: 'block', marginBottom: 8 }}>
                Album Category
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    style={{
                      padding: '8px 4px',
                      borderRadius: 6,
                      border: `1.5px solid ${category === cat ? 'var(--accent-primary)' : 'var(--border-default)'}`,
                      background: category === cat ? 'var(--accent-muted)' : 'var(--bg-secondary)',
                      color: category === cat ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      fontSize: 11,
                      fontWeight: 500,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 3,
                    }}
                  >
                    <span style={{ fontSize: 16 }}>{CATEGORY_ICONS[cat]}</span>
                    <span style={{ lineHeight: 1.2, textAlign: 'center' }}>
                      {CATEGORY_NAMES[cat]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label className="sidebar-label" style={{ display: 'block', marginBottom: 8 }}>
                Album Size
              </label>
              <div style={{ marginBottom: 8 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 12, color: 'var(--text-secondary)' }}>
                  <input type="checkbox" checked={isCustomSize} onChange={(e) => setIsCustomSize(e.target.checked)} />
                  Custom size
                </label>
              </div>
              {isCustomSize ? (
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <input
                    type="number"
                    className="input-field"
                    value={customW}
                    min={1}
                    max={48}
                    step={0.5}
                    onChange={(e) => setCustomW(Number(e.target.value))}
                    style={{ width: 80 }}
                  />
                  <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>×</span>
                  <input
                    type="number"
                    className="input-field"
                    value={customH}
                    min={1}
                    max={48}
                    step={0.5}
                    onChange={(e) => setCustomH(Number(e.target.value))}
                    style={{ width: 80 }}
                  />
                  <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>inches</span>
                </div>
              ) : (
                <select
                  className="select-field"
                  value={selectedPreset}
                  onChange={(e) => setSelectedPreset(Number(e.target.value))}
                >
                  {ALBUM_SIZE_PRESETS.map((p, i) => (
                    <option key={i} value={i}>{p.label}</option>
                  ))}
                </select>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label className="sidebar-label" style={{ display: 'block', marginBottom: 6 }}>
                  Resolution (DPI)
                </label>
                <select
                  className="select-field"
                  value={dpi}
                  onChange={(e) => setDpi(Number(e.target.value))}
                >
                  <option value={150}>150 DPI (Draft)</option>
                  <option value={200}>200 DPI (Standard)</option>
                  <option value={300}>300 DPI (Print Quality)</option>
                </select>
              </div>
              <div>
                <label className="sidebar-label" style={{ display: 'block', marginBottom: 6 }}>
                  Bleed Margin
                </label>
                <select
                  className="select-field"
                  value={bleedMm}
                  onChange={(e) => setBleedMm(Number(e.target.value))}
                >
                  <option value={0}>No bleed</option>
                  <option value={3}>3mm (Standard)</option>
                  <option value={5}>5mm (Extra)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="sidebar-label" style={{ display: 'block', marginBottom: 6 }}>
                Page Count: {pageCount}
              </label>
              <input
                type="range"
                min={4}
                max={100}
                step={2}
                value={pageCount}
                onChange={(e) => setPageCount(Number(e.target.value))}
                style={{ width: '100%' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>
                <span>4 pages</span><span>100 pages</span>
              </div>
            </div>

            {/* Summary */}
            <div
              style={{
                background: 'var(--bg-secondary)',
                borderRadius: 8,
                padding: 12,
                fontSize: 12,
                color: 'var(--text-secondary)',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 6,
              }}
            >
              {[
                ['Album', name],
                ['Category', CATEGORY_NAMES[category]],
                ['Size', isCustomSize ? `${customW}" × ${customH}"` : ALBUM_SIZE_PRESETS[selectedPreset].label],
                ['DPI', `${dpi} DPI`],
                ['Pages', pageCount.toString()],
                ['Print px', `${inchesToPixels(isCustomSize ? customW : ALBUM_SIZE_PRESETS[selectedPreset].widthInches, dpi)} × ${inchesToPixels(isCustomSize ? customH : ALBUM_SIZE_PRESETS[selectedPreset].heightInches, dpi)}`],
              ].map(([label, val]) => (
                <div key={label}>
                  <span style={{ color: 'var(--text-muted)' }}>{label}: </span>
                  <strong>{val}</strong>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24, gap: 10 }}>
          <button className="btn-secondary" onClick={step === 1 ? onClose : () => setStep(1)}>
            {step === 1 ? 'Cancel' : '← Back'}
          </button>
          {step === 1 ? (
            <button
              className="btn-primary"
              disabled={!name.trim()}
              onClick={() => setStep(2)}
              style={{ opacity: name.trim() ? 1 : 0.5 }}
            >
              Next →
            </button>
          ) : (
            <button
              className="btn-primary"
              onClick={handleCreate}
              disabled={creating}
              style={{ display: 'flex', alignItems: 'center', gap: 6 }}
            >
              {creating ? <div className="spinner" style={{ width: 14, height: 14 }} /> : <Check size={14} />}
              Create Album
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Project Card ─────────────────────────────────────────────────────────────
function ProjectCard({
  project,
  onOpen,
  onRename,
  onDelete,
  onDuplicate,
}: {
  project: AlbumProject;
  onOpen: () => void;
  onRename: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
}) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div
      style={{
        background: 'var(--bg-panel)',
        borderRadius: 10,
        overflow: 'hidden',
        border: '1px solid var(--border-subtle)',
        cursor: 'pointer',
        transition: 'transform 0.15s, box-shadow 0.15s, border-color 0.15s',
        position: 'relative',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(0,0,0,0.3)';
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-default)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)';
      }}
      onClick={onOpen}
    >
      {/* Thumbnail */}
      <div
        style={{
          height: 120,
          background: CATEGORY_GRADIENTS[project.category] || CATEGORY_GRADIENTS.custom,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {project.thumbnail ? (
          <img src={project.thumbnail} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={project.name} />
        ) : (
          <>
            <BookOpen size={36} color="rgba(255,255,255,0.3)" />
            <div
              style={{
                position: 'absolute',
                top: 8,
                right: 8,
                background: 'rgba(0,0,0,0.5)',
                borderRadius: 12,
                padding: '2px 8px',
                fontSize: 10,
                color: 'rgba(255,255,255,0.8)',
              }}
            >
              {project.pages?.length || 0} pages
            </div>
          </>
        )}
        {/* Category icon */}
        <div
          style={{
            position: 'absolute',
            bottom: 8,
            left: 8,
            fontSize: 18,
          }}
        >
          {CATEGORY_ICONS[project.category]}
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: '10px 12px 12px' }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: 4 }}>
          {project.name}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-muted)' }}>
          <span
            style={{
              background: 'var(--accent-muted)',
              color: 'var(--accent-primary)',
              borderRadius: 3,
              padding: '1px 5px',
              fontSize: 9,
              fontWeight: 600,
            }}
          >
            {CATEGORY_NAMES[project.category] || project.category}
          </span>
          <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 3 }}>
            <Clock size={10} /> {formatDate(project.updatedAt)}
          </span>
        </div>
        {project.clientName && (
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
            👤 {project.clientName}
          </div>
        )}
      </div>

      {/* More button */}
      <button
        style={{
          position: 'absolute',
          top: 8,
          left: 8,
          background: 'rgba(0,0,0,0.5)',
          border: 'none',
          borderRadius: 4,
          padding: 4,
          cursor: 'pointer',
          color: '#fff',
          display: 'flex',
        }}
        onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
      >
        <MoreVertical size={14} />
      </button>

      {showMenu && (
        <div
          className="context-menu"
          style={{ position: 'absolute', top: 32, left: 8, zIndex: 100 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="context-menu-item" onClick={() => { onOpen(); setShowMenu(false); }}>
            <Folder size={12} /> Open
          </button>
          <button className="context-menu-item" onClick={() => { onRename(); setShowMenu(false); }}>
            <Edit2 size={12} /> Rename
          </button>
          <button className="context-menu-item" onClick={() => { onDuplicate(); setShowMenu(false); }}>
            <Copy size={12} /> Duplicate
          </button>
          <div className="context-menu-separator" />
          <button className="context-menu-item danger" onClick={() => { onDelete(); setShowMenu(false); }}>
            <Trash2 size={12} /> Delete
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function Dashboard() {
  const navigate = useNavigate();
  const projectStore = useProjectStore();
  const editorStore = useEditorStore();
  const historyStore = useHistoryStore();
  const { recentProjects, loadRecentProjects, deleteProject } = projectStore;

  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preSelectedTemplate, setPreSelectedTemplate] = useState<AlbumTemplate | null>(null);
  const [templateCategory, setTemplateCategory] = useState<AlbumCategory | 'all'>('all');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [renameTarget, setRenameTarget] = useState<AlbumProject | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const importProjectRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadRecentProjects();
  }, []);

  const allTemplates = useMemo(() => getAllTemplates(), [showCreate]);

  const filteredProjects = useMemo(() => {
    if (!search.trim()) return recentProjects;
    const q = search.toLowerCase();
    return recentProjects.filter(
      (p) => p.name.toLowerCase().includes(q) || (p.clientName || '').toLowerCase().includes(q)
    );
  }, [recentProjects, search]);

  const displayedTemplates = useMemo(() => {
    if (templateCategory === 'all') return allTemplates.slice(0, 36);
    return allTemplates.filter((t) => t.category === templateCategory);
  }, [templateCategory, allTemplates]);

  const handleImportProject = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as AlbumProject;
      if (parsed && parsed.name && Array.isArray(parsed.pages)) {
        const imported: AlbumProject = {
          ...parsed,
          id: generateId(),
          updatedAt: new Date().toISOString(),
        };
        localStorage.setItem(`albumcraft_project_${imported.id}`, JSON.stringify(imported));
        const recentRaw = localStorage.getItem('albumcraft_recent_projects');
        const recent: AlbumProject[] = recentRaw ? JSON.parse(recentRaw) : [];
        localStorage.setItem('albumcraft_recent_projects', JSON.stringify([imported, ...recent].slice(0, 20)));
        loadRecentProjects();
        openProject(imported);
      } else {
        window.alert('Invalid .albumcraft project file.');
      }
    } catch {
      window.alert('Could not read project file.');
    }
    e.target.value = '';
  };

  const handleConfirmRename = () => {
    if (!renameTarget || !renameValue.trim()) return;
    const loaded = loadProjectById(renameTarget.id) || renameTarget;
    const updated: AlbumProject = {
      ...loaded,
      name: renameValue.trim(),
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(`albumcraft_project_${updated.id}`, JSON.stringify(updated));
    const recentRaw = localStorage.getItem('albumcraft_recent_projects');
    const recent: AlbumProject[] = recentRaw ? JSON.parse(recentRaw) : [];
    const nextRecent = recent.map((p) => (p.id === updated.id ? { ...p, name: updated.name, updatedAt: updated.updatedAt } : p));
    localStorage.setItem('albumcraft_recent_projects', JSON.stringify(nextRecent));
    loadRecentProjects();
    setRenameTarget(null);
  };

  const openProject = useCallback(async (project: AlbumProject) => {
    const fromIdb = await fetchProjectById(project.id);
    let proj = fromIdb || loadProjectById(project.id) || project;

    const recovery = await getRecoverySnapshot(project.id);
    if (recovery && new Date(recovery.savedAt).getTime() > new Date(proj.updatedAt).getTime()) {
      const useRecovery = window.confirm(
        `An unsaved recovery snapshot from ${new Date(recovery.savedAt).toLocaleString()} was found for "${proj.name}". Recover unsaved changes?`
      );
      if (useRecovery) {
        proj = recovery.project;
      } else {
        void clearRecoverySnapshot(project.id);
      }
    }

    projectStore.loadProject(proj);
    if (proj.pages.length > 0) {
      editorStore.setCurrentPage(proj.pages[0]);
      historyStore.clearHistory();
      historyStore.pushHistory(proj.pages[0], 'Open project');
    }
    navigate(`/editor/${proj.id}`);
  }, [projectStore, editorStore, historyStore, navigate]);

  const handleProjectCreated = useCallback((project: AlbumProject) => {
    setShowCreate(false);
    if (project.pages.length > 0) {
      editorStore.setCurrentPage(project.pages[0]);
      historyStore.clearHistory();
      historyStore.pushHistory(project.pages[0], 'Create project');
    }
    navigate(`/editor/${project.id}`);
  }, [editorStore, historyStore, navigate]);

  const handleDuplicate = useCallback((project: AlbumProject) => {
    const loaded = loadProjectById(project.id);
    const src = loaded || project;
    const copy: AlbumProject = {
      ...src,
      id: generateId(),
      name: src.name + ' (Copy)',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      thumbnail: undefined,
      pages: src.pages.map((p) => ({
        ...p,
        id: generateId(),
        elements: p.elements.map((el) => ({ ...el, id: generateId() })),
      })),
    };
    localStorage.setItem(`albumcraft_project_${copy.id}`, JSON.stringify(copy));
    loadRecentProjects();
  }, [loadRecentProjects]);

  const totalPages = useMemo(() =>
    recentProjects.reduce((sum, p) => sum + (p.pages?.length || 0), 0),
    [recentProjects]
  );

  const categories = Object.keys(CATEGORY_NAMES) as AlbumCategory[];

  return (
    <div
      style={{
        height: '100vh',
        background: 'var(--bg-primary)',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header */}
      <header
        style={{
          background: 'var(--bg-panel)',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '14px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          position: 'sticky',
          top: 0,
          zIndex: 100,
          flexShrink: 0,
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginRight: 16 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: 'linear-gradient(135deg, #1a1008, #3d2a0a)',
              border: '1px solid var(--accent-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Camera size={18} color="var(--accent-primary)" />
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1 }}>
              AlbumCraft
            </div>
            <div style={{ fontSize: 10, color: 'var(--accent-primary)', fontWeight: 600, letterSpacing: '0.1em', lineHeight: 1 }}>
              STUDIO
            </div>
          </div>
        </div>

        {/* Search */}
        <div style={{ position: 'relative', flex: 1, maxWidth: 400 }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            className="input-field"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: 32 }}
          />
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <button
            className="btn-secondary"
            onClick={() => importProjectRef.current?.click()}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}
            title="Import .albumcraft.json project"
          >
            <Upload size={14} /> Import Project
          </button>
          <input
            ref={importProjectRef}
            type="file"
            accept=".json,.albumcraft"
            style={{ display: 'none' }}
            onChange={handleImportProject}
          />
          <button
            className="btn-ghost"
            onClick={() => setShowSettings(true)}
            title="Studio Settings"
          >
            <Settings size={18} />
          </button>
          <button
            className="btn-primary"
            onClick={() => setShowCreate(true)}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <Plus size={15} /> Create New Album
          </button>
        </div>
      </header>

      <div style={{ padding: '24px 24px 48px', flex: 1 }}>
        {/* Stats bar */}
        <div
          style={{
            display: 'flex',
            gap: 24,
            padding: '14px 20px',
            background: 'var(--bg-panel)',
            borderRadius: 10,
            border: '1px solid var(--border-subtle)',
            marginBottom: 28,
          }}
        >
          {[
            { icon: <Folder size={16} color="var(--accent-primary)" />, value: recentProjects.length, label: 'Projects' },
            { icon: <BookOpen size={16} color="var(--accent-primary)" />, value: totalPages, label: 'Total Pages' },
            { icon: <HardDrive size={16} color="var(--accent-primary)" />, value: `${(JSON.stringify(recentProjects).length / 1024).toFixed(0)} KB`, label: 'Storage Used' },
          ].map((stat) => (
            <React.Fragment key={stat.label}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {stat.icon}
                <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}>{stat.value}</span>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{stat.label}</span>
              </div>
              <div style={{ width: 1, background: 'var(--border-subtle)' }} />
            </React.Fragment>
          )).flatMap((el, i, arr) => i < arr.length - 1 ? [el] : [el])}
        </div>

        {/* Recent Projects */}
        <section style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16, gap: 10 }}>
            <Clock size={16} color="var(--accent-primary)" />
            <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>Recent Projects</h2>
            <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 4 }}>
              ({filteredProjects.length})
            </span>
          </div>

          {filteredProjects.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '48px 24px',
                background: 'var(--bg-panel)',
                borderRadius: 12,
                border: '1px dashed var(--border-default)',
              }}
            >
              <Folder size={48} color="rgba(201,168,76,0.3)" style={{ marginBottom: 12 }} />
              <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>
                {search ? 'No projects found' : 'No projects yet'}
              </h3>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>
                {search ? `No projects matching "${search}"` : 'Create your first album to get started'}
              </p>
              {!search && (
                <button className="btn-primary" onClick={() => setShowCreate(true)}>
                  <Plus size={14} style={{ marginRight: 6 }} /> Create New Album
                </button>
              )}
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: 16,
              }}
            >
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={() => openProject(project)}
                  onRename={() => { setRenameTarget(project); setRenameValue(project.name); }}
                  onDelete={() => setDeleteConfirm(project.id)}
                  onDuplicate={() => handleDuplicate(project)}
                />
              ))}
              {/* New album card */}
              <button
                onClick={() => setShowCreate(true)}
                style={{
                  background: 'transparent',
                  border: '1.5px dashed var(--border-default)',
                  borderRadius: 10,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  padding: '24px',
                  color: 'var(--text-muted)',
                  transition: 'border-color 0.15s, color 0.15s',
                  minHeight: 180,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget).style.borderColor = 'var(--accent-primary)';
                  (e.currentTarget).style.color = 'var(--accent-primary)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget).style.borderColor = 'var(--border-default)';
                  (e.currentTarget).style.color = 'var(--text-muted)';
                }}
              >
                <Plus size={28} />
                <span style={{ fontSize: 13, fontWeight: 500 }}>New Album</span>
              </button>
            </div>
          )}
        </section>

        {/* Template Library */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16, gap: 10, flexWrap: 'wrap' }}>
            <Grid3X3 size={16} color="var(--accent-primary)" />
            <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>Template Library</h2>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>({allTemplates.length} templates)</span>
            <div style={{ display: 'flex', gap: 4, marginLeft: 'auto', flexWrap: 'wrap' }}>
              <button
                onClick={() => setTemplateCategory('all')}
                style={{
                  padding: '3px 10px', borderRadius: 20, fontSize: 11, cursor: 'pointer',
                  border: `1px solid ${templateCategory === 'all' ? 'var(--accent-primary)' : 'var(--border-default)'}`,
                  background: templateCategory === 'all' ? 'var(--accent-muted)' : 'transparent',
                  color: templateCategory === 'all' ? 'var(--accent-primary)' : 'var(--text-muted)',
                }}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setTemplateCategory(cat)}
                  style={{
                    padding: '3px 10px', borderRadius: 20, fontSize: 11, cursor: 'pointer',
                    border: `1px solid ${templateCategory === cat ? 'var(--accent-primary)' : 'var(--border-default)'}`,
                    background: templateCategory === cat ? 'var(--accent-muted)' : 'transparent',
                    color: templateCategory === cat ? 'var(--accent-primary)' : 'var(--text-muted)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {CATEGORY_NAMES[cat]}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
              gap: 12,
            }}
          >
            {displayedTemplates.map((template) => (
              <div
                key={template.id}
                className="template-card"
                onClick={() => { setPreSelectedTemplate(template); setShowCreate(true); }}
              >
                <div
                  style={{
                    background: template.previewColor,
                    aspectRatio: '3/2',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {template.photoSlots.map((slot) => (
                    <div
                      key={slot.id}
                      style={{
                        position: 'absolute',
                        left: `${slot.x}%`, top: `${slot.y}%`,
                        width: `${slot.width}%`, height: `${slot.height}%`,
                        background: 'rgba(255,255,255,0.1)',
                        border: '1px solid rgba(201,168,76,0.3)',
                        borderRadius: `${(slot.cornerRadius || 0) / 10}%`,
                      }}
                    />
                  ))}
                </div>
                <div style={{ padding: '6px 8px 8px' }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {template.name}
                  </div>
                  <div style={{ display: 'flex', gap: 4, marginTop: 3 }}>
                    <span style={{ fontSize: 9, color: 'var(--accent-primary)', background: 'var(--accent-muted)', borderRadius: 3, padding: '1px 5px', fontWeight: 600, textTransform: 'uppercase' }}>
                      {template.style}
                    </span>
                    <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>
                      {template.photoCount} 📷
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Create Modal */}
      {showCreate && (
        <CreateAlbumModal
          onClose={() => { setShowCreate(false); setPreSelectedTemplate(null); }}
          onCreated={handleProjectCreated}
          preSelectedTemplate={preSelectedTemplate}
        />
      )}

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal-box" style={{ maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Delete Project?</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 24 }}>
              This action cannot be undone. All project data will be permanently deleted.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button className="btn-secondary" onClick={() => setDeleteConfirm(null)}>Cancel</button>
              <button
                style={{ background: 'var(--danger)', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 16px', cursor: 'pointer', fontWeight: 600 }}
                onClick={() => { deleteProject(deleteConfirm); loadRecentProjects(); setDeleteConfirm(null); }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rename Modal */}
      {renameTarget && (
        <div className="modal-overlay" onClick={() => setRenameTarget(null)}>
          <div className="modal-box" style={{ maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Rename Album</h2>
            <input
              className="input-field"
              value={renameValue}
              onChange={(e) => setRenameValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleConfirmRename()}
              autoFocus
            />
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 20 }}>
              <button className="btn-secondary" onClick={() => setRenameTarget(null)}>Cancel</button>
              <button className="btn-primary" onClick={handleConfirmRename}>Save Name</button>
            </div>
          </div>
        </div>
      )}

      {/* Studio Settings Modal */}
      {showSettings && (
        <div className="modal-overlay" onClick={() => setShowSettings(false)}>
          <div className="modal-box" style={{ maxWidth: 480 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <h2 style={{ fontSize: 18, fontWeight: 600 }}>Studio Preferences</h2>
              <button className="btn-ghost" onClick={() => setShowSettings(false)}><X size={18} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13, color: 'var(--text-secondary)' }}>
              <div style={{ background: 'var(--bg-secondary)', padding: 12, borderRadius: 8 }}>
                <strong>Privacy & Offline Mode:</strong> 100% local-first. Zero telemetry, zero cloud uploads, and all projects are stored locally on your machine.
              </div>
              <div style={{ background: 'var(--bg-secondary)', padding: 12, borderRadius: 8 }}>
                <strong>Autosave & Recovery:</strong> Active every 30 seconds while editing. Unsaved changes prompt before closing.
              </div>
              <div style={{ background: 'var(--bg-secondary)', padding: 12, borderRadius: 8 }}>
                <strong>Color Management:</strong> Designs are authored in sRGB. Export at 300 DPI PDF/JPEG with 3mm bleed for commercial print labs.
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 20 }}>
              <button className="btn-primary" onClick={() => setShowSettings(false)}>Done</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
