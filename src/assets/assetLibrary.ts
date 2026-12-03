// 2026 Editorial & Fine-Art Offline Vector Asset Library for AlbumCraft Studio
// Combines original fine-art SVGs + curated MIT-licensed Phosphor thin/duotone vectors.

import { PHOSPHOR_ASSETS } from './phosphorPack';

export type AssetCategory =
  | 'indian'
  | 'floral'
  | 'wedding'
  | 'frames'
  | 'birthday'
  | 'baby'
  | 'badges'
  | 'brushes'
  | 'dividers';

export interface DesignAsset {
  id: string;
  name: string;
  category: AssetCategory;
  tags: string[];
  width: number;
  height: number;
  svg: string;
}

export function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const DESIGN_ASSETS: DesignAsset[] = [
  // ─── 2026 FINE-ART BOTANICAL & FLORAL LINE ART ────────────────────────────
  {
    id: 'flr-fine-eucalyptus',
    name: 'Fine Eucalyptus Stem',
    category: 'floral',
    tags: ['eucalyptus', 'botanical', 'minimal', '2026', 'leaf', 'line', 'wedding'],
    width: 190,
    height: 260,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 220"><path d="M80 206 C78 148 84 92 80 18" fill="none" stroke="#6c7d6b" stroke-width="1.4" stroke-linecap="round"/><g fill="#9caf99" fill-opacity="0.32" stroke="#5b6d5a" stroke-width="1.1"><ellipse cx="56" cy="162" rx="18" ry="10" transform="rotate(-28 56 162)"/><ellipse cx="104" cy="144" rx="18" ry="10" transform="rotate(26 104 144)"/><ellipse cx="54" cy="118" rx="17" ry="9.5" transform="rotate(-32 54 118)"/><ellipse cx="106" cy="100" rx="17" ry="9.5" transform="rotate(30 106 100)"/><ellipse cx="58" cy="74" rx="15" ry="8.5" transform="rotate(-25 58 74)"/><ellipse cx="100" cy="58" rx="14" ry="8" transform="rotate(24 100 58)"/><ellipse cx="80" cy="24" rx="8" ry="14"/></g></svg>`,
  },
  {
    id: 'flr-rose-lineart',
    name: 'Editorial Line Rose',
    category: 'floral',
    tags: ['rose', 'line art', 'minimal', 'editorial', 'wedding', 'gold'],
    width: 180,
    height: 220,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 180"><g fill="none" stroke="#c5a467" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M70 90 C70 128 66 150 70 170"/><path d="M70 138 C52 132 46 118 54 112 C62 116 68 126 70 138 Z"/><path d="M70 124 C88 118 94 104 86 98 C78 102 72 112 70 124 Z"/><path d="M70 46 C60 46 54 54 58 64 C64 74 78 72 82 60 C86 48 76 34 62 36 C46 38 40 56 46 72 C52 88 76 92 92 78 C106 66 102 40 84 28 C64 16 38 28 36 52"/></g></svg>`,
  },
  {
    id: 'flr-watercolor-blush',
    name: 'Soft Blush Watercolor Wash',
    category: 'brushes',
    tags: ['watercolor', 'blush', 'pastel', 'wash', 'maternity', 'wedding', '2026'],
    width: 300,
    height: 170,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 170"><defs><radialGradient id="w1" cx="45%" cy="50%" r="52%"><stop offset="0%" stop-color="#e5b3b6" stop-opacity="0.62"/><stop offset="65%" stop-color="#f2d3d5" stop-opacity="0.32"/><stop offset="100%" stop-color="#f2d3d5" stop-opacity="0"/></radialGradient><radialGradient id="w2" cx="62%" cy="42%" r="42%"><stop offset="0%" stop-color="#dfbfa5" stop-opacity="0.45"/><stop offset="100%" stop-color="#dfbfa5" stop-opacity="0"/></radialGradient></defs><ellipse cx="132" cy="88" rx="115" ry="62" fill="url(#w1)"/><ellipse cx="186" cy="74" rx="88" ry="52" fill="url(#w2)"/></svg>`,
  },
  {
    id: 'flr-watercolor-sage',
    name: 'Sage & Champagne Wash',
    category: 'brushes',
    tags: ['watercolor', 'sage', 'green', 'outdoor', 'minimal', 'wash'],
    width: 300,
    height: 170,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 170"><defs><radialGradient id="s1" cx="48%" cy="50%" r="50%"><stop offset="0%" stop-color="#9caf99" stop-opacity="0.52"/><stop offset="65%" stop-color="#cbd8c9" stop-opacity="0.25"/><stop offset="100%" stop-color="#cbd8c9" stop-opacity="0"/></radialGradient><radialGradient id="s2" cx="64%" cy="54%" r="40%"><stop offset="0%" stop-color="#dfd0b8" stop-opacity="0.45"/><stop offset="100%" stop-color="#dfd0b8" stop-opacity="0"/></radialGradient></defs><ellipse cx="138" cy="84" rx="116" ry="60" fill="url(#s1)"/><ellipse cx="192" cy="92" rx="84" ry="48" fill="url(#s2)"/></svg>`,
  },
  {
    id: 'flr-botanical-corner',
    name: 'Fine Botanical Corner',
    category: 'floral',
    tags: ['corner', 'botanical', 'floral', 'editorial', 'wedding', 'minimal'],
    width: 210,
    height: 210,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><g fill="none" stroke="#c5a467" stroke-width="1.3" stroke-linecap="round"><path d="M16 138 C22 86 58 42 138 18"/><path d="M44 82 C30 74 28 58 38 52 C48 60 48 72 44 82 Z" fill="#c5a467" fill-opacity="0.18"/><path d="M74 52 C66 36 72 22 84 22 C88 34 84 44 74 52 Z" fill="#c5a467" fill-opacity="0.18"/><path d="M56 76 C70 76 82 86 78 96 C66 96 58 88 56 76 Z" fill="#c5a467" fill-opacity="0.18"/><circle cx="32" cy="108" r="3" fill="#c5a467"/><circle cx="106" cy="30" r="3" fill="#c5a467"/></g></svg>`,
  },
  {
    id: 'flr-golden-wreath',
    name: 'Minimalist Foil Wreath',
    category: 'floral',
    tags: ['wreath', 'gold', 'foil', 'monogram', 'wedding', '2026'],
    width: 230,
    height: 230,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><defs><linearGradient id="fg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e5c784"/><stop offset="50%" stop-color="#b9934c"/><stop offset="100%" stop-color="#f1dca7"/></linearGradient></defs><circle cx="80" cy="80" r="60" fill="none" stroke="url(#fg)" stroke-width="1.2"/><circle cx="80" cy="80" r="54" fill="none" stroke="url(#fg)" stroke-width="0.7" stroke-dasharray="3 4"/><path d="M80 14 C85 21 85 26 80 28 C75 26 75 21 80 14 Z M80 146 C85 139 85 134 80 132 C75 134 75 139 80 146 Z M14 80 C21 75 26 75 28 80 C26 85 21 85 14 80 Z M146 80 C139 75 134 75 132 80 C134 85 139 85 146 80 Z" fill="url(#fg)"/></svg>`,
  },

  // ─── 2026 INDIAN HERITAGE & MODERN LUXURY ─────────────────────────────────
  {
    id: 'ind-mandala-gold',
    name: 'Fine Foil Mandala',
    category: 'indian',
    tags: ['mandala', 'indian', 'gold', 'foil', 'luxury', 'wedding', 'saree'],
    width: 230,
    height: 230,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ecd08f"/><stop offset="100%" stop-color="#b38c42"/></linearGradient></defs><g fill="none" stroke="url(#mg)" stroke-width="1.15"><circle cx="80" cy="80" r="66"/><circle cx="80" cy="80" r="56" stroke-dasharray="2 3"/><circle cx="80" cy="80" r="42"/><circle cx="80" cy="80" r="24"/><circle cx="80" cy="80" r="8" fill="url(#mg)" fill-opacity="0.3"/><path d="M80 14 Q90 38 80 56 Q70 38 80 14 Z M80 146 Q90 122 80 104 Q70 122 80 146 Z M14 80 Q38 70 56 80 Q38 90 14 80 Z M146 80 Q122 70 104 80 Q122 90 146 80 Z M33 33 Q55 47 63 63 Q47 55 33 33 Z M127 33 Q105 47 97 63 Q113 55 127 33 Z M33 127 Q55 113 63 97 Q47 105 33 127 Z M127 127 Q105 113 97 97 Q113 105 127 127 Z"/></g></svg>`,
  },
  {
    id: 'ind-arch-mughal',
    name: 'Editorial Palace Arch',
    category: 'indian',
    tags: ['arch', 'mughal', 'frame', 'indian', 'wedding', 'saree', 'gold'],
    width: 230,
    height: 290,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 200"><path d="M16 188 L16 86 C16 54 44 34 80 14 C116 34 144 54 144 86 L144 188 Z" fill="none" stroke="#c5a467" stroke-width="2"/><path d="M24 180 L24 89 C24 61 48 43 80 25 C112 43 136 61 136 89 L136 180 Z" fill="none" stroke="#c5a467" stroke-width="0.9" stroke-opacity="0.7"/></svg>`,
  },
  {
    id: 'ind-lotus-line',
    name: 'Fine Art Lotus Crest',
    category: 'indian',
    tags: ['lotus', 'indian', 'saree', 'halfsaree', 'gold', 'traditional'],
    width: 210,
    height: 140,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 105"><g fill="#d49b9e" fill-opacity="0.22" stroke="#c5a467" stroke-width="1.3"><path d="M80 14 C94 34 94 62 80 78 C66 62 66 34 80 14 Z"/><path d="M80 78 C58 66 44 46 44 26 C62 34 72 56 80 78 Z"/><path d="M80 78 C102 66 116 46 116 26 C98 34 88 56 80 78 Z"/><path d="M80 78 C50 78 24 64 16 46 C38 48 60 62 80 78 Z"/><path d="M80 78 C110 78 136 64 144 46 C122 48 100 62 80 78 Z"/></g><path d="M32 88 Q80 80 128 88" fill="none" stroke="#c5a467" stroke-width="1.1"/></svg>`,
  },
  {
    id: 'ind-marigold-toran',
    name: 'Minimal Marigold Garland',
    category: 'indian',
    tags: ['toran', 'marigold', 'haldi', 'indian', 'saree', 'traditional'],
    width: 340,
    height: 90,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 84"><path d="M12 12 Q86 52 160 18 Q234 52 308 12" fill="none" stroke="#5b6d5a" stroke-width="1.8"/><g stroke="#b87324" stroke-width="0.8"><circle cx="44" cy="27" r="8" fill="#e6a23c"/><circle cx="84" cy="34" r="9" fill="#f0b949"/><circle cx="122" cy="28" r="8" fill="#e6a23c"/><circle cx="160" cy="19" r="10" fill="#d97724"/><circle cx="198" cy="28" r="8" fill="#e6a23c"/><circle cx="236" cy="34" r="9" fill="#f0b949"/><circle cx="276" cy="27" r="8" fill="#e6a23c"/></g><line x1="160" y1="29" x2="160" y2="52" stroke="#c5a467" stroke-width="1.4"/><circle cx="160" cy="56" r="4" fill="#a83232"/></svg>`,
  },
  {
    id: 'ind-paisley-gold',
    name: 'Minimalist Gold Paisley',
    category: 'indian',
    tags: ['paisley', 'indian', 'saree', 'mehndi', 'gold'],
    width: 140,
    height: 170,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120"><path d="M52 14 C78 14 86 42 78 72 C70 98 44 108 28 96 C12 84 18 58 34 48 C48 40 50 28 44 18 C46 15 49 14 52 14 Z" fill="#c5a467" fill-opacity="0.16" stroke="#c5a467" stroke-width="1.6"/><circle cx="48" cy="70" r="8" fill="none" stroke="#c5a467" stroke-width="1.2"/></svg>`,
  },

  // ─── 2026 EDITORIAL FRAMES & PAPER TAPE ───────────────────────────────────
  {
    id: 'frm-hairline-gold',
    name: 'Editorial Hairline Frame',
    category: 'frames',
    tags: ['frame', 'hairline', 'gold', 'editorial', '2026', 'luxury'],
    width: 360,
    height: 250,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 250"><rect x="10" y="10" width="340" height="230" fill="none" stroke="#c5a467" stroke-width="1.4"/><rect x="18" y="18" width="324" height="214" fill="none" stroke="#c5a467" stroke-width="0.6" stroke-opacity="0.7"/></svg>`,
  },
  {
    id: 'frm-kraft-tape',
    name: 'Linen Paper Tape',
    category: 'frames',
    tags: ['tape', 'paper', 'linen', 'scrapbook', 'modern', '2026'],
    width: 130,
    height: 36,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 36"><polygon points="4,4 126,6 122,31 8,30" fill="#e6dccf" fill-opacity="0.78" stroke="#cbbba6" stroke-width="0.8"/></svg>`,
  },
  {
    id: 'frm-arch-window',
    name: 'Modern Arch Frame',
    category: 'frames',
    tags: ['arch', 'window', 'modern', '2026', 'frame', 'minimal'],
    width: 220,
    height: 280,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 210"><path d="M16 196 L16 90 A64 64 0 0 1 144 90 L144 196 Z" fill="none" stroke="#c5a467" stroke-width="1.8"/></svg>`,
  },

  // ─── 2026 REFINED DIVIDERS, SEALS & BADGES ───────────────────────────────
  {
    id: 'div-editorial-line',
    name: 'Editorial Minimal Divider',
    category: 'dividers',
    tags: ['divider', 'line', 'minimal', 'gold', '2026'],
    width: 320,
    height: 36,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 36"><line x1="12" y1="18" x2="142" y2="18" stroke="#c5a467" stroke-width="1.1"/><line x1="178" y1="18" x2="308" y2="18" stroke="#c5a467" stroke-width="1.1"/><polygon points="160,11 167,18 160,25 153,18" fill="none" stroke="#c5a467" stroke-width="1.2"/></svg>`,
  },
  {
    id: 'bdg-wax-seal',
    name: 'Champagne Wax Seal',
    category: 'badges',
    tags: ['wax', 'seal', 'stamp', 'champagne', 'wedding', '2026'],
    width: 110,
    height: 110,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><radialGradient id="wx" cx="38%" cy="35%" r="65%"><stop offset="0%" stop-color="#e3c98d"/><stop offset="100%" stop-color="#9e7b3a"/></radialGradient></defs><path d="M60 12 C76 11 94 18 102 33 C111 49 110 72 99 88 C88 104 68 110 50 107 C32 104 16 89 13 70 C10 51 18 30 35 19 C43 14 51 12 60 12 Z" fill="url(#wx)"/><circle cx="60" cy="60" r="34" fill="none" stroke="#f7e7be" stroke-opacity="0.7" stroke-width="1.4"/><text x="60" y="66" fill="#fff7e2" font-family="Georgia, serif" font-style="italic" font-size="22" text-anchor="middle">∞</text></svg>`,
  },
  {
    id: 'bdg-save-date',
    name: 'Editorial Save The Date',
    category: 'badges',
    tags: ['save the date', 'wedding', 'engagement', 'minimal', 'badge'],
    width: 240,
    height: 76,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 76"><rect x="4" y="4" width="232" height="68" rx="34" fill="#181411" fill-opacity="0.88" stroke="#c5a467" stroke-width="1.4"/><text x="120" y="44" fill="#f3e5c8" font-family="Georgia, serif" font-style="italic" font-size="20" letter-spacing="1.5" text-anchor="middle">Save the Date</text></svg>`,
  },
  {
    id: 'bdg-shubh-vivah',
    name: 'Royal Shubh Vivah Crest',
    category: 'badges',
    tags: ['shubh vivah', 'indian', 'wedding', 'gold', 'maroon', 'badge'],
    width: 230,
    height: 78,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 78"><rect x="4" y="4" width="222" height="70" rx="8" fill="#4a0e17" fill-opacity="0.92" stroke="#d4af37" stroke-width="1.8"/><rect x="10" y="10" width="210" height="58" rx="5" fill="none" stroke="#d4af37" stroke-opacity="0.55" stroke-width="0.9"/><text x="115" y="46" fill="#f4d88c" font-family="Georgia, serif" font-size="18" letter-spacing="3" text-anchor="middle">SHUBH VIVAH</text></svg>`,
  },
  {
    id: 'bdg-haldi',
    name: 'Haldi Editorial Tag',
    category: 'badges',
    tags: ['haldi', 'indian', 'turmeric', 'gold', 'badge'],
    width: 190,
    height: 68,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 68"><rect x="4" y="4" width="182" height="60" rx="30" fill="#e8ab36" stroke="#b87324" stroke-width="1.6"/><text x="95" y="41" fill="#3b1d06" font-family="Georgia, serif" font-size="18" letter-spacing="4" text-anchor="middle">HALDI</text></svg>`,
  },
  {
    id: 'bdg-mehndi',
    name: 'Mehndi Botanical Tag',
    category: 'badges',
    tags: ['mehndi', 'indian', 'sage', 'green', 'badge'],
    width: 190,
    height: 68,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 68"><rect x="4" y="4" width="182" height="60" rx="30" fill="#1e3d2b" stroke="#c5a467" stroke-width="1.6"/><text x="95" y="41" fill="#f3e5c8" font-family="Georgia, serif" font-size="18" letter-spacing="4" text-anchor="middle">MEHNDI</text></svg>`,
  },
  {
    id: 'bdg-sangeet',
    name: 'Sangeet Evening Tag',
    category: 'badges',
    tags: ['sangeet', 'indian', 'plum', 'evening', 'badge'],
    width: 190,
    height: 68,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 68"><rect x="4" y="4" width="182" height="60" rx="30" fill="#2b1738" stroke="#c5a467" stroke-width="1.6"/><text x="95" y="41" fill="#f3e5c8" font-family="Georgia, serif" font-size="18" letter-spacing="4" text-anchor="middle">SANGEET</text></svg>`,
  },
  {
    id: 'bdg-happy-bday',
    name: 'Modern Birthday Crest',
    category: 'birthday',
    tags: ['birthday', 'celebration', 'modern', 'badge', '2026'],
    width: 230,
    height: 76,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 76"><rect x="4" y="4" width="222" height="68" rx="34" fill="#c67d63" stroke="#f7e7be" stroke-width="1.6"/><text x="115" y="45" fill="#fffaf5" font-family="Georgia, serif" font-style="italic" font-size="21" text-anchor="middle">Happy Birthday</text></svg>`,
  },
  {
    id: 'bdg-welcome-baby',
    name: 'Soft Milestone Tag',
    category: 'baby',
    tags: ['baby', 'maternity', 'pastel', 'minimal', 'badge'],
    width: 230,
    height: 74,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 74"><rect x="4" y="4" width="222" height="66" rx="33" fill="#f7ebe8" stroke="#d49b9e" stroke-width="1.5"/><text x="115" y="43" fill="#7d4f52" font-family="Georgia, serif" font-style="italic" font-size="19" text-anchor="middle">Welcome Little One</text></svg>`,
  },
  {
    id: 'baby-rainbow-pastel',
    name: 'Boho Pastel Rainbow',
    category: 'baby',
    tags: ['rainbow', 'boho', 'pastel', 'baby', 'maternity', '2026'],
    width: 220,
    height: 140,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><path d="M26 98 A74 74 0 0 1 174 98" fill="none" stroke="#df9e99" stroke-width="9" stroke-linecap="round"/><path d="M40 98 A60 60 0 0 1 160 98" fill="none" stroke="#e9c89f" stroke-width="9" stroke-linecap="round"/><path d="M54 98 A46 46 0 0 1 146 98" fill="none" stroke="#9ebec9" stroke-width="9" stroke-linecap="round"/><path d="M68 98 A32 32 0 0 1 132 98" fill="none" stroke="#b8cbb8" stroke-width="9" stroke-linecap="round"/></svg>`,
  },
];

export const ALL_ASSETS: DesignAsset[] = [...DESIGN_ASSETS, ...PHOSPHOR_ASSETS];

export function getAssetById(id: string): DesignAsset | undefined {
  return ALL_ASSETS.find((a) => a.id === id);
}

export function searchAssets(query: string, category: AssetCategory | 'all' = 'all'): DesignAsset[] {
  const q = query.trim().toLowerCase();
  return ALL_ASSETS.filter((asset) => {
    const matchesCat = category === 'all' || asset.category === category;
    if (!matchesCat) return false;
    if (!q) return true;
    return (
      asset.name.toLowerCase().includes(q) ||
      asset.category.toLowerCase().includes(q) ||
      asset.tags.some((t) => t.toLowerCase().includes(q))
    );
  });
}
