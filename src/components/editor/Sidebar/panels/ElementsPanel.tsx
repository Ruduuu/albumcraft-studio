import React, { useState, useRef, useMemo } from 'react';
import { useEditorStore } from '../../../../store/editorStore';
import { useHistoryStore } from '../../../../store/historyStore';
import { Upload, FolderPlus, Trash2, Sparkles, Search, X } from 'lucide-react';
import { generateId } from '../../../../utils/helpers';
import { searchAssets, svgToDataUrl, type AssetCategory } from '../../../../assets/assetLibrary';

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

const ASSET_CATEGORIES: Array<{ id: AssetCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'indian', label: 'Indian' },
  { id: 'floral', label: 'Floral' },
  { id: 'wedding', label: 'Wedding' },
  { id: 'frames', label: 'Frames' },
  { id: 'birthday', label: 'Birthday' },
  { id: 'baby', label: 'Baby' },
  { id: 'brushes', label: 'Brushes' },
  { id: 'dividers', label: 'Dividers' },
  { id: 'badges', label: 'Badges' },
];

export default function ElementsPanel() {
  const editorStore = useEditorStore();
  const historyStore = useHistoryStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCat, setFilterCat] = useState<AssetCategory | 'all'>('all');
  const [customAssets, setCustomAssets] = useState<CustomAsset[]>(() => loadCustomAssets());
  const [activeFolder, setActiveFolder] = useState<string>('General');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredBuiltins = useMemo(
    () => searchAssets(searchQuery, filterCat),
    [searchQuery, filterCat]
  );

  const filteredCustom = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return customAssets.filter(
      (a) => a.folder === activeFolder && (!q || a.name.toLowerCase().includes(q))
    );
  }, [customAssets, activeFolder, searchQuery]);

  const addSvgElement = (name: string, svg: string, width: number, height: number) => {
    const dataUrl = svgToDataUrl(svg);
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

  const folders = Array.from(
    new Set(['General', 'Wedding', 'Traditional', 'Floral', ...customAssets.map((a) => a.folder)])
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Search Bar */}
      <div style={{ padding: '8px 10px', borderBottom: '1px solid var(--border-subtle)', flexShrink: 0 }}>
        <div style={{ position: 'relative' }}>
          <Search
            size={13}
            style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
          />
          <input
            className="input-field"
            placeholder="Search mandala, floral, gold, birthday..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ paddingLeft: 28, paddingRight: searchQuery ? 26 : 10, fontSize: 12 }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              style={{
                position: 'absolute',
                right: 6,
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
              }}
            >
              <X size={12} />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter */}
      <div
        style={{
          display: 'flex',
          gap: 4,
          padding: '6px 8px',
          overflowX: 'auto',
          flexShrink: 0,
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        {ASSET_CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setFilterCat(c.id)}
            style={{
              flexShrink: 0,
              padding: '3px 8px',
              borderRadius: 12,
              fontSize: 10,
              cursor: 'pointer',
              border: `1px solid ${filterCat === c.id ? 'var(--accent-primary)' : 'var(--border-default)'}`,
              background: filterCat === c.id ? 'var(--accent-muted)' : 'transparent',
              color: filterCat === c.id ? 'var(--accent-primary)' : 'var(--text-muted)',
              whiteSpace: 'nowrap',
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: 10 }}>
        <div className="sidebar-label" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <Sparkles size={12} color="var(--accent-primary)" /> Vector Assets
          </span>
          <span>{filteredBuiltins.length}</span>
        </div>

        {/* Built-in vector elements */}
        {filteredBuiltins.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '16px 8px', fontSize: 11, color: 'var(--text-muted)' }}>
            No assets match "{searchQuery}". Try the AI Creator tab to generate one from your prompt!
          </div>
        ) : (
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
                  src={svgToDataUrl(el.svg)}
                  alt={el.name}
                  style={{ width: 64, height: 48, objectFit: 'contain' }}
                />
                <span style={{ fontSize: 10, color: 'var(--text-secondary)', textAlign: 'center', lineHeight: 1.2 }}>
                  {el.name}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Custom Assets Library */}
        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 12 }}>
          <div className="sidebar-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>My Imported Assets</span>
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
            {filteredCustom.map((asset) => (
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
    </div>
  );
}
