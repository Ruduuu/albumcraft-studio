import React, { useState, useRef } from 'react';
import { useEditorStore } from '../../../../store/editorStore';
import { useHistoryStore } from '../../../../store/historyStore';
import { Upload, FolderPlus, Trash2, Sparkles } from 'lucide-react';
import { generateId } from '../../../../utils/helpers';

interface VectorAsset {
  id: string;
  name: string;
  category: 'ornament' | 'floral' | 'indian' | 'divider';
  svg: string;
  width: number;
  height: number;
}

interface CustomAsset {
  id: string;
  name: string;
  folder: string;
  dataUrl: string;
}

const CUSTOM_ASSETS_KEY = 'albumcraft_custom_assets';

function loadCustomAssets(): CustomAsset[] {
  try {
    const raw = localStorage.getItem(CUSTOM_ASSETS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

const BUILTIN_ELEMENTS: VectorAsset[] = [
  {
    id: 'orn-corner-gold',
    name: 'Gold Corner Flourish',
    category: 'ornament',
    width: 180,
    height: 180,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M10 110 L10 20 Q10 10 20 10 L110 10 M22 110 L22 30 Q22 22 30 22 L110 22 M10 45 C30 45 45 30 45 10" fill="none" stroke="#c9a84c" stroke-width="3" stroke-linecap="round"/><circle cx="22" cy="22" r="4" fill="#c9a84c"/></svg>`,
  },
  {
    id: 'orn-mandala',
    name: 'Traditional Mandala',
    category: 'indian',
    width: 220,
    height: 220,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><g fill="none" stroke="#c9a84c" stroke-width="1.6"><circle cx="60" cy="60" r="48"/><circle cx="60" cy="60" r="36" stroke-dasharray="4 3"/><circle cx="60" cy="60" r="22"/><circle cx="60" cy="60" r="8" fill="#c9a84c" fill-opacity="0.3"/><path d="M60 12 L68 35 L60 45 L52 35 Z M60 108 L68 85 L60 75 L52 85 Z M12 60 L35 52 L45 60 L35 68 Z M108 60 L85 52 L75 60 L85 68 Z M26 26 L46 38 L46 46 L38 46 Z M94 26 L74 38 L74 46 L82 46 Z M26 94 L46 82 L46 74 L38 74 Z M94 94 L74 82 L74 74 L82 74 Z"/></g></svg>`,
  },
  {
    id: 'orn-lotus',
    name: 'Sacred Lotus',
    category: 'indian',
    width: 200,
    height: 140,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 100"><g fill="#c9a84c" fill-opacity="0.25" stroke="#c9a84c" stroke-width="2"><path d="M70 12 C82 32 82 58 70 74 C58 58 58 32 70 12 Z"/><path d="M70 74 C50 64 38 44 38 24 C54 32 64 52 70 74 Z"/><path d="M70 74 C90 64 102 44 102 24 C86 32 76 52 70 74 Z"/><path d="M70 74 C44 74 22 60 14 42 C34 44 54 58 70 74 Z"/><path d="M70 74 C96 74 118 60 126 42 C106 44 86 58 70 74 Z"/><path d="M35 84 Q70 74 105 84" fill="none"/></g></svg>`,
  },
  {
    id: 'orn-diya',
    name: 'Festive Diya Lamp',
    category: 'indian',
    width: 160,
    height: 160,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M60 18 C72 34 72 48 60 54 C48 48 48 34 60 18 Z" fill="#ffb300" stroke="#ff6f00" stroke-width="2"/><path d="M22 64 Q60 96 98 64 Q82 58 60 62 Q38 58 22 64 Z" fill="#8B0000" stroke="#c9a84c" stroke-width="2.5"/><path d="M34 74 Q60 88 86 74" fill="none" stroke="#c9a84c" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'div-royal',
    name: 'Royal Gold Divider',
    category: 'divider',
    width: 340,
    height: 50,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 40"><line x1="10" y1="20" x2="125" y2="20" stroke="#c9a84c" stroke-width="1.8"/><line x1="175" y1="20" x2="290" y2="20" stroke="#c9a84c" stroke-width="1.8"/><polygon points="150,8 164,20 150,32 136,20" fill="none" stroke="#c9a84c" stroke-width="2"/><circle cx="150" cy="20" r="3" fill="#c9a84c"/></svg>`,
  },
  {
    id: 'div-floral',
    name: 'Floral Vine Divider',
    category: 'floral',
    width: 340,
    height: 60,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 50"><path d="M20 25 Q80 10 150 25 Q220 40 280 25" fill="none" stroke="#d4af37" stroke-width="2"/><circle cx="150" cy="25" r="5" fill="#d4af37"/><path d="M90 19 C96 10 108 12 104 20 Z M210 31 C204 40 192 38 196 30 Z" fill="#d4af37" fill-opacity="0.7"/></svg>`,
  },
  {
    id: 'flr-wreath',
    name: 'Golden Wreath',
    category: 'floral',
    width: 220,
    height: 220,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="44" fill="none" stroke="#c9a84c" stroke-width="1.5" stroke-dasharray="6 4"/><circle cx="60" cy="60" r="39" fill="none" stroke="#c9a84c" stroke-width="1"/><path d="M60 12 C66 20 66 26 60 28 C54 26 54 20 60 12 Z M60 108 C66 100 66 94 60 92 C54 94 54 100 60 108 Z M12 60 C20 54 26 54 28 60 C26 66 20 66 12 60 Z M108 60 C100 54 94 54 92 60 C94 66 100 66 108 60 Z" fill="#c9a84c"/></svg>`,
  },
  {
    id: 'orn-paisley',
    name: 'Paisley Motif',
    category: 'indian',
    width: 150,
    height: 180,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120"><path d="M52 14 C78 14 86 42 78 72 C70 98 44 108 28 96 C12 84 18 58 34 48 C48 40 50 28 44 18 C46 15 49 14 52 14 Z" fill="#c9a84c" fill-opacity="0.2" stroke="#c9a84c" stroke-width="2.5"/><circle cx="48" cy="70" r="9" fill="none" stroke="#c9a84c" stroke-width="1.8"/></svg>`,
  },
  {
    id: 'orn-arch',
    name: 'Mughal Arch Frame',
    category: 'indian',
    width: 240,
    height: 300,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 200"><path d="M16 190 L16 86 Q16 42 80 14 Q144 42 144 86 L144 190 Z" fill="none" stroke="#c9a84c" stroke-width="3"/><path d="M24 182 L24 90 Q24 50 80 24 Q136 50 136 90 L136 182 Z" fill="none" stroke="#c9a84c" stroke-width="1.2"/></svg>`,
  },
  {
    id: 'orn-garland',
    name: 'Marigold Toran',
    category: 'indian',
    width: 340,
    height: 90,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 80"><path d="M10 12 Q85 56 160 16 Q235 56 310 12" fill="none" stroke="#2e7d32" stroke-width="3"/><circle cx="45" cy="29" r="9" fill="#ff9800"/><circle cx="85" cy="36" r="10" fill="#ffb300"/><circle cx="125" cy="28" r="9" fill="#ff9800"/><circle cx="160" cy="18" r="11" fill="#e65100"/><circle cx="195" cy="28" r="9" fill="#ff9800"/><circle cx="235" cy="36" r="10" fill="#ffb300"/><circle cx="275" cy="29" r="9" fill="#ff9800"/></svg>`,
  },
];

export default function ElementsPanel() {
  const editorStore = useEditorStore();
  const historyStore = useHistoryStore();
  const [filterCat, setFilterCat] = useState<string>('all');
  const [customAssets, setCustomAssets] = useState<CustomAsset[]>(() => loadCustomAssets());
  const [activeFolder, setActiveFolder] = useState<string>('General');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addSvgElement = (name: string, svg: string, width: number, height: number) => {
    const dataUrl = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    const id = editorStore.addImageElement(dataUrl, 140, 140, width, height);
    editorStore.updateElement(id, { name });
    if (editorStore.currentPageData) {
      historyStore.pushHistory(editorStore.currentPageData, `Add element: ${name}`);
    }
  };

  const handleImportCustomAssets = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const added: CustomAsset[] = [];
    for (const file of files) {
      const dataUrl = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = (ev) => resolve((ev.target?.result as string) || '');
        reader.readAsDataURL(file);
      });
      if (dataUrl) {
        added.push({
          id: generateId(),
          name: file.name.replace(/\.[^.]+$/, ''),
          folder: activeFolder,
          dataUrl,
        });
      }
    }
    const updated = [...added, ...customAssets];
    setCustomAssets(updated);
    localStorage.setItem(CUSTOM_ASSETS_KEY, JSON.stringify(updated));
    e.target.value = '';
  };

  const removeCustomAsset = (id: string) => {
    const updated = customAssets.filter((a) => a.id !== id);
    setCustomAssets(updated);
    localStorage.setItem(CUSTOM_ASSETS_KEY, JSON.stringify(updated));
  };

  const folders = Array.from(new Set(['General', 'Wedding', 'Traditional', ...customAssets.map((a) => a.folder)]));
  const filteredBuiltins =
    filterCat === 'all' ? BUILTIN_ELEMENTS : BUILTIN_ELEMENTS.filter((e) => e.category === filterCat);

  return (
    <div style={{ padding: 10, overflowY: 'auto', height: '100%' }}>
      <div className="sidebar-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <Sparkles size={12} color="var(--accent-primary)" /> Decorative Elements
      </div>

      {/* Category Filter */}
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 10 }}>
        {[
          { id: 'all', label: 'All' },
          { id: 'indian', label: 'Indian' },
          { id: 'ornament', label: 'Ornaments' },
          { id: 'floral', label: 'Floral' },
          { id: 'divider', label: 'Dividers' },
        ].map((c) => (
          <button
            key={c.id}
            onClick={() => setFilterCat(c.id)}
            style={{
              padding: '3px 8px',
              borderRadius: 12,
              fontSize: 10,
              cursor: 'pointer',
              border: `1px solid ${filterCat === c.id ? 'var(--accent-primary)' : 'var(--border-default)'}`,
              background: filterCat === c.id ? 'var(--accent-muted)' : 'transparent',
              color: filterCat === c.id ? 'var(--accent-primary)' : 'var(--text-muted)',
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Built-in vector elements */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 16 }}>
        {filteredBuiltins.map((el) => (
          <button
            key={el.id}
            onClick={() => addSvgElement(el.name, el.svg, el.width, el.height)}
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-default)',
              borderRadius: 6,
              padding: 8,
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
            }}
            title={`Add ${el.name}`}
          >
            <img
              src={`data:image/svg+xml,${encodeURIComponent(el.svg)}`}
              alt={el.name}
              style={{ width: 64, height: 48, objectFit: 'contain' }}
            />
            <span style={{ fontSize: 10, color: 'var(--text-secondary)', textAlign: 'center' }}>
              {el.name}
            </span>
          </button>
        ))}
      </div>

      {/* Custom Assets Library */}
      <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 12 }}>
        <div className="sidebar-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Custom Assets</span>
          <button
            className="btn-ghost"
            style={{ padding: '2px 6px', fontSize: 10 }}
            onClick={() => {
              const name = window.prompt('New folder name:');
              if (name?.trim()) setActiveFolder(name.trim());
            }}
          >
            <FolderPlus size={12} /> Folder
          </button>
        </div>

        <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
          <select
            className="select-field"
            value={activeFolder}
            onChange={(e) => setActiveFolder(e.target.value)}
            style={{ fontSize: 11 }}
          >
            {folders.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
          <button
            className="btn-primary"
            style={{ padding: '6px 10px', fontSize: 11, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 4 }}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={12} /> Import
          </button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/png,image/svg+xml,image/webp,image/jpeg"
            style={{ display: 'none' }}
            onChange={handleImportCustomAssets}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          {customAssets
            .filter((a) => a.folder === activeFolder)
            .map((asset) => (
              <div
                key={asset.id}
                style={{
                  position: 'relative',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-default)',
                  borderRadius: 6,
                  padding: 6,
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
                onClick={() => {
                  const id = editorStore.addImageElement(asset.dataUrl, 120, 120, 200, 200);
                  editorStore.updateElement(id, { name: asset.name });
                }}
              >
                <img
                  src={asset.dataUrl}
                  alt={asset.name}
                  style={{ width: '100%', height: 52, objectFit: 'contain' }}
                />
                <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {asset.name}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeCustomAsset(asset.id);
                  }}
                  style={{
                    position: 'absolute',
                    top: 3,
                    right: 3,
                    background: 'rgba(0,0,0,0.6)',
                    border: 'none',
                    borderRadius: 3,
                    color: '#f44336',
                    cursor: 'pointer',
                    padding: 2,
                  }}
                  title="Remove asset"
                >
                  <Trash2 size={10} />
                </button>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
