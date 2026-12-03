// Extensive Offline Vector Asset Library for AlbumCraft Studio
// All assets are original, royalty-free SVG vectors designed for high-DPI print scaling.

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
  // ─── INDIAN WEDDING & TRADITIONAL ──────────────────────────────────────────
  {
    id: 'ind-mandala-gold',
    name: 'Royal Gold Mandala',
    category: 'indian',
    tags: ['mandala', 'indian', 'wedding', 'gold', 'traditional', 'saree', 'circle'],
    width: 240,
    height: 240,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140"><g fill="none" stroke="#d4af37" stroke-width="1.6"><circle cx="70" cy="70" r="58"/><circle cx="70" cy="70" r="46" stroke-dasharray="5 3"/><circle cx="70" cy="70" r="32"/><circle cx="70" cy="70" r="14" fill="#d4af37" fill-opacity="0.22"/><path d="M70 12 L78 36 L70 48 L62 36 Z M70 128 L78 104 L70 92 L62 104 Z M12 70 L36 62 L48 70 L36 78 Z M128 70 L104 62 L92 70 L104 78 Z M29 29 L50 42 L50 50 L42 50 Z M111 29 L90 42 L90 50 L98 50 Z M29 111 L50 98 L50 90 L42 90 Z M111 111 L90 98 L90 90 L98 90 Z"/><circle cx="70" cy="70" r="5" fill="#f5d061"/></g></svg>`,
  },
  {
    id: 'ind-mandala-crimson',
    name: 'Crimson Mandala',
    category: 'indian',
    tags: ['mandala', 'red', 'crimson', 'indian', 'traditional', 'rangoli'],
    width: 220,
    height: 220,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140"><circle cx="70" cy="70" r="56" fill="#7a0d16" fill-opacity="0.22" stroke="#e5b84b" stroke-width="2"/><circle cx="70" cy="70" r="40" fill="none" stroke="#ff6b6b" stroke-width="1.5" stroke-dasharray="4 4"/><path d="M70 18 Q84 44 70 70 Q56 44 70 18 Z M70 122 Q84 96 70 70 Q56 96 70 122 Z M18 70 Q44 56 70 70 Q44 84 18 70 Z M122 70 Q96 56 70 70 Q96 84 122 70 Z" fill="#f5d061" fill-opacity="0.45" stroke="#d4af37" stroke-width="1.4"/><circle cx="70" cy="70" r="9" fill="#c9a84c"/></svg>`,
  },
  {
    id: 'ind-lotus-pink',
    name: 'Sacred Pink Lotus',
    category: 'indian',
    tags: ['lotus', 'flower', 'pink', 'indian', 'saree', 'halfsaree', 'traditional'],
    width: 220,
    height: 150,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 100"><g stroke="#d4af37" stroke-width="1.6"><path d="M70 10 C84 32 84 60 70 76 C56 60 56 32 70 10 Z" fill="#f06292"/><path d="M70 76 C48 64 36 42 36 22 C54 30 64 52 70 76 Z" fill="#ec407a"/><path d="M70 76 C92 64 104 42 104 22 C86 30 76 52 70 76 Z" fill="#ec407a"/><path d="M70 76 C42 76 18 62 10 42 C32 44 52 58 70 76 Z" fill="#f48fb1"/><path d="M70 76 C98 76 122 62 130 42 C108 44 88 58 70 76 Z" fill="#f48fb1"/><path d="M32 86 Q70 76 108 86" fill="none" stroke="#2e7d32" stroke-width="2.5"/></g></svg>`,
  },
  {
    id: 'ind-diya-festive',
    name: 'Festive Diya Lamp',
    category: 'indian',
    tags: ['diya', 'lamp', 'diwali', 'haldi', 'indian', 'gold', 'light'],
    width: 170,
    height: 170,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M60 14 C75 34 75 48 60 56 C45 48 45 34 60 14 Z" fill="#ffca28" stroke="#ff6f00" stroke-width="2"/><path d="M60 28 C66 38 66 46 60 50 C54 46 54 38 60 28 Z" fill="#fff59d"/><path d="M20 64 Q60 98 100 64 Q82 56 60 62 Q38 56 20 64 Z" fill="#8B0000" stroke="#d4af37" stroke-width="2.5"/><path d="M34 74 Q60 88 86 74" fill="none" stroke="#f5d061" stroke-width="1.6"/></svg>`,
  },
  {
    id: 'ind-kalash',
    name: 'Mangal Kalash',
    category: 'indian',
    tags: ['kalash', 'coconut', 'indian', 'wedding', 'sacred', 'traditional'],
    width: 170,
    height: 200,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140"><path d="M36 52 L22 30 Q40 36 48 50 Z M84 52 L98 30 Q80 36 72 50 Z M60 46 L60 20 Q50 32 54 46 Z" fill="#2e7d32"/><ellipse cx="60" cy="46" rx="18" ry="15" fill="#8d5524" stroke="#5d3a1a" stroke-width="1.5"/><path d="M38 60 Q60 54 82 60 L88 88 Q88 122 60 124 Q32 122 32 88 Z" fill="#d4af37" stroke="#8B0000" stroke-width="2"/><path d="M36 86 Q60 94 84 86" fill="none" stroke="#8B0000" stroke-width="2.5"/><circle cx="60" cy="103" r="6" fill="#c62828"/></svg>`,
  },
  {
    id: 'ind-marigold-toran',
    name: 'Marigold Toran Garland',
    category: 'indian',
    tags: ['toran', 'marigold', 'garland', 'haldi', 'indian', 'flower', 'orange', 'yellow'],
    width: 360,
    height: 100,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 90"><path d="M10 14 Q85 60 160 18 Q235 60 310 14" fill="none" stroke="#2e7d32" stroke-width="3.5"/><circle cx="42" cy="31" r="10" fill="#ff9800" stroke="#e65100" stroke-width="1"/><circle cx="80" cy="40" r="11" fill="#ffc107" stroke="#f57f17" stroke-width="1"/><circle cx="120" cy="32" r="10" fill="#ff9800"/><circle cx="160" cy="20" r="13" fill="#e65100" stroke="#ffd54f" stroke-width="1.5"/><circle cx="200" cy="32" r="10" fill="#ff9800"/><circle cx="240" cy="40" r="11" fill="#ffc107" stroke="#f57f17" stroke-width="1"/><circle cx="278" cy="31" r="10" fill="#ff9800"/><path d="M160 33 L160 56" stroke="#c9a84c" stroke-width="2"/><circle cx="160" cy="60" r="5" fill="#d32f2f"/></svg>`,
  },
  {
    id: 'ind-paisley-gold',
    name: 'Royal Paisley Motif',
    category: 'indian',
    tags: ['paisley', 'mango', 'indian', 'saree', 'gold', 'mehndi'],
    width: 150,
    height: 180,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120"><path d="M52 14 C78 14 86 42 78 72 C70 98 44 108 28 96 C12 84 18 58 34 48 C48 40 50 28 44 18 C46 15 49 14 52 14 Z" fill="#d4af37" fill-opacity="0.28" stroke="#d4af37" stroke-width="2.5"/><circle cx="48" cy="70" r="10" fill="#c62828" fill-opacity="0.7" stroke="#f5d061" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'ind-arch-mughal',
    name: 'Mughal Palace Arch',
    category: 'indian',
    tags: ['arch', 'mughal', 'palace', 'frame', 'indian', 'wedding', 'gold'],
    width: 240,
    height: 300,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 200"><path d="M14 190 L14 86 Q14 42 80 14 Q146 42 146 86 L146 190 Z" fill="none" stroke="#d4af37" stroke-width="3.2"/><path d="M24 182 L24 90 Q24 50 80 24 Q136 50 136 90 L136 182 Z" fill="none" stroke="#f5d061" stroke-width="1.2"/></svg>`,
  },
  {
    id: 'ind-peacock-feather',
    name: 'Peacock Feather Accent',
    category: 'indian',
    tags: ['peacock', 'feather', 'indian', 'teal', 'gold', 'saree', 'halfsaree'],
    width: 150,
    height: 220,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 150"><path d="M50 142 Q46 90 50 38" stroke="#c9a84c" stroke-width="2.5" fill="none"/><ellipse cx="50" cy="46" rx="28" ry="38" fill="#00796b" fill-opacity="0.78" stroke="#d4af37" stroke-width="1.5"/><ellipse cx="50" cy="44" rx="18" ry="25" fill="#1e88e5"/><ellipse cx="50" cy="42" rx="10" ry="14" fill="#1a237e"/><circle cx="50" cy="40" r="5" fill="#ffd54f"/></svg>`,
  },
  {
    id: 'ind-rangoli-star',
    name: 'Colorful Rangoli Star',
    category: 'indian',
    tags: ['rangoli', 'star', 'colorful', 'indian', 'festival', 'traditional'],
    width: 200,
    height: 200,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><polygon points="60,8 73,42 108,42 80,64 90,98 60,78 30,98 40,64 12,42 47,42" fill="#e91e63" fill-opacity="0.82" stroke="#ffd54f" stroke-width="2"/><polygon points="60,22 69,48 96,48 74,64 82,90 60,74 38,90 46,64 24,48 51,48" fill="#ff9800" fill-opacity="0.85"/><circle cx="60" cy="60" r="10" fill="#4a148c" stroke="#ffd54f" stroke-width="2"/></svg>`,
  },

  // ─── FLORAL & BOTANICAL ────────────────────────────────────────────────────
  {
    id: 'flr-rose-corner',
    name: 'Blush Rose Corner',
    category: 'floral',
    tags: ['rose', 'floral', 'pink', 'blush', 'corner', 'wedding', 'romantic'],
    width: 220,
    height: 220,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140"><path d="M18 110 C22 72 48 44 114 20" fill="none" stroke="#4caf50" stroke-width="2.5"/><ellipse cx="76" cy="36" rx="14" ry="7" transform="rotate(-25 76 36)" fill="#66bb6a"/><ellipse cx="32" cy="84" rx="14" ry="7" transform="rotate(-65 32 84)" fill="#81c784"/><circle cx="44" cy="44" r="22" fill="#f48fb1"/><circle cx="44" cy="44" r="14" fill="#ec407a"/><circle cx="44" cy="44" r="6" fill="#ad1457"/><circle cx="76" cy="26" r="12" fill="#f8bbd0"/><circle cx="24" cy="68" r="11" fill="#f8bbd0"/></svg>`,
  },
  {
    id: 'flr-watercolor-bouquet',
    name: 'Spring Floral Bouquet',
    category: 'floral',
    tags: ['floral', 'bouquet', 'spring', 'colorful', 'maternity', 'wedding'],
    width: 260,
    height: 180,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 120"><ellipse cx="42" cy="64" rx="26" ry="12" transform="rotate(-25 42 64)" fill="#66bb6a" fill-opacity="0.85"/><ellipse cx="138" cy="64" rx="26" ry="12" transform="rotate(25 138 64)" fill="#81c784" fill-opacity="0.85"/><circle cx="60" cy="52" r="20" fill="#ff8a80"/><circle cx="60" cy="52" r="9" fill="#d50000" fill-opacity="0.5"/><circle cx="120" cy="54" r="19" fill="#ffd180"/><circle cx="120" cy="54" r="8" fill="#ff6d00" fill-opacity="0.6"/><circle cx="90" cy="42" r="24" fill="#f48fb1"/><circle cx="90" cy="42" r="11" fill="#ec407a"/><circle cx="90" cy="76" r="14" fill="#ce93d8"/></svg>`,
  },
  {
    id: 'flr-eucalyptus-sprig',
    name: 'Eucalyptus Branch',
    category: 'floral',
    tags: ['leaf', 'eucalyptus', 'botanical', 'green', 'minimal', 'outdoor'],
    width: 240,
    height: 130,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 90"><path d="M12 68 Q90 36 168 24" fill="none" stroke="#388e3c" stroke-width="2.5"/><ellipse cx="45" cy="46" rx="14" ry="8" transform="rotate(-35 45 46)" fill="#81c784"/><ellipse cx="64" cy="62" rx="13" ry="8" transform="rotate(20 64 62)" fill="#66bb6a"/><ellipse cx="92" cy="34" rx="14" ry="8" transform="rotate(-30 92 34)" fill="#a5d6a7"/><ellipse cx="112" cy="48" rx="13" ry="8" transform="rotate(22 112 48)" fill="#66bb6a"/><ellipse cx="140" cy="24" rx="12" ry="7" transform="rotate(-20 140 24)" fill="#81c784"/></svg>`,
  },
  {
    id: 'flr-golden-wreath',
    name: 'Golden Laurel Wreath',
    category: 'floral',
    tags: ['wreath', 'gold', 'laurel', 'wedding', 'engagement', 'monogram'],
    width: 240,
    height: 240,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140"><circle cx="70" cy="70" r="52" fill="none" stroke="#c9a84c" stroke-width="1.6" stroke-dasharray="6 4"/><circle cx="70" cy="70" r="46" fill="none" stroke="#d4af37" stroke-width="1"/><path d="M70 12 C77 22 77 30 70 32 C63 30 63 22 70 12 Z M70 128 C77 118 77 110 70 108 C63 110 63 118 70 128 Z M12 70 C22 63 30 63 32 70 C30 77 22 77 12 70 Z M128 70 C118 63 110 63 108 70 C110 77 118 77 128 70 Z" fill="#c9a84c"/></svg>`,
  },
  {
    id: 'flr-cherry-blossom',
    name: 'Cherry Blossom Branch',
    category: 'floral',
    tags: ['cherry', 'blossom', 'sakura', 'pink', 'floral', 'maternity', 'prewedding'],
    width: 280,
    height: 150,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 110"><path d="M10 88 Q85 45 190 24" fill="none" stroke="#6d4c41" stroke-width="3.5" stroke-linecap="round"/><g fill="#f8bbd0" stroke="#f06292" stroke-width="1"><circle cx="62" cy="48" r="11"/><circle cx="118" cy="36" r="13"/><circle cx="158" cy="24" r="10"/><circle cx="94" cy="60" r="9"/></g><g fill="#ffeb3b"><circle cx="62" cy="48" r="3"/><circle cx="118" cy="36" r="3.5"/><circle cx="158" cy="24" r="2.8"/></g></svg>`,
  },
  {
    id: 'flr-sunflower',
    name: 'Golden Sunflower',
    category: 'floral',
    tags: ['sunflower', 'yellow', 'summer', 'outdoor', 'haldi', 'floral'],
    width: 170,
    height: 170,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><g fill="#ffca28" stroke="#f57f17" stroke-width="1"><ellipse cx="60" cy="24" rx="9" ry="20"/><ellipse cx="60" cy="96" rx="9" ry="20"/><ellipse cx="24" cy="60" rx="20" ry="9"/><ellipse cx="96" cy="60" rx="20" ry="9"/><ellipse cx="35" cy="35" rx="9" ry="18" transform="rotate(-45 35 35)"/><ellipse cx="85" cy="85" rx="9" ry="18" transform="rotate(-45 85 85)"/><ellipse cx="85" cy="35" rx="9" ry="18" transform="rotate(45 85 35)"/><ellipse cx="35" cy="85" rx="9" ry="18" transform="rotate(45 35 85)"/></g><circle cx="60" cy="60" r="18" fill="#5d4037"/></svg>`,
  },

  // ─── WEDDING & ROMANCE ─────────────────────────────────────────────────────
  {
    id: 'wed-rings-gold',
    name: 'Intertwined Wedding Rings',
    category: 'wedding',
    tags: ['rings', 'wedding', 'engagement', 'gold', 'diamond'],
    width: 160,
    height: 120,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 110"><circle cx="52" cy="62" r="28" fill="none" stroke="#d4af37" stroke-width="5.5"/><circle cx="88" cy="62" r="28" fill="none" stroke="#f5d061" stroke-width="5.5"/><polygon points="88,18 97,29 88,37 79,29" fill="#e3f2fd" stroke="#d4af37" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'wed-heart-gold',
    name: 'Gold Love Heart',
    category: 'wedding',
    tags: ['heart', 'love', 'wedding', 'prewedding', 'gold'],
    width: 130,
    height: 120,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 110"><path d="M60 98 C25 74 10 52 10 34 C10 18 22 8 36 8 C46 8 55 14 60 22 C65 14 74 8 84 8 C98 8 110 18 110 34 C110 52 95 74 60 98 Z" fill="#c9a84c" stroke="#f5d061" stroke-width="2"/></svg>`,
  },
  {
    id: 'wed-heart-coral',
    name: 'Rose Coral Heart',
    category: 'wedding',
    tags: ['heart', 'pink', 'coral', 'love', 'romantic', 'prewedding'],
    width: 130,
    height: 120,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 110"><path d="M60 98 C25 74 10 52 10 34 C10 18 22 8 36 8 C46 8 55 14 60 22 C65 14 74 8 84 8 C98 8 110 18 110 34 C110 52 95 74 60 98 Z" fill="#e91e63" fill-opacity="0.88" stroke="#f8bbd0" stroke-width="2"/></svg>`,
  },
  {
    id: 'wed-ribbon-banner',
    name: 'Gold Ribbon Banner',
    category: 'wedding',
    tags: ['ribbon', 'banner', 'title', 'gold', 'wedding', 'label'],
    width: 320,
    height: 80,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 80"><polygon points="10,20 44,20 44,68 10,68 24,44" fill="#9c7a24"/><polygon points="310,20 276,20 276,68 310,68 296,44" fill="#9c7a24"/><rect x="34" y="10" width="252" height="54" rx="4" fill="#d4af37" stroke="#f5d061" stroke-width="2"/></svg>`,
  },

  // ─── FRAMES & CORNERS ──────────────────────────────────────────────────────
  {
    id: 'frm-corner-gold',
    name: 'Gold Corner Flourish',
    category: 'frames',
    tags: ['corner', 'flourish', 'ornament', 'gold', 'frame', 'luxury'],
    width: 180,
    height: 180,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M10 110 L10 20 Q10 10 20 10 L110 10 M22 110 L22 30 Q22 22 30 22 L110 22 M10 45 C30 45 45 30 45 10" fill="none" stroke="#c9a84c" stroke-width="3" stroke-linecap="round"/><circle cx="22" cy="22" r="4" fill="#c9a84c"/></svg>`,
  },
  {
    id: 'frm-double-gold',
    name: 'Ornate Double Frame',
    category: 'frames',
    tags: ['frame', 'border', 'gold', 'luxury', 'wedding'],
    width: 360,
    height: 260,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 260"><rect x="8" y="8" width="344" height="244" fill="none" stroke="#c9a84c" stroke-width="3"/><rect x="18" y="18" width="324" height="224" fill="none" stroke="#f5d061" stroke-width="1.2"/><circle cx="18" cy="18" r="5" fill="#c9a84c"/><circle cx="342" cy="18" r="5" fill="#c9a84c"/><circle cx="18" cy="242" r="5" fill="#c9a84c"/><circle cx="342" cy="242" r="5" fill="#c9a84c"/></svg>`,
  },
  {
    id: 'frm-polaroid-tape',
    name: 'Washi Tape Strips',
    category: 'frames',
    tags: ['tape', 'washi', 'polaroid', 'scrapbook', 'modern', 'pastel'],
    width: 140,
    height: 45,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 45"><polygon points="6,6 134,6 128,39 12,39" fill="#f8bbd0" fill-opacity="0.72" stroke="#f48fb1" stroke-width="1"/></svg>`,
  },
  {
    id: 'frm-filmstrip',
    name: 'Cinema Filmstrip Bar',
    category: 'frames',
    tags: ['film', 'cinema', 'cinematic', 'retro', 'fashion', 'strip'],
    width: 340,
    height: 60,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 60"><rect x="0" y="0" width="340" height="60" fill="#111111"/><g fill="#f5f5f5"><rect x="14" y="10" width="20" height="14" rx="2"/><rect x="54" y="10" width="20" height="14" rx="2"/><rect x="94" y="10" width="20" height="14" rx="2"/><rect x="134" y="10" width="20" height="14" rx="2"/><rect x="174" y="10" width="20" height="14" rx="2"/><rect x="214" y="10" width="20" height="14" rx="2"/><rect x="254" y="10" width="20" height="14" rx="2"/><rect x="294" y="10" width="20" height="14" rx="2"/><rect x="14" y="36" width="20" height="14" rx="2"/><rect x="54" y="36" width="20" height="14" rx="2"/><rect x="94" y="36" width="20" height="14" rx="2"/><rect x="134" y="36" width="20" height="14" rx="2"/><rect x="174" y="36" width="20" height="14" rx="2"/><rect x="214" y="36" width="20" height="14" rx="2"/><rect x="254" y="36" width="20" height="14" rx="2"/><rect x="294" y="36" width="20" height="14" rx="2"/></g></svg>`,
  },

  // ─── BIRTHDAY & CELEBRATION ────────────────────────────────────────────────
  {
    id: 'bday-balloons',
    name: 'Party Balloon Bouquet',
    category: 'birthday',
    tags: ['balloon', 'birthday', 'party', 'colorful', 'celebration'],
    width: 180,
    height: 240,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 190"><path d="M44 98 Q56 140 70 178 M72 86 Q72 135 70 178 M98 100 Q84 140 70 178" fill="none" stroke="#bdbdbd" stroke-width="1.5"/><ellipse cx="44" cy="58" rx="24" ry="30" fill="#ff5252"/><ellipse cx="98" cy="62" rx="24" ry="30" fill="#40c4ff"/><ellipse cx="72" cy="44" rx="26" ry="32" fill="#ffd740"/><ellipse cx="64" cy="34" rx="6" ry="10" fill="#ffffff" fill-opacity="0.45"/></svg>`,
  },
  {
    id: 'bday-cake',
    name: 'Celebration Cake',
    category: 'birthday',
    tags: ['cake', 'birthday', 'candles', 'party', 'sweet'],
    width: 170,
    height: 170,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140"><rect x="44" y="26" width="6" height="22" fill="#4fc3f7"/><rect x="67" y="22" width="6" height="26" fill="#ff8a65"/><rect x="90" y="26" width="6" height="22" fill="#ba68c8"/><circle cx="47" cy="20" r="4" fill="#ffca28"/><circle cx="70" cy="16" r="4" fill="#ffca28"/><circle cx="93" cy="20" r="4" fill="#ffca28"/><rect x="34" y="48" width="72" height="28" rx="6" fill="#f48fb1"/><rect x="22" y="76" width="96" height="38" rx="8" fill="#ec407a"/><path d="M22 86 Q34 94 46 86 Q58 94 70 86 Q82 94 94 86 Q106 94 118 86" fill="none" stroke="#fff8e1" stroke-width="4"/></svg>`,
  },
  {
    id: 'bday-confetti',
    name: 'Colorful Confetti Burst',
    category: 'birthday',
    tags: ['confetti', 'party', 'birthday', 'colorful', 'sparkle'],
    width: 280,
    height: 180,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 140"><circle cx="34" cy="34" r="6" fill="#ff5252"/><circle cx="176" cy="40" r="7" fill="#40c4ff"/><circle cx="110" cy="22" r="5" fill="#ffd740"/><circle cx="52" cy="106" r="6" fill="#69f0ae"/><circle cx="164" cy="110" r="6" fill="#e040fb"/><rect x="74" y="46" width="14" height="6" rx="2" transform="rotate(30 74 46)" fill="#ffab40"/><rect x="136" y="72" width="14" height="6" rx="2" transform="rotate(-25 136 72)" fill="#18ffff"/><polygon points="108,82 114,94 126,96 116,104 119,116 108,110 97,116 100,104 90,96 102,94" fill="#ffd740"/></svg>`,
  },
  {
    id: 'bday-bunting',
    name: 'Festival Pennant Bunting',
    category: 'birthday',
    tags: ['bunting', 'flags', 'birthday', 'party', 'banner', 'colorful'],
    width: 360,
    height: 90,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 80"><path d="M8 10 Q160 36 312 10" fill="none" stroke="#ffffff" stroke-width="2"/><polygon points="24,14 58,20 38,54" fill="#ff5252"/><polygon points="72,20 106,24 88,58" fill="#ffd740"/><polygon points="120,24 154,26 137,62" fill="#40c4ff"/><polygon points="168,26 202,24 185,62" fill="#69f0ae"/><polygon points="216,24 250,20 232,58" fill="#e040fb"/><polygon points="264,20 298,14 282,54" fill="#ff6e40"/></svg>`,
  },
  {
    id: 'bday-crown',
    name: 'Golden Party Crown',
    category: 'birthday',
    tags: ['crown', 'king', 'queen', 'princess', 'birthday', 'baby', 'gold'],
    width: 160,
    height: 120,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 100"><polygon points="16,78 10,28 42,52 70,18 98,52 130,28 124,78" fill="#ffd54f" stroke="#c9a84c" stroke-width="3"/><circle cx="70" cy="16" r="5" fill="#e91e63"/><circle cx="10" cy="26" r="4" fill="#29b6f6"/><circle cx="130" cy="26" r="4" fill="#29b6f6"/><rect x="16" y="78" width="108" height="10" rx="3" fill="#c9a84c"/></svg>`,
  },

  // ─── BABY & MATERNITY ──────────────────────────────────────────────────────
  {
    id: 'baby-rainbow',
    name: 'Pastel Rainbow',
    category: 'baby',
    tags: ['rainbow', 'pastel', 'baby', 'maternity', 'cute', 'colorful'],
    width: 240,
    height: 150,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><path d="M26 98 A74 74 0 0 1 174 98" fill="none" stroke="#ff8a80" stroke-width="11" stroke-linecap="round"/><path d="M40 98 A60 60 0 0 1 160 98" fill="none" stroke="#ffd180" stroke-width="11" stroke-linecap="round"/><path d="M54 98 A46 46 0 0 1 146 98" fill="none" stroke="#80d8ff" stroke-width="11" stroke-linecap="round"/><path d="M68 98 A32 32 0 0 1 132 98" fill="none" stroke="#b9f6ca" stroke-width="11" stroke-linecap="round"/><circle cx="30" cy="98" r="14" fill="#ffffff"/><circle cx="170" cy="98" r="14" fill="#ffffff"/></svg>`,
  },
  {
    id: 'baby-cloud-stars',
    name: 'Dreamy Cloud & Stars',
    category: 'baby',
    tags: ['cloud', 'stars', 'baby', 'maternity', 'dream', 'cute'],
    width: 220,
    height: 150,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 120"><path d="M44 86 Q24 86 24 68 Q24 52 40 50 Q46 30 70 30 Q92 30 100 46 Q114 44 122 56 Q134 58 134 72 Q134 86 116 86 Z" fill="#e1f5fe" stroke="#81d4fa" stroke-width="2"/><polygon points="146,24 150,34 160,35 152,42 154,52 146,47 138,52 140,42 132,35 142,34" fill="#ffd54f"/><polygon points="34,24 37,31 44,32 39,37 40,44 34,40 28,44 29,37 24,32 31,31" fill="#ffd54f"/></svg>`,
  },
  {
    id: 'baby-footprints',
    name: 'Tiny Baby Footprints',
    category: 'baby',
    tags: ['footprints', 'baby', 'newborn', 'maternity', 'pink'],
    width: 150,
    height: 150,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><g fill="#f48fb1"><ellipse cx="40" cy="70" rx="11" ry="18" transform="rotate(-12 40 70)"/><circle cx="30" cy="46" r="4"/><circle cx="38" cy="43" r="3.5"/><circle cx="45" cy="45" r="3"/><circle cx="51" cy="49" r="2.8"/><ellipse cx="78" cy="64" rx="11" ry="18" transform="rotate(12 78 64)"/><circle cx="67" cy="42" r="2.8"/><circle cx="74" cy="39" r="3"/><circle cx="81" cy="39" r="3.5"/><circle cx="88" cy="42" r="4"/></g></svg>`,
  },

  // ─── BRUSH STROKES & SPLASHES (CANVA-STYLE) ────────────────────────────────
  {
    id: 'brs-gold-stroke',
    name: 'Gold Paint Brush Stroke',
    category: 'brushes',
    tags: ['brush', 'paint', 'gold', 'stroke', 'canva', 'accent', 'highlight'],
    width: 300,
    height: 70,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 70"><path d="M16 26 Q90 10 175 20 Q245 28 286 18 Q294 36 278 48 Q205 60 120 50 Q45 42 12 50 Z" fill="#d4af37" fill-opacity="0.82"/></svg>`,
  },
  {
    id: 'brs-blush-stroke',
    name: 'Blush Watercolor Splash',
    category: 'brushes',
    tags: ['brush', 'watercolor', 'pink', 'blush', 'splash', 'pastel'],
    width: 280,
    height: 90,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 90"><path d="M18 34 Q86 12 165 26 Q230 36 264 20 Q272 52 248 68 Q175 82 95 70 Q34 62 12 66 Z" fill="#f48fb1" fill-opacity="0.55"/></svg>`,
  },
  {
    id: 'brs-teal-stroke',
    name: 'Teal Watercolor Wash',
    category: 'brushes',
    tags: ['brush', 'watercolor', 'teal', 'blue', 'outdoor', 'splash'],
    width: 280,
    height: 90,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 90"><path d="M16 30 Q95 14 170 28 Q240 40 268 24 Q274 56 246 72 Q165 82 82 68 Q28 58 14 66 Z" fill="#26a69a" fill-opacity="0.55"/></svg>`,
  },

  // ─── DIVIDERS & BADGES ─────────────────────────────────────────────────────
  {
    id: 'div-royal-gold',
    name: 'Royal Diamond Divider',
    category: 'dividers',
    tags: ['divider', 'line', 'gold', 'diamond', 'wedding', 'luxury'],
    width: 340,
    height: 50,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 40"><line x1="10" y1="20" x2="125" y2="20" stroke="#c9a84c" stroke-width="2"/><line x1="175" y1="20" x2="290" y2="20" stroke="#c9a84c" stroke-width="2"/><polygon points="150,7 165,20 150,33 135,20" fill="none" stroke="#c9a84c" stroke-width="2"/><circle cx="150" cy="20" r="3.5" fill="#f5d061"/></svg>`,
  },
  {
    id: 'div-floral-vine',
    name: 'Floral Vine Divider',
    category: 'dividers',
    tags: ['divider', 'floral', 'vine', 'gold', 'organic'],
    width: 340,
    height: 60,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 50"><path d="M18 25 Q84 10 150 25 Q216 40 282 25" fill="none" stroke="#d4af37" stroke-width="2.2"/><circle cx="150" cy="25" r="5" fill="#f5d061"/><path d="M90 19 C96 10 108 12 104 20 Z M210 31 C204 40 192 38 196 30 Z" fill="#d4af37"/></svg>`,
  },
  {
    id: 'bdg-save-date',
    name: 'Save the Date Pill',
    category: 'badges',
    tags: ['badge', 'save the date', 'wedding', 'engagement', 'gold', 'sticker'],
    width: 220,
    height: 85,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 85"><rect x="4" y="4" width="212" height="77" rx="38" fill="#1a1008" stroke="#d4af37" stroke-width="2.5"/><text x="110" y="50" fill="#f5d061" font-family="Georgia, serif" font-style="italic" font-size="22" text-anchor="middle">Save the Date</text></svg>`,
  },
  {
    id: 'bdg-shubh-vivah',
    name: 'Shubh Vivah Stamp',
    category: 'badges',
    tags: ['badge', 'shubh vivah', 'indian', 'wedding', 'red', 'gold', 'sticker'],
    width: 220,
    height: 88,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 88"><rect x="4" y="4" width="212" height="80" rx="12" fill="#6b0f1a" stroke="#f5d061" stroke-width="3"/><rect x="10" y="10" width="200" height="68" rx="8" fill="none" stroke="#d4af37" stroke-width="1"/><text x="110" y="52" fill="#f5d061" font-family="Georgia, serif" font-weight="bold" font-size="22" text-anchor="middle">SHUBH VIVAH</text></svg>`,
  },
  {
    id: 'bdg-haldi',
    name: 'Haldi Ceremony Stamp',
    category: 'badges',
    tags: ['badge', 'haldi', 'indian', 'yellow', 'turmeric', 'sticker'],
    width: 200,
    height: 82,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 82"><rect x="4" y="4" width="192" height="74" rx="37" fill="#ffb300" stroke="#e65100" stroke-width="3"/><text x="100" y="49" fill="#4a1c00" font-family="Georgia, serif" font-weight="bold" font-size="22" text-anchor="middle">HALDI</text></svg>`,
  },
  {
    id: 'bdg-mehndi',
    name: 'Mehndi Night Stamp',
    category: 'badges',
    tags: ['badge', 'mehndi', 'henna', 'indian', 'green', 'sticker'],
    width: 200,
    height: 82,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 82"><rect x="4" y="4" width="192" height="74" rx="37" fill="#1b5e20" stroke="#d4af37" stroke-width="3"/><text x="100" y="49" fill="#f5d061" font-family="Georgia, serif" font-weight="bold" font-size="22" text-anchor="middle">MEHNDI</text></svg>`,
  },
  {
    id: 'bdg-sangeet',
    name: 'Sangeet Gala Stamp',
    category: 'badges',
    tags: ['badge', 'sangeet', 'music', 'indian', 'purple', 'sticker'],
    width: 200,
    height: 82,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 82"><rect x="4" y="4" width="192" height="74" rx="37" fill="#4a148c" stroke="#f5d061" stroke-width="3"/><text x="100" y="49" fill="#ffffff" font-family="Georgia, serif" font-weight="bold" font-size="22" text-anchor="middle">SANGEET</text></svg>`,
  },
  {
    id: 'bdg-happy-bday',
    name: 'Happy Birthday Ribbon',
    category: 'badges',
    tags: ['badge', 'birthday', 'party', 'colorful', 'sticker'],
    width: 220,
    height: 85,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 85"><rect x="4" y="4" width="212" height="77" rx="14" fill="#d81b60" stroke="#ffd54f" stroke-width="3"/><text x="110" y="51" fill="#ffffff" font-family="Georgia, serif" font-weight="bold" font-size="21" text-anchor="middle">Happy Birthday!</text></svg>`,
  },
  {
    id: 'bdg-welcome-baby',
    name: 'Welcome Little One',
    category: 'badges',
    tags: ['badge', 'baby', 'maternity', 'pink', 'sticker'],
    width: 220,
    height: 82,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 82"><rect x="4" y="4" width="212" height="74" rx="37" fill="#fce4ec" stroke="#ec407a" stroke-width="3"/><text x="110" y="49" fill="#ad1457" font-family="Georgia, serif" font-style="italic" font-size="20" text-anchor="middle">Welcome Little One</text></svg>`,
  },
  {
    id: 'bdg-wax-seal',
    name: 'Crimson Wax Seal',
    category: 'badges',
    tags: ['wax', 'seal', 'stamp', 'crimson', 'wedding', 'luxury'],
    width: 120,
    height: 120,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="46" fill="#8B0000" stroke="#c9a84c" stroke-width="2"/><circle cx="60" cy="60" r="34" fill="#a31515" stroke="#d4af37" stroke-width="1.5"/><text x="60" y="67" fill="#f5d061" font-family="Georgia, serif" font-style="italic" font-size="26" text-anchor="middle">♥</text></svg>`,
  },
];

// Curated open-source Lucide icon SVG paths bundled for instant offline vector coloring
const LUCIDE_ICON_SPECS: Array<{
  id: string;
  name: string;
  category: AssetCategory;
  tags: string[];
  color: string;
  paths: string;
}> = [
  { id: 'ico-camera', name: 'Studio Camera', category: 'badges', tags: ['camera', 'photo', 'studio', 'icon'], color: '#d4af37', paths: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>' },
  { id: 'ico-sparkles', name: 'Magic Sparkles', category: 'wedding', tags: ['sparkle', 'magic', 'star', 'glitter'], color: '#ffd54f', paths: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>' },
  { id: 'ico-flower2', name: 'Minimal Blossom', category: 'floral', tags: ['flower', 'blossom', 'minimal', 'icon'], color: '#f48fb1', paths: '<path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"/><circle cx="12" cy="8" r="2"/><path d="M12 10v12"/><path d="M12 22c4.2 0 7-1.7 7-5-4.2 0-7 1.7-7 5Z"/><path d="M12 22c-4.2 0-7-1.7-7-5 4.2 0 7 1.7 7 5Z"/>' },
  { id: 'ico-gift', name: 'Birthday Gift Box', category: 'birthday', tags: ['gift', 'present', 'birthday', 'party'], color: '#ff5252', paths: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>' },
  { id: 'ico-music', name: 'Sangeet Music Note', category: 'indian', tags: ['music', 'sangeet', 'dance', 'party'], color: '#ba68c8', paths: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>' },
  { id: 'ico-sun', name: 'Golden Sunshine', category: 'floral', tags: ['sun', 'outdoor', 'summer', 'golden'], color: '#ffb300', paths: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>' },
  { id: 'ico-moon', name: 'Crescent Moon', category: 'baby', tags: ['moon', 'night', 'baby', 'sleep'], color: '#90caf9', paths: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>' },
  { id: 'ico-gem', name: 'Engagement Diamond', category: 'wedding', tags: ['diamond', 'gem', 'engagement', 'ring', 'luxury'], color: '#80deea', paths: '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>' },
  { id: 'ico-award', name: 'Celebration Rosette', category: 'badges', tags: ['award', 'medal', 'rosette', 'milestone'], color: '#d4af37', paths: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>' },
  { id: 'ico-mountain', name: 'Outdoor Peaks', category: 'dividers', tags: ['mountain', 'outdoor', 'travel', 'nature'], color: '#4db6ac', paths: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>' },
  { id: 'ico-calendar', name: 'Save Date Icon', category: 'wedding', tags: ['calendar', 'date', 'wedding', 'event'], color: '#f48fb1', paths: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>' },
  { id: 'ico-map-pin', name: 'Venue Pin', category: 'badges', tags: ['location', 'venue', 'pin', 'map'], color: '#ef5350', paths: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>' },
];

export const ALL_ASSETS: DesignAsset[] = [
  ...DESIGN_ASSETS,
  ...LUCIDE_ICON_SPECS.map((spec) => ({
    id: spec.id,
    name: spec.name,
    category: spec.category,
    tags: spec.tags,
    width: 120,
    height: 120,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${spec.color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${spec.paths}</svg>`,
  })),
];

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
