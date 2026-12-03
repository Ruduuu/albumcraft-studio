import { useState } from 'react';
import Modal from '../ui/Modal';
import { useProjectStore } from '../../store/projectStore';
import { ALBUM_SIZE_PRESETS, CATEGORY_NAMES, inchesToPixels } from '../../utils/helpers';
import type { AlbumCategory } from '../../types/album';
import { Download, BookmarkPlus } from 'lucide-react';
import { saveCustomTemplate } from '../../templates/index';
import { useEditorStore } from '../../store/editorStore';

interface ProjectSettingsModalProps {
  onClose: () => void;
}

export default function ProjectSettingsModal({ onClose }: ProjectSettingsModalProps) {
  const projectStore = useProjectStore();
  const editorStore = useEditorStore();
  const project = projectStore.currentProject;

  const [name, setName] = useState(project?.name || '');
  const [clientName, setClientName] = useState(project?.clientName || '');
  const [category, setCategory] = useState<AlbumCategory>(project?.category || 'wedding');
  const [widthInches, setWidthInches] = useState(project?.dimensions.widthInches || 12);
  const [heightInches, setHeightInches] = useState(project?.dimensions.heightInches || 8);
  const [dpi, setDpi] = useState(project?.dimensions.dpi || 300);
  const [bleedMm, setBleedMm] = useState(project?.dimensions.bleedMm || 3);
  const [safeMm, setSafeMm] = useState(project?.dimensions.safeMm || 5);
  const [isSpreadMode, setIsSpreadMode] = useState(project?.isSpreadMode || false);
  const [templateSavedMsg, setTemplateSavedMsg] = useState('');

  if (!project) return null;

  const handleSave = () => {
    projectStore.updateProject({
      name: name.trim() || project.name,
      clientName: clientName.trim() || undefined,
      category,
      isSpreadMode,
      dimensions: {
        ...project.dimensions,
        widthInches,
        heightInches,
        dpi,
        bleedMm,
        safeMm,
        orientation: widthInches >= heightInches ? 'landscape' : 'portrait',
      },
    });
    projectStore.saveProject();
    onClose();
  };

  const handleExportProjectJson = () => {
    const blob = new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.name.replace(/[^a-z0-9]/gi, '_')}.albumcraft.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSavePageAsTemplate = () => {
    const page = editorStore.currentPageData;
    if (!page) return;
    const canvasW = inchesToPixels(widthInches, 96);
    const canvasH = inchesToPixels(heightInches, 96);

    const photoSlots = page.elements
      .filter((el) => el.type === 'image')
      .map((el, idx) => ({
        id: `slot-${idx + 1}`,
        x: Math.round((el.transform.x / canvasW) * 100),
        y: Math.round((el.transform.y / canvasH) * 100),
        width: Math.round((el.transform.width / canvasW) * 100),
        height: Math.round((el.transform.height / canvasH) * 100),
        cornerRadius: el.cornerRadius,
        shape: 'rect' as const,
        label: el.name,
      }));

    const textSlots = page.elements
      .filter((el) => el.type === 'text')
      .map((el, idx) => ({
        id: `text-${idx + 1}`,
        x: Math.round((el.transform.x / canvasW) * 100),
        y: Math.round((el.transform.y / canvasH) * 100),
        width: Math.round((el.transform.width / canvasW) * 100),
        height: Math.round((el.transform.height / canvasH) * 100),
        placeholder: el.text,
        fontFamily: el.fontFamily,
        fontSize: el.fontSize,
        fontStyle: el.fontStyle,
        fill: el.fill,
        align: el.align === 'justify' ? ('left' as const) : el.align,
      }));

    const bg = page.elements.find((el) => el.type === 'background');
    const bgFill = bg?.type === 'background' ? bg.fill : '#1a1a1a';

    saveCustomTemplate({
      id: `custom-user-${Date.now()}`,
      name: `${name || 'My'} Template`,
      category,
      style: 'modern',
      photoCount: photoSlots.length || 1,
      photoSlots,
      textSlots,
      background: { fill: bgFill },
      decorations: [],
      tags: ['custom', 'saved', category],
      previewColor: bgFill,
      isSpread: isSpreadMode,
    });

    setTemplateSavedMsg('Current page saved to Template Library!');
  };

  return (
    <Modal
      title="Project & Print Settings"
      onClose={onClose}
      width={560}
      footer={
        <>
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary" onClick={handleSave}>
            Apply Settings
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div>
            <label className="sidebar-label" style={{ display: 'block' }}>Album Name</label>
            <input className="input-field" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="sidebar-label" style={{ display: 'block' }}>Client Name</label>
            <input className="input-field" value={clientName} onChange={(e) => setClientName(e.target.value)} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div>
            <label className="sidebar-label" style={{ display: 'block' }}>Category</label>
            <select
              className="select-field"
              value={category}
              onChange={(e) => setCategory(e.target.value as AlbumCategory)}
            >
              {(Object.keys(CATEGORY_NAMES) as AlbumCategory[]).map((cat) => (
                <option key={cat} value={cat}>{CATEGORY_NAMES[cat]}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="sidebar-label" style={{ display: 'block' }}>Size Preset</label>
            <select
              className="select-field"
              value=""
              onChange={(e) => {
                const idx = Number(e.target.value);
                const preset = ALBUM_SIZE_PRESETS[idx];
                if (preset) {
                  setWidthInches(preset.widthInches);
                  setHeightInches(preset.heightInches);
                  setIsSpreadMode(Boolean(preset.isSpread));
                }
              }}
            >
              <option value="" disabled>Choose preset...</option>
              {ALBUM_SIZE_PRESETS.map((p, i) => (
                <option key={i} value={i}>{p.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          <div>
            <label className="sidebar-label" style={{ display: 'block' }}>Width (in)</label>
            <input
              type="number"
              className="input-field"
              step={0.5}
              min={2}
              max={60}
              value={widthInches}
              onChange={(e) => setWidthInches(Number(e.target.value))}
            />
          </div>
          <div>
            <label className="sidebar-label" style={{ display: 'block' }}>Height (in)</label>
            <input
              type="number"
              className="input-field"
              step={0.5}
              min={2}
              max={60}
              value={heightInches}
              onChange={(e) => setHeightInches(Number(e.target.value))}
            />
          </div>
          <div>
            <label className="sidebar-label" style={{ display: 'block' }}>Target DPI</label>
            <input
              type="number"
              className="input-field"
              min={72}
              max={600}
              value={dpi}
              onChange={(e) => setDpi(Number(e.target.value))}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div>
            <label className="sidebar-label" style={{ display: 'block' }}>Bleed Margin (mm)</label>
            <input
              type="number"
              className="input-field"
              min={0}
              max={20}
              value={bleedMm}
              onChange={(e) => setBleedMm(Number(e.target.value))}
            />
          </div>
          <div>
            <label className="sidebar-label" style={{ display: 'block' }}>Safe Margin (mm)</label>
            <input
              type="number"
              className="input-field"
              min={0}
              max={25}
              value={safeMm}
              onChange={(e) => setSafeMm(Number(e.target.value))}
            />
          </div>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--text-secondary)', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={isSpreadMode}
            onChange={(e) => setIsSpreadMode(e.target.checked)}
          />
          Two-Page Spread Layout (shows center fold / gutter guide)
        </label>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 8, paddingTop: 6, borderTop: '1px solid var(--border-subtle)' }}>
          <button
            className="btn-secondary"
            onClick={handleExportProjectJson}
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 12 }}
          >
            <Download size={13} /> Export .albumcraft File
          </button>
          <button
            className="btn-secondary"
            onClick={handleSavePageAsTemplate}
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 12 }}
          >
            <BookmarkPlus size={13} /> Save Page as Template
          </button>
        </div>

        {templateSavedMsg && (
          <div style={{ fontSize: 12, color: 'var(--success)', textAlign: 'center' }}>
            ✓ {templateSavedMsg}
          </div>
        )}
      </div>
    </Modal>
  );
}
