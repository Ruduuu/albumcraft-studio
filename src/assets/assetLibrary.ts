// Studio-Grade Editorial, Botanical & Luxury Foil Asset Library for AlbumCraft Studio
// Zero cartoonish clip-art: designed strictly for client-deliverable photography albums.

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
  // ─── FINE-ART BOTANICAL LINE ART ──────────────────────────────────────────
  {
    id: 'flr-fine-eucalyptus',
    name: 'Fine Eucalyptus Stem',
    category: 'floral',
    tags: ['eucalyptus', 'botanical', 'line', 'minimal', 'wedding', 'editorial'],
    width: 180,
    height: 260,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 240"><g fill="none" stroke="#8a9685" stroke-width="1.15" stroke-linecap="round"><path d="M80 226 C77 162 84 98 80 18"/><path d="M80 184 C60 178 46 164 46 154 C58 152 72 166 80 184 Z" fill="#8a9685" fill-opacity="0.14"/><path d="M80 160 C100 154 114 140 114 130 C102 128 88 142 80 160 Z" fill="#8a9685" fill-opacity="0.14"/><path d="M80 132 C60 126 48 112 48 102 C60 100 72 114 80 132 Z" fill="#8a9685" fill-opacity="0.14"/><path d="M80 106 C98 100 110 88 110 78 C98 76 88 88 80 106 Z" fill="#8a9685" fill-opacity="0.14"/><path d="M80 80 C64 74 54 62 54 54 C64 52 74 64 80 80 Z" fill="#8a9685" fill-opacity="0.14"/><path d="M80 54 C94 48 102 38 102 30 C92 28 86 38 80 54 Z" fill="#8a9685" fill-opacity="0.14"/></g></svg>`,
  },
  {
    id: 'flr-rose-lineart',
    name: 'Single-Line Editorial Rose',
    category: 'floral',
    tags: ['rose', 'line art', 'minimal', 'editorial', 'wedding', 'gold'],
    width: 170,
    height: 220,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 180"><g fill="none" stroke="#c5a467" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M70 88 C70 126 67 150 70 172"/><path d="M70 138 C53 132 47 118 55 112 C63 116 68 126 70 138 Z"/><path d="M70 122 C87 116 93 102 85 96 C77 100 72 110 70 122 Z"/><path d="M70 46 C61 46 55 54 59 63 C65 73 78 71 82 60 C86 48 76 35 63 37 C47 39 42 56 48 71 C54 86 76 90 91 77 C104 65 100 41 83 30 C64 18 39 30 37 53"/></g></svg>`,
  },
  {
    id: 'flr-botanical-corner',
    name: 'Champagne Botanical Flourish',
    category: 'floral',
    tags: ['corner', 'botanical', 'floral', 'editorial', 'wedding', 'foil'],
    width: 210,
    height: 210,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><g fill="none" stroke="#c5a467" stroke-width="1.15" stroke-linecap="round"><path d="M16 138 C22 86 58 42 138 18"/><path d="M44 82 C31 74 29 59 38 53 C48 61 48 72 44 82 Z" fill="#c5a467" fill-opacity="0.12"/><path d="M74 52 C66 37 72 23 83 23 C87 35 83 45 74 52 Z" fill="#c5a467" fill-opacity="0.12"/><path d="M56 76 C69 76 80 86 76 95 C65 95 58 87 56 76 Z" fill="#c5a467" fill-opacity="0.12"/></g></svg>`,
  },
  {
    id: 'flr-golden-wreath',
    name: 'Minimalist Foil Wreath',
    category: 'floral',
    tags: ['wreath', 'gold', 'foil', 'monogram', 'wedding', 'crest'],
    width: 220,
    height: 220,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><defs><linearGradient id="fg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e5c784"/><stop offset="50%" stop-color="#b9934c"/><stop offset="100%" stop-color="#f1dca7"/></linearGradient></defs><circle cx="80" cy="80" r="60" fill="none" stroke="url(#fg)" stroke-width="1.1"/><circle cx="80" cy="80" r="54" fill="none" stroke="url(#fg)" stroke-width="0.6" stroke-dasharray="2 4"/></svg>`,
  },
  {
    id: 'flr-olive-branch',
    name: 'Minimal Olive Branch',
    category: 'floral',
    tags: ['olive', 'branch', 'outdoor', 'minimal', 'line'],
    width: 240,
    height: 110,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 100"><g fill="none" stroke="#7d8c78" stroke-width="1.2" stroke-linecap="round"><path d="M16 74 Q110 42 204 26"/><path d="M54 58 C48 44 58 34 68 42 C68 52 62 56 54 58 Z"/><path d="M74 58 C84 68 96 64 94 52 C84 50 78 52 74 58 Z"/><path d="M106 44 C100 30 110 22 120 30 C120 40 114 42 106 44 Z"/><path d="M128 44 C138 54 150 50 148 38 C138 36 132 38 128 44 Z"/><path d="M162 33 C158 21 168 15 176 23 C176 31 170 33 162 33 Z"/></g></svg>`,
  },

  // ─── ATMOSPHERIC STUDIO WASHES & LIGHT LEAKS ──────────────────────────────
  {
    id: 'flr-watercolor-blush',
    name: 'Warm Blush Ambient Glow',
    category: 'brushes',
    tags: ['wash', 'blush', 'ambient', 'maternity', 'wedding', 'glow'],
    width: 320,
    height: 180,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><defs><radialGradient id="w1" cx="46%" cy="50%" r="50%"><stop offset="0%" stop-color="#e3b6b8" stop-opacity="0.42"/><stop offset="65%" stop-color="#f2d6d8" stop-opacity="0.16"/><stop offset="100%" stop-color="#f2d6d8" stop-opacity="0"/></radialGradient></defs><ellipse cx="160" cy="90" rx="145" ry="78" fill="url(#w1)"/></svg>`,
  },
  {
    id: 'flr-watercolor-sage',
    name: 'Champagne & Sage Ambient Glow',
    category: 'brushes',
    tags: ['wash', 'sage', 'champagne', 'outdoor', 'ambient'],
    width: 320,
    height: 180,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><defs><radialGradient id="s1" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#a8b8a4" stop-opacity="0.38"/><stop offset="65%" stop-color="#d8e0d5" stop-opacity="0.14"/><stop offset="100%" stop-color="#d8e0d5" stop-opacity="0"/></radialGradient></defs><ellipse cx="160" cy="90" rx="145" ry="78" fill="url(#s1)"/></svg>`,
  },
  {
    id: 'brs-gold-flare',
    name: 'Golden Hour Light Leak',
    category: 'brushes',
    tags: ['light leak', 'golden hour', 'bokeh', 'warm', 'prewedding', 'sunlight'],
    width: 340,
    height: 200,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 200"><defs><radialGradient id="gl" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#f3d28e" stop-opacity="0.45"/><stop offset="55%" stop-color="#d49b54" stop-opacity="0.14"/><stop offset="100%" stop-color="#d49b54" stop-opacity="0"/></radialGradient></defs><ellipse cx="170" cy="100" rx="158" ry="88" fill="url(#gl)"/></svg>`,
  },

  // ─── INDIAN LUXURY ARCHITECTURAL & FINE FOIL ───────────────────────────────
  {
    id: 'ind-mandala-gold',
    name: 'Fine Foil Heritage Mandala',
    category: 'indian',
    tags: ['mandala', 'indian', 'gold', 'foil', 'luxury', 'wedding', 'saree'],
    width: 240,
    height: 240,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ecd08f"/><stop offset="100%" stop-color="#b38c42"/></linearGradient></defs><g fill="none" stroke="url(#mg)" stroke-width="0.95"><circle cx="80" cy="80" r="68"/><circle cx="80" cy="80" r="59" stroke-dasharray="1.5 3.5"/><circle cx="80" cy="80" r="46"/><circle cx="80" cy="80" r="28"/><circle cx="80" cy="80" r="10"/><path d="M80 12 Q89 38 80 54 Q71 38 80 12 Z M80 148 Q89 122 80 106 Q71 122 80 148 Z M12 80 Q38 71 54 80 Q38 89 12 80 Z M148 80 Q122 71 106 80 Q122 89 148 80 Z M32 32 Q54 46 62 62 Q46 54 32 32 Z M128 32 Q106 46 98 62 Q114 54 128 32 Z M32 128 Q54 114 62 98 Q46 106 32 128 Z M128 128 Q106 114 98 98 Q114 106 128 128 Z"/></g></svg>`,
  },
  {
    id: 'ind-arch-mughal',
    name: 'Palace Arch Foil Frame',
    category: 'indian',
    tags: ['arch', 'mughal', 'frame', 'indian', 'wedding', 'saree', 'luxury'],
    width: 240,
    height: 300,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 200"><path d="M16 188 L16 86 C16 54 44 34 80 14 C116 34 144 54 144 86 L144 188 Z" fill="none" stroke="#c5a467" stroke-width="1.6"/><path d="M23 181 L23 89 C23 61 48 43 80 25 C112 43 137 61 137 89 L137 181 Z" fill="none" stroke="#c5a467" stroke-width="0.7" stroke-opacity="0.65"/></svg>`,
  },
  {
    id: 'ind-lotus-line',
    name: 'Minimalist Foil Lotus',
    category: 'indian',
    tags: ['lotus', 'indian', 'saree', 'halfsaree', 'gold', 'line'],
    width: 200,
    height: 130,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 105"><g fill="none" stroke="#c5a467" stroke-width="1.15"><path d="M80 16 C92 36 92 62 80 78 C68 62 68 36 80 16 Z"/><path d="M80 78 C58 66 46 46 46 28 C63 36 72 56 80 78 Z"/><path d="M80 78 C102 66 114 46 114 28 C97 36 88 56 80 78 Z"/><path d="M80 78 C50 78 26 64 18 48 C40 50 60 62 80 78 Z"/><path d="M80 78 C110 78 134 64 142 48 C120 50 100 62 80 78 Z"/><path d="M36 88 Q80 82 124 88" stroke-opacity="0.7"/></g></svg>`,
  },
  {
    id: 'ind-paisley-gold',
    name: 'Fine Foil Paisley',
    category: 'indian',
    tags: ['paisley', 'indian', 'saree', 'mehndi', 'gold'],
    width: 140,
    height: 170,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120"><path d="M52 14 C78 14 86 42 78 72 C70 98 44 108 28 96 C12 84 18 58 34 48 C48 40 50 28 44 18 C46 15 49 14 52 14 Z" fill="none" stroke="#c5a467" stroke-width="1.3"/><circle cx="48" cy="70" r="8" fill="none" stroke="#c5a467" stroke-width="1"/></svg>`,
  },

  // ─── STUDIO FRAMES & EDITORIAL CORNERS ────────────────────────────────────
  {
    id: 'frm-hairline-gold',
    name: 'Gallery Hairline Frame',
    category: 'frames',
    tags: ['frame', 'hairline', 'gold', 'editorial', 'luxury'],
    width: 360,
    height: 250,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 250"><rect x="10" y="10" width="340" height="230" fill="none" stroke="#c5a467" stroke-width="1.2"/><rect x="18" y="18" width="324" height="214" fill="none" stroke="#c5a467" stroke-width="0.6" stroke-opacity="0.65"/></svg>`,
  },
  {
    id: 'frm-arch-window',
    name: 'Architectural Arch Outline',
    category: 'frames',
    tags: ['arch', 'window', 'modern', 'frame', 'minimal'],
    width: 220,
    height: 280,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 210"><path d="M16 196 L16 90 A64 64 0 0 1 144 90 L144 196 Z" fill="none" stroke="#c5a467" stroke-width="1.4"/></svg>`,
  },
  {
    id: 'frm-kraft-tape',
    name: 'Translucent Masking Tape',
    category: 'frames',
    tags: ['tape', 'paper', 'linen', 'modern', 'minimal'],
    width: 130,
    height: 32,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 32"><polygon points="4,4 126,5 123,27 7,26" fill="#e8dfd3" fill-opacity="0.72" stroke="#cbbba6" stroke-width="0.6"/></svg>`,
  },
  {
    id: 'frm-corner-minimal',
    name: 'Viewfinder Corner Marks',
    category: 'frames',
    tags: ['viewfinder', 'corners', 'editorial', 'fashion', 'minimal'],
    width: 320,
    height: 220,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220"><g fill="none" stroke="#c5a467" stroke-width="1.4"><path d="M8 34 L8 8 L34 8"/><path d="M286 8 L312 8 L312 34"/><path d="M8 186 L8 212 L34 212"/><path d="M286 212 L312 212 L312 186"/></g></svg>`,
  },

  // ─── EDITORIAL DIVIDERS & TYPOGRAPHIC STAMPS ──────────────────────────────
  {
    id: 'div-editorial-line',
    name: 'Fine Diamond Rule',
    category: 'dividers',
    tags: ['divider', 'line', 'minimal', 'gold', 'editorial'],
    width: 320,
    height: 30,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 30"><line x1="12" y1="15" x2="144" y2="15" stroke="#c5a467" stroke-width="0.9"/><line x1="176" y1="15" x2="308" y2="15" stroke="#c5a467" stroke-width="0.9"/><polygon points="160,9 166,15 160,21 154,15" fill="none" stroke="#c5a467" stroke-width="1"/></svg>`,
  },
  {
    id: 'div-minimal-rule',
    name: 'Hairline Accent Rule',
    category: 'dividers',
    tags: ['divider', 'rule', 'hairline', 'minimal'],
    width: 280,
    height: 16,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 16"><line x1="8" y1="8" x2="272" y2="8" stroke="#c5a467" stroke-width="1"/></svg>`,
  },
  {
    id: 'bdg-wax-seal',
    name: 'Metallic Gold Wax Seal',
    category: 'badges',
    tags: ['wax', 'seal', 'stamp', 'champagne', 'wedding', 'luxury'],
    width: 100,
    height: 100,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><radialGradient id="wx" cx="38%" cy="35%" r="65%"><stop offset="0%" stop-color="#e3c98d"/><stop offset="100%" stop-color="#9e7b3a"/></radialGradient></defs><path d="M60 14 C75 13 92 20 100 34 C109 49 108 71 98 86 C87 101 68 108 50 105 C32 102 18 88 15 70 C12 52 20 32 36 21 C44 16 52 14 60 14 Z" fill="url(#wx)"/><circle cx="60" cy="60" r="33" fill="none" stroke="#f7e7be" stroke-opacity="0.7" stroke-width="1.2"/><text x="60" y="65" fill="#fff7e2" font-family="Cormorant Garamond, Georgia, serif" font-style="italic" font-size="18" text-anchor="middle">∞</text></svg>`,
  },
  {
    id: 'bdg-save-date',
    name: 'Editorial Save The Date',
    category: 'badges',
    tags: ['save the date', 'wedding', 'engagement', 'editorial', 'typography'],
    width: 260,
    height: 64,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 64"><line x1="16" y1="14" x2="244" y2="14" stroke="#c5a467" stroke-width="0.8"/><text x="130" y="40" fill="#c5a467" font-family="Cormorant Garamond, Georgia, serif" font-size="22" letter-spacing="4" text-anchor="middle">SAVE THE DATE</text><line x1="16" y1="52" x2="244" y2="52" stroke="#c5a467" stroke-width="0.8"/></svg>`,
  },
  {
    id: 'bdg-shubh-vivah',
    name: 'Shubh Vivah Editorial Crest',
    category: 'badges',
    tags: ['shubh vivah', 'indian', 'wedding', 'gold', 'typography'],
    width: 260,
    height: 68,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 68"><rect x="6" y="6" width="248" height="56" fill="none" stroke="#c5a467" stroke-width="1.2"/><text x="130" y="41" fill="#c5a467" font-family="Cinzel, Georgia, serif" font-size="18" letter-spacing="5" text-anchor="middle">SHUBH VIVAH</text></svg>`,
  },
  {
    id: 'bdg-monogram-crest',
    name: 'Wedding Monogram Crest',
    category: 'wedding',
    tags: ['monogram', 'crest', 'wedding', 'gold', 'editorial'],
    width: 180,
    height: 180,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><circle cx="80" cy="80" r="62" fill="none" stroke="#c5a467" stroke-width="1"/><circle cx="80" cy="80" r="56" fill="none" stroke="#c5a467" stroke-width="0.5" stroke-opacity="0.7"/><text x="80" y="88" fill="#c5a467" font-family="Cormorant Garamond, Georgia, serif" font-style="italic" font-size="34" letter-spacing="3" text-anchor="middle">A &amp; V</text><text x="80" y="112" fill="#c5a467" font-family="Montserrat, sans-serif" font-size="8" letter-spacing="3" text-anchor="middle">EST • 2026</text></svg>`,
  },
  {
    id: 'bdg-haldi',
    name: 'Haldi Typography Stamp',
    category: 'indian',
    tags: ['haldi', 'indian', 'gold', 'typography', 'ceremony'],
    width: 210,
    height: 60,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 60"><line x1="20" y1="12" x2="190" y2="12" stroke="#d49b35" stroke-width="0.9"/><text x="105" y="37" fill="#d49b35" font-family="Cinzel, Georgia, serif" font-size="20" letter-spacing="7" text-anchor="middle">HALDI</text><line x1="20" y1="48" x2="190" y2="48" stroke="#d49b35" stroke-width="0.9"/></svg>`,
  },
  {
    id: 'bdg-mehndi',
    name: 'Mehndi Typography Stamp',
    category: 'indian',
    tags: ['mehndi', 'indian', 'sage', 'typography', 'ceremony'],
    width: 210,
    height: 60,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 60"><line x1="20" y1="12" x2="190" y2="12" stroke="#8a9685" stroke-width="0.9"/><text x="105" y="37" fill="#8a9685" font-family="Cinzel, Georgia, serif" font-size="20" letter-spacing="6" text-anchor="middle">MEHNDI</text><line x1="20" y1="48" x2="190" y2="48" stroke="#8a9685" stroke-width="0.9"/></svg>`,
  },
  {
    id: 'bdg-sangeet',
    name: 'Sangeet Typography Stamp',
    category: 'indian',
    tags: ['sangeet', 'indian', 'gold', 'typography', 'ceremony'],
    width: 220,
    height: 60,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 60"><line x1="20" y1="12" x2="200" y2="12" stroke="#c5a467" stroke-width="0.9"/><text x="110" y="37" fill="#c5a467" font-family="Cinzel, Georgia, serif" font-size="20" letter-spacing="6" text-anchor="middle">SANGEET</text><line x1="20" y1="48" x2="200" y2="48" stroke="#c5a467" stroke-width="0.9"/></svg>`,
  },
  {
    id: 'bdg-chapter-one',
    name: 'Chapter One Folio Stamp',
    category: 'badges',
    tags: ['chapter', 'editorial', 'folio', 'typography', 'minimal'],
    width: 240,
    height: 54,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 54"><text x="120" y="24" fill="#c5a467" font-family="Cormorant Garamond, Georgia, serif" font-style="italic" font-size="21" text-anchor="middle">Chapter One</text><line x1="68" y1="34" x2="172" y2="34" stroke="#c5a467" stroke-width="0.6" stroke-opacity="0.7"/><text x="120" y="47" fill="#c5a467" font-family="Montserrat, sans-serif" font-size="7.5" letter-spacing="4" text-anchor="middle">COLLECTION MMXXVI</text></svg>`,
  },
  {
    id: 'bdg-the-vows',
    name: 'The Vows Editorial Mark',
    category: 'wedding',
    tags: ['vows', 'wedding', 'editorial', 'typography', 'minimal'],
    width: 230,
    height: 56,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 56"><text x="115" y="26" fill="#c5a467" font-family="Italiana, Georgia, serif" font-size="20" letter-spacing="5" text-anchor="middle">THE VOWS</text><text x="115" y="44" fill="#c5a467" font-family="Montserrat, sans-serif" font-size="7.5" letter-spacing="4" fill-opacity="0.75" text-anchor="middle">SACRED PROMISES</text></svg>`,
  },
  {
    id: 'frm-deco-bracket',
    name: 'Art Deco Foil Corners',
    category: 'frames',
    tags: ['art deco', 'corners', 'foil', 'frame', 'editorial'],
    width: 320,
    height: 220,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220"><g fill="none" stroke="#c5a467" stroke-width="1"><path d="M12 48 L12 12 L48 12"/><path d="M18 38 L18 18 L38 18" stroke-opacity="0.55"/><path d="M272 12 L308 12 L308 48"/><path d="M282 18 L302 18 L302 38" stroke-opacity="0.55"/><path d="M12 172 L12 208 L48 208"/><path d="M18 182 L18 202 L38 202" stroke-opacity="0.55"/><path d="M272 208 L308 208 L308 172"/><path d="M282 202 L302 202 L302 182" stroke-opacity="0.55"/></g></svg>`,
  },
  {
    id: 'ind-jali-corner',
    name: 'Mughal Jali Lattice Corner',
    category: 'indian',
    tags: ['jali', 'mughal', 'indian', 'corner', 'gold'],
    width: 150,
    height: 150,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><g fill="none" stroke="#c5a467" stroke-width="0.9"><path d="M10 110 L10 26 Q10 10 26 10 L110 10"/><path d="M18 110 L18 32 Q18 18 32 18 L110 18" stroke-opacity="0.65"/><circle cx="28" cy="28" r="5"/><path d="M44 18 L52 10 M64 18 L72 10 M84 18 L92 10 M18 44 L10 52 M18 64 L10 72 M18 84 L10 92" stroke-opacity="0.55"/></g></svg>`,
  },
  {
    id: 'brs-warm-vignette',
    name: 'Atmospheric Warm Leak',
    category: 'brushes',
    tags: ['light leak', 'warm', 'ambient', 'studio', 'wash'],
    width: 340,
    height: 200,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 200"><defs><radialGradient id="wv" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#c99b7e" stop-opacity="0.34"/><stop offset="60%" stop-color="#c99b7e" stop-opacity="0.1"/><stop offset="100%" stop-color="#c99b7e" stop-opacity="0"/></radialGradient></defs><ellipse cx="170" cy="100" rx="156" ry="86" fill="url(#wv)"/></svg>`,
  },
  {
    id: 'div-double-hairline',
    name: 'Gallery Double Rule',
    category: 'dividers',
    tags: ['divider', 'hairline', 'minimal', 'editorial'],
    width: 320,
    height: 18,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 18"><line x1="10" y1="6" x2="310" y2="6" stroke="#c5a467" stroke-width="0.9"/><line x1="40" y1="12" x2="280" y2="12" stroke="#c5a467" stroke-width="0.5" stroke-opacity="0.65"/></svg>`,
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
