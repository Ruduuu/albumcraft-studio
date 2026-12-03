import { useState } from 'react';
import { useEditorStore } from '../../../../store/editorStore';
import { useHistoryStore } from '../../../../store/historyStore';

interface StickerDef {
  id: string;
  label: string;
  category: 'wedding' | 'indian' | 'celebration' | 'baby';
  svg: string;
  width: number;
  height: number;
}

const STICKERS: StickerDef[] = [
  {
    id: 'stk-save-date',
    label: 'Save the Date',
    category: 'wedding',
    width: 220,
    height: 90,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 90"><rect x="4" y="4" width="212" height="82" rx="40" fill="#1a1008" stroke="#c9a84c" stroke-width="2.5"/><text x="110" y="52" fill="#c9a84c" font-family="Georgia, serif" font-style="italic" font-size="22" text-anchor="middle">Save the Date</text></svg>`,
  },
  {
    id: 'stk-forever',
    label: 'Forever & Always',
    category: 'wedding',
    width: 220,
    height: 80,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 80"><text x="110" y="48" fill="#c9a84c" font-family="Georgia, serif" font-style="italic" font-size="24" text-anchor="middle">Forever &amp; Always</text><line x1="30" y1="62" x2="190" y2="62" stroke="#c9a84c" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'stk-rings',
    label: 'Wedding Rings',
    category: 'wedding',
    width: 140,
    height: 110,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 110"><circle cx="52" cy="60" r="28" fill="none" stroke="#d4af37" stroke-width="5"/><circle cx="88" cy="60" r="28" fill="none" stroke="#f5d061" stroke-width="5"/><polygon points="88,18 96,28 88,36 80,28" fill="#ffffff" stroke="#d4af37" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'stk-shubh-vivah',
    label: 'Shubh Vivah Badge',
    category: 'indian',
    width: 220,
    height: 90,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 90"><rect x="4" y="4" width="212" height="82" rx="12" fill="#5c0a0a" stroke="#d4af37" stroke-width="3"/><rect x="10" y="10" width="200" height="70" rx="8" fill="none" stroke="#d4af37" stroke-width="1"/><text x="110" y="53" fill="#f5d061" font-family="Georgia, serif" font-weight="bold" font-size="23" text-anchor="middle">SHUBH VIVAH</text></svg>`,
  },
  {
    id: 'stk-haldi',
    label: 'Haldi Ceremony',
    category: 'indian',
    width: 200,
    height: 85,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 85"><rect x="4" y="4" width="192" height="77" rx="38" fill="#ffb300" stroke="#e65100" stroke-width="3"/><text x="100" y="50" fill="#4a1c00" font-family="Georgia, serif" font-weight="bold" font-size="22" text-anchor="middle">HALDI</text></svg>`,
  },
  {
    id: 'stk-mehndi',
    label: 'Mehndi Night',
    category: 'indian',
    width: 200,
    height: 85,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 85"><rect x="4" y="4" width="192" height="77" rx="38" fill="#1b5e20" stroke="#c9a84c" stroke-width="3"/><text x="100" y="50" fill="#f5d061" font-family="Georgia, serif" font-weight="bold" font-size="22" text-anchor="middle">MEHNDI</text></svg>`,
  },
  {
    id: 'stk-sangeet',
    label: 'Sangeet Gala',
    category: 'indian',
    width: 200,
    height: 85,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 85"><rect x="4" y="4" width="192" height="77" rx="38" fill="#3d1b6e" stroke="#f5d061" stroke-width="3"/><text x="100" y="50" fill="#ffffff" font-family="Georgia, serif" font-weight="bold" font-size="22" text-anchor="middle">SANGEET</text></svg>`,
  },
  {
    id: 'stk-heart',
    label: 'Gold Heart',
    category: 'wedding',
    width: 120,
    height: 110,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 110"><path d="M60 98 C25 74 10 52 10 34 C10 18 22 8 36 8 C46 8 55 14 60 22 C65 14 74 8 84 8 C98 8 110 18 110 34 C110 52 95 74 60 98 Z" fill="#c9a84c" stroke="#f5d061" stroke-width="2"/></svg>`,
  },
  {
    id: 'stk-bday',
    label: 'Happy Birthday',
    category: 'celebration',
    width: 220,
    height: 90,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 90"><rect x="4" y="4" width="212" height="82" rx="14" fill="#c0392b" stroke="#f1c40f" stroke-width="3"/><text x="110" y="53" fill="#ffffff" font-family="Georgia, serif" font-weight="bold" font-size="22" text-anchor="middle">Happy Birthday!</text></svg>`,
  },
  {
    id: 'stk-baby',
    label: 'Welcome Baby',
    category: 'baby',
    width: 210,
    height: 85,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 85"><rect x="4" y="4" width="202" height="77" rx="38" fill="#fce4ec" stroke="#ec407a" stroke-width="3"/><text x="105" y="50" fill="#ad1457" font-family="Georgia, serif" font-style="italic" font-size="22" text-anchor="middle">Welcome Little One</text></svg>`,
  },
];

export default function StickersPanel() {
  const editorStore = useEditorStore();
  const historyStore = useHistoryStore();
  const [cat, setCat] = useState<string>('all');

  const filtered = cat === 'all' ? STICKERS : STICKERS.filter((s) => s.category === cat);

  const addSticker = (stk: StickerDef) => {
    const dataUrl = `data:image/svg+xml,${encodeURIComponent(stk.svg)}`;
    const id = editorStore.addImageElement(dataUrl, 160, 160, stk.width, stk.height);
    editorStore.updateElement(id, { name: stk.label });
    if (editorStore.currentPageData) {
      historyStore.pushHistory(editorStore.currentPageData, `Add sticker: ${stk.label}`);
    }
  };

  return (
    <div style={{ padding: 10, overflowY: 'auto', height: '100%' }}>
      <div className="sidebar-label">Album Stickers & Badges</div>
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 10 }}>
        {['all', 'wedding', 'indian', 'celebration', 'baby'].map((c) => (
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
        {filtered.map((stk) => (
          <button
            key={stk.id}
            onClick={() => addSticker(stk)}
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
              src={`data:image/svg+xml,${encodeURIComponent(stk.svg)}`}
              alt={stk.label}
              style={{ width: '100%', height: 48, objectFit: 'contain' }}
            />
            <span style={{ fontSize: 10, color: 'var(--text-secondary)' }}>{stk.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
