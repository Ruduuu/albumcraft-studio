import { useState, useMemo } from 'react';
import { useEditorStore } from '../../../../store/editorStore';
import { useHistoryStore } from '../../../../store/historyStore';
import { Search, X } from 'lucide-react';
import { ALL_ASSETS, svgToDataUrl } from '../../../../assets/assetLibrary';

export default function StickersPanel() {
  const editorStore = useEditorStore();
  const historyStore = useHistoryStore();
  const [cat, setCat] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const stickerAssets = useMemo(() => {
    const eligible = ALL_ASSETS.filter((a) =>
      ['badges', 'wedding', 'birthday', 'baby', 'indian'].includes(a.category)
    );
    const q = searchQuery.trim().toLowerCase();
    return eligible.filter((s) => {
      const catOk = cat === 'all' || s.category === cat;
      if (!catOk) return false;
      if (!q) return true;
      return s.name.toLowerCase().includes(q) || s.tags.some((t) => t.toLowerCase().includes(q));
    });
  }, [cat, searchQuery]);

  const addSticker = (name: string, svg: string, width: number, height: number) => {
    const id = editorStore.addImageElement(svgToDataUrl(svg), 160, 160, width, height);
    editorStore.updateElement(id, { name });
    if (editorStore.currentPageData) {
      historyStore.pushHistory(editorStore.currentPageData, `Add sticker: ${name}`);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <div style={{ padding: '8px 10px', borderBottom: '1px solid var(--border-subtle)', flexShrink: 0 }}>
        <div style={{ position: 'relative' }}>
          <Search
            size={13}
            style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
          />
          <input
            className="input-field"
            placeholder="Search stickers & badges..."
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

      <div style={{ padding: 10, overflowY: 'auto', flex: 1 }}>
        <div className="sidebar-label">Stickers & Celebration Badges ({stickerAssets.length})</div>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 10 }}>
          {['all', 'badges', 'wedding', 'indian', 'birthday', 'baby'].map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              style={{
                padding: '3px 8px',
                borderRadius: 12,
                fontSize: 10,
                cursor: 'pointer',
                textTransform: 'capitalize',
                border: `1px solid ${cat === c ? 'var(--accent-primary)' : 'var(--border-default)'}`,
                background: cat === c ? 'var(--accent-muted)' : 'transparent',
                color: cat === c ? 'var(--accent-primary)' : 'var(--text-muted)',
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {stickerAssets.map((stk) => (
            <button
              key={stk.id}
              onClick={() => addSticker(stk.name, stk.svg, stk.width, stk.height)}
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
            >
              <img
                src={svgToDataUrl(stk.svg)}
                alt={stk.name}
                style={{ width: '100%', height: 48, objectFit: 'contain' }}
              />
              <span style={{ fontSize: 10, color: 'var(--text-secondary)', textAlign: 'center', lineHeight: 1.2 }}>
                {stk.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
