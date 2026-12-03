import type { AlbumTemplate } from '../types/album';

// Handcrafted 2026 Studio-Grade Flush-Mount & Editorial Templates
// Inspired by Pixellu SmartAlbums, Fundy Designer, and Canva Pro Editorial
export const FLAGSHIP_EDITORIAL_TEMPLATES: AlbumTemplate[] = [
  {
    id: 'flag-wed-arch-spread',
    name: 'Udaipur Palace Arch Spread',
    category: 'wedding',
    style: 'luxury',
    photoCount: 3,
    photoSlots: [
      { id: 's1', x: 4, y: 8, width: 32, height: 84, shape: 'arch', borderColor: '#c5a467', borderWidth: 1.5, shadow: true, label: 'Bride Arch' },
      { id: 's2', x: 52, y: 10, width: 44, height: 48, shape: 'rect', borderColor: '#f8f3eb', borderWidth: 6, shadow: true, label: 'Ceremony Wide' },
      { id: 's3', x: 70, y: 63, width: 26, height: 29, shape: 'rect', borderColor: '#c5a467', borderWidth: 1, shadow: true, label: 'Detail' },
    ],
    textSlots: [
      { id: 't1', x: 52, y: 64, width: 17, height: 12, placeholder: 'Aarav & Meera', fontFamily: 'Cormorant Garamond', fontSize: 22, fontStyle: 'italic', fill: '#f6efe4', align: 'left' },
      { id: 't2', x: 52, y: 78, width: 17, height: 8, placeholder: 'NOV 2026', fontFamily: 'Montserrat', fontSize: 9, fontStyle: 'normal', fill: '#c5a467', align: 'left', letterSpacing: 4 },
    ],
    background: {
      fill: '#171311',
      gradient: { type: 'linear', stops: [{ offset: 0, color: '#171311' }, { offset: 1, color: '#2b221c' }] },
    },
    decorations: [
      { id: 'd1', type: 'shape', shapeType: 'rect', x: 2, y: 3, width: 96, height: 94, fill: 'transparent', stroke: '#c5a467', strokeWidth: 0.9, opacity: 0.4 },
      { id: 'd2', type: 'ornament', assetId: 'flr-botanical-corner', x: 38, y: 6, width: 11, height: 18, opacity: 0.75 },
    ],
    tags: ['wedding', 'luxury', 'arch', 'editorial', '2026'],
    previewColor: '#171311',
    isSpread: true,
  },
  {
    id: 'flag-wed-gallery-mat',
    name: 'Museum Matted Diptych',
    category: 'wedding',
    style: 'minimal',
    photoCount: 2,
    photoSlots: [
      { id: 's1', x: 6, y: 12, width: 41, height: 70, shape: 'rect', shadow: true, label: 'Left Portrait' },
      { id: 's2', x: 53, y: 12, width: 41, height: 70, shape: 'rect', shadow: true, label: 'Right Portrait' },
    ],
    textSlots: [
      { id: 't1', x: 10, y: 85, width: 80, height: 6, placeholder: 'THE WEDDING STORY', fontFamily: 'Italiana', fontSize: 18, fontStyle: 'normal', fill: '#2d241e', align: 'center', letterSpacing: 5 },
      { id: 't2', x: 20, y: 92, width: 60, height: 4, placeholder: 'CHAPTER ONE  •  CEREMONY', fontFamily: 'Montserrat', fontSize: 9, fontStyle: 'normal', fill: '#8a7a6b', align: 'center', letterSpacing: 3 },
    ],
    background: {
      fill: '#f8f3eb',
      gradient: { type: 'linear', stops: [{ offset: 0, color: '#f8f3eb' }, { offset: 1, color: '#efe5d6' }] },
    },
    decorations: [
      { id: 'd1', type: 'ornament', assetId: 'div-editorial-line', x: 35, y: 4, width: 30, height: 4, opacity: 0.8 },
    ],
    tags: ['wedding', 'minimal', 'museum', 'mat', 'editorial'],
    previewColor: '#f8f3eb',
    isSpread: true,
  },
  {
    id: 'flag-wed-polaroid-story',
    name: 'Linen Polaroid Montage',
    category: 'wedding',
    style: 'collage',
    photoCount: 4,
    photoSlots: [
      { id: 's1', x: 4, y: 6, width: 44, height: 88, shape: 'rect', shadow: true, label: 'Full Left' },
      { id: 's2', x: 53, y: 10, width: 22, height: 44, shape: 'polaroid', rotation: -3, shadow: true, label: 'Polaroid 1' },
      { id: 's3', x: 74, y: 14, width: 22, height: 44, shape: 'polaroid', rotation: 2.5, shadow: true, label: 'Polaroid 2' },
      { id: 's4', x: 60, y: 50, width: 26, height: 42, shape: 'polaroid', rotation: -1.5, shadow: true, label: 'Polaroid 3' },
    ],
    textSlots: [
      { id: 't1', x: 52, y: 4, width: 44, height: 5, placeholder: 'Candid Moments', fontFamily: 'Great Vibes', fontSize: 22, fontStyle: 'normal', fill: '#3d3026', align: 'center' },
    ],
    background: {
      fill: '#f3ece1',
      gradient: { type: 'linear', stops: [{ offset: 0, color: '#f5efe6' }, { offset: 1, color: '#e8ddd0' }] },
    },
    decorations: [
      { id: 'd1', type: 'ornament', assetId: 'frm-kraft-tape', x: 59, y: 8, width: 10, height: 4, opacity: 0.85 },
      { id: 'd2', type: 'ornament', assetId: 'frm-kraft-tape', x: 80, y: 12, width: 10, height: 4, opacity: 0.85 },
    ],
    tags: ['wedding', 'polaroid', 'candid', 'linen', '2026'],
    previewColor: '#f3ece1',
    isSpread: true,
  },
  {
    id: 'flag-prewed-cinematic',
    name: 'Golden Hour Overlap',
    category: 'prewedding',
    style: 'cinematic',
    photoCount: 2,
    photoSlots: [
      { id: 's1', x: 0, y: 0, width: 68, height: 100, shape: 'rect', label: 'Hero Landscape' },
      { id: 's2', x: 56, y: 14, width: 38, height: 66, shape: 'rect', borderColor: '#f7ede5', borderWidth: 8, shadow: true, label: 'Inset Portrait' },
    ],
    textSlots: [
      { id: 't1', x: 56, y: 84, width: 38, height: 7, placeholder: 'BEFORE FOREVER', fontFamily: 'Italiana', fontSize: 20, fontStyle: 'normal', fill: '#2c221d', align: 'center', letterSpacing: 4 },
      { id: 't2', x: 56, y: 91, width: 38, height: 5, placeholder: 'PRE-WEDDING EDITORIAL', fontFamily: 'Montserrat', fontSize: 8, fontStyle: 'normal', fill: '#8a6f60', align: 'center', letterSpacing: 3 },
    ],
    background: {
      fill: '#f7ede5',
      gradient: { type: 'linear', stops: [{ offset: 0, color: '#f7ede5' }, { offset: 1, color: '#ead6c8' }] },
    },
    decorations: [
      { id: 'd1', type: 'ornament', assetId: 'brs-gold-flare', x: 64, y: 4, width: 32, height: 22, opacity: 0.55 },
    ],
    tags: ['prewedding', 'cinematic', 'overlap', 'editorial'],
    previewColor: '#f7ede5',
    isSpread: true,
  },
  {
    id: 'flag-prewed-pill',
    name: 'Editorial Pill Trio',
    category: 'prewedding',
    style: 'modern',
    photoCount: 3,
    photoSlots: [
      { id: 's1', x: 6, y: 12, width: 26, height: 74, shape: 'pill', borderColor: '#c5a467', borderWidth: 1, shadow: true, label: 'Left' },
      { id: 's2', x: 37, y: 8, width: 26, height: 78, shape: 'pill', borderColor: '#c5a467', borderWidth: 1, shadow: true, label: 'Center' },
      { id: 's3', x: 68, y: 12, width: 26, height: 74, shape: 'pill', borderColor: '#c5a467', borderWidth: 1, shadow: true, label: 'Right' },
    ],
    textSlots: [
      { id: 't1', x: 20, y: 90, width: 60, height: 6, placeholder: 'JUST THE TWO OF US', fontFamily: 'Montserrat', fontSize: 11, fontStyle: 'normal', fill: '#f3e5c8', align: 'center', letterSpacing: 6 },
    ],
    background: {
      fill: '#151c24',
      gradient: { type: 'linear', stops: [{ offset: 0, color: '#151c24' }, { offset: 1, color: '#263442' }] },
    },
    decorations: [
      { id: 'd1', type: 'ornament', assetId: 'flr-rose-lineart', x: 88, y: 74, width: 10, height: 22, opacity: 0.7 },
    ],
    tags: ['prewedding', 'pill', 'trio', 'modern'],
    previewColor: '#151c24',
    isSpread: true,
  },
  {
    id: 'flag-eng-emerald-cameo',
    name: 'Emerald Cameo Engagement',
    category: 'engagement',
    style: 'luxury',
    photoCount: 3,
    photoSlots: [
      { id: 's1', x: 4, y: 8, width: 44, height: 84, shape: 'rect', borderColor: '#c5a467', borderWidth: 1.5, shadow: true, label: 'Main Portrait' },
      { id: 's2', x: 54, y: 12, width: 20, height: 34, shape: 'circle', borderColor: '#c5a467', borderWidth: 2, shadow: true, label: 'Ring Detail' },
      { id: 's3', x: 54, y: 52, width: 42, height: 40, shape: 'rect', borderColor: '#c5a467', borderWidth: 1, shadow: true, label: 'Couple Shot' },
    ],
    textSlots: [
      { id: 't1', x: 76, y: 18, width: 20, height: 10, placeholder: 'She Said Yes', fontFamily: 'Great Vibes', fontSize: 22, fontStyle: 'normal', fill: '#f5efe6', align: 'center' },
      { id: 't2', x: 76, y: 30, width: 20, height: 6, placeholder: 'THE RING CEREMONY', fontFamily: 'Montserrat', fontSize: 8, fontStyle: 'normal', fill: '#c5a467', align: 'center', letterSpacing: 2 },
    ],
    background: {
      fill: '#10211c',
      gradient: { type: 'linear', stops: [{ offset: 0, color: '#10211c' }, { offset: 1, color: '#1d3930' }] },
    },
    decorations: [
      { id: 'd1', type: 'ornament', assetId: 'bdg-wax-seal', x: 82, y: 37, width: 8, height: 11, opacity: 0.9 },
    ],
    tags: ['engagement', 'emerald', 'circle', 'luxury'],
    previewColor: '#10211c',
    isSpread: true,
  },
  {
    id: 'flag-saree-kanjeevaram',
    name: 'Royal Silk Heritage Arch',
    category: 'saree',
    style: 'traditional',
    photoCount: 3,
    photoSlots: [
      { id: 's1', x: 5, y: 10, width: 36, height: 80, shape: 'arch', borderColor: '#c5a467', borderWidth: 2, shadow: true, label: 'Full Drape' },
      { id: 's2', x: 53, y: 10, width: 42, height: 42, shape: 'rect', borderColor: '#c5a467', borderWidth: 1.5, shadow: true, label: 'Jewellery' },
      { id: 's3', x: 53, y: 56, width: 42, height: 34, shape: 'rect', borderColor: '#c5a467', borderWidth: 1.5, shadow: true, label: 'Family' },
    ],
    textSlots: [
      { id: 't1', x: 42, y: 46, width: 10, height: 10, placeholder: '2026', fontFamily: 'Cinzel', fontSize: 13, fontStyle: 'bold', fill: '#c5a467', align: 'center', letterSpacing: 3 },
    ],
    background: {
      fill: '#3b0b13',
      gradient: { type: 'linear', stops: [{ offset: 0, color: '#3b0b13' }, { offset: 1, color: '#631421' }] },
    },
    decorations: [
      { id: 'd1', type: 'shape', shapeType: 'rect', x: 2, y: 3, width: 96, height: 94, fill: 'transparent', stroke: '#c5a467', strokeWidth: 1, opacity: 0.45 },
      { id: 'd2', type: 'ornament', assetId: 'ind-mandala-gold', x: 42.5, y: 74, width: 9, height: 13, opacity: 0.7 },
    ],
    tags: ['saree', 'traditional', 'arch', 'silk'],
    previewColor: '#3b0b13',
    isSpread: true,
  },
  {
    id: 'flag-halfsaree-ivory',
    name: 'Langa Voni Fine Ivory',
    category: 'halfSaree',
    style: 'traditional',
    photoCount: 3,
    photoSlots: [
      { id: 's1', x: 6, y: 12, width: 38, height: 76, shape: 'arch', borderColor: '#c5a467', borderWidth: 1.5, shadow: true, label: 'Portrait' },
      { id: 's2', x: 54, y: 18, width: 20, height: 64, shape: 'pill', borderColor: '#c5a467', borderWidth: 1.2, shadow: true, label: 'Pose 2' },
      { id: 's3', x: 77, y: 18, width: 18, height: 64, shape: 'rect', borderColor: '#c5a467', borderWidth: 1.2, shadow: true, label: 'Pose 3' },
    ],
    textSlots: [
      { id: 't1', x: 54, y: 6, width: 41, height: 7, placeholder: 'GRACE & TRADITION', fontFamily: 'Cinzel', fontSize: 16, fontStyle: 'normal', fill: '#4a1824', align: 'center', letterSpacing: 4 },
    ],
    background: {
      fill: '#fbf4e4',
      gradient: { type: 'linear', stops: [{ offset: 0, color: '#fbf4e4' }, { offset: 1, color: '#f3e1bc' }] },
    },
    decorations: [
      { id: 'd1', type: 'ornament', assetId: 'ind-lotus-line', x: 69, y: 85, width: 12, height: 11, opacity: 0.85 },
    ],
    tags: ['halfSaree', 'ivory', 'arch', 'editorial'],
    previewColor: '#fbf4e4',
    isSpread: true,
  },
  {
    id: 'flag-baby-oatmeal',
    name: 'Oatmeal Newborn Story',
    category: 'baby',
    style: 'minimal',
    photoCount: 3,
    photoSlots: [
      { id: 's1', x: 6, y: 10, width: 40, height: 80, shape: 'arch', borderColor: '#ffffff', borderWidth: 5, shadow: true, label: 'Newborn Hero' },
      { id: 's2', x: 54, y: 10, width: 20, height: 34, shape: 'circle', borderColor: '#ffffff', borderWidth: 5, shadow: true, label: 'Tiny Hands' },
      { id: 's3', x: 54, y: 52, width: 40, height: 38, shape: 'rect', borderColor: '#ffffff', borderWidth: 5, shadow: true, label: 'Sleeping' },
    ],
    textSlots: [
      { id: 't1', x: 76, y: 16, width: 19, height: 10, placeholder: 'Little Soul', fontFamily: 'Lora', fontSize: 20, fontStyle: 'italic', fill: '#4a403a', align: 'center' },
      { id: 't2', x: 76, y: 28, width: 19, height: 6, placeholder: 'DAYS OLD', fontFamily: 'Plus Jakarta Sans', fontSize: 8, fontStyle: 'normal', fill: '#8d7d74', align: 'center', letterSpacing: 3 },
    ],
    background: {
      fill: '#f9f4ef',
      gradient: { type: 'linear', stops: [{ offset: 0, color: '#f9f4ef' }, { offset: 1, color: '#efe3d9' }] },
    },
    decorations: [
      { id: 'd1', type: 'ornament', assetId: 'flr-watercolor-blush', x: 70, y: 4, width: 28, height: 22, opacity: 0.45 },
    ],
    tags: ['baby', 'newborn', 'oatmeal', 'arch', 'minimal'],
    previewColor: '#f9f4ef',
    isSpread: true,
  },
  {
    id: 'flag-maternity-glow',
    name: 'Silk Dusk Maternity',
    category: 'maternity',
    style: 'floral',
    photoCount: 2,
    photoSlots: [
      { id: 's1', x: 6, y: 8, width: 44, height: 84, shape: 'arch', borderColor: '#d49b9e', borderWidth: 1.5, shadow: true, label: 'Silhouette' },
      { id: 's2', x: 55, y: 18, width: 39, height: 58, shape: 'rect', borderColor: '#ffffff', borderWidth: 6, shadow: true, label: 'Close Portrait' },
    ],
    textSlots: [
      { id: 't1', x: 55, y: 80, width: 39, height: 8, placeholder: 'Waiting for You', fontFamily: 'Great Vibes', fontSize: 24, fontStyle: 'normal', fill: '#573c41', align: 'center' },
      { id: 't2', x: 55, y: 89, width: 39, height: 5, placeholder: 'MATERNITY SESSION', fontFamily: 'Montserrat', fontSize: 8, fontStyle: 'normal', fill: '#96767c', align: 'center', letterSpacing: 4 },
    ],
    background: {
      fill: '#fbf3ee',
      gradient: { type: 'linear', stops: [{ offset: 0, color: '#fbf3ee' }, { offset: 1, color: '#f2dfd6' }] },
    },
    decorations: [
      { id: 'd1', type: 'ornament', assetId: 'flr-fine-eucalyptus', x: 86, y: 4, width: 11, height: 24, opacity: 0.75 },
    ],
    tags: ['maternity', 'arch', 'blush', 'editorial'],
    previewColor: '#fbf3ee',
    isSpread: true,
  },
  {
    id: 'flag-fashion-editorial',
    name: 'Vogue Asymmetric Spread',
    category: 'fashion',
    style: 'magazine',
    photoCount: 3,
    photoSlots: [
      { id: 's1', x: 3, y: 5, width: 45, height: 90, shape: 'rect', label: 'Full Fashion' },
      { id: 's2', x: 54, y: 18, width: 22, height: 68, shape: 'rect', label: 'Look 02' },
      { id: 's3', x: 78, y: 34, width: 18, height: 52, shape: 'rect', label: 'Look 03' },
    ],
    textSlots: [
      { id: 't1', x: 54, y: 6, width: 42, height: 8, placeholder: 'ATELIER  26', fontFamily: 'Italiana', fontSize: 28, fontStyle: 'normal', fill: '#f4f1ec', align: 'left', letterSpacing: 6 },
      { id: 't2', x: 78, y: 18, width: 18, height: 12, placeholder: 'PORTFOLIO SERIES', fontFamily: 'Montserrat', fontSize: 8, fontStyle: 'normal', fill: '#c5a467', align: 'left', letterSpacing: 3 },
    ],
    background: {
      fill: '#111114',
      gradient: { type: 'linear', stops: [{ offset: 0, color: '#111114' }, { offset: 1, color: '#212026' }] },
    },
    decorations: [
      { id: 'd1', type: 'ornament', assetId: 'frm-corner-minimal', x: 52, y: 15, width: 46, height: 74, opacity: 0.5 },
    ],
    tags: ['fashion', 'magazine', 'vogue', 'minimal'],
    previewColor: '#111114',
    isSpread: true,
  },
  {
    id: 'flag-outdoor-sage',
    name: 'Sage & Horizon Editorial',
    category: 'outdoor',
    style: 'minimal',
    photoCount: 3,
    photoSlots: [
      { id: 's1', x: 4, y: 8, width: 54, height: 84, shape: 'rect', shadow: true, label: 'Landscape' },
      { id: 's2', x: 62, y: 8, width: 34, height: 40, shape: 'rect', shadow: true, label: 'Candid 1' },
      { id: 's3', x: 62, y: 52, width: 34, height: 40, shape: 'arch', borderColor: '#8a9685', borderWidth: 1.5, shadow: true, label: 'Portrait Arch' },
    ],
    textSlots: [],
    background: {
      fill: '#eff3ed',
      gradient: { type: 'linear', stops: [{ offset: 0, color: '#eff3ed' }, { offset: 1, color: '#dde5da' }] },
    },
    decorations: [
      { id: 'd1', type: 'ornament', assetId: 'flr-olive-branch', x: 2, y: 2, width: 18, height: 9, opacity: 0.7 },
    ],
    tags: ['outdoor', 'sage', 'minimal', 'arch'],
    previewColor: '#eff3ed',
    isSpread: true,
  },
  {
    id: 'flag-bday-editorial',
    name: 'Editorial Milestone Spread',
    category: 'birthday',
    style: 'modern',
    photoCount: 4,
    photoSlots: [
      { id: 's1', x: 5, y: 10, width: 38, height: 80, shape: 'rect', borderColor: '#ffffff', borderWidth: 6, shadow: true, label: 'Hero' },
      { id: 's2', x: 48, y: 10, width: 22, height: 38, shape: 'polaroid', rotation: -2, shadow: true, label: 'Snap 1' },
      { id: 's3', x: 73, y: 10, width: 22, height: 38, shape: 'polaroid', rotation: 2, shadow: true, label: 'Snap 2' },
      { id: 's4', x: 56, y: 52, width: 34, height: 38, shape: 'rect', borderColor: '#ffffff', borderWidth: 5, shadow: true, label: 'Celebration' },
    ],
    textSlots: [
      { id: 't1', x: 48, y: 49, width: 47, height: 5, placeholder: 'GOLDEN MILESTONES', fontFamily: 'Playfair Display', fontSize: 16, fontStyle: 'italic', fill: '#3a2822', align: 'center' },
    ],
    background: {
      fill: '#fcf6f0',
      gradient: { type: 'linear', stops: [{ offset: 0, color: '#fcf6f0' }, { offset: 1, color: '#f6e4d6' }] },
    },
    decorations: [
      { id: 'd1', type: 'ornament', assetId: 'div-minimal-rule', x: 54, y: 4, width: 35, height: 3, opacity: 0.7 },
    ],
    tags: ['birthday', 'polaroid', 'milestone', 'editorial'],
    previewColor: '#fcf6f0',
    isSpread: true,
  },
  {
    id: 'flag-trad-mandap',
    name: 'Sacred Mandap Luxury',
    category: 'traditional',
    style: 'traditional',
    photoCount: 3,
    photoSlots: [
      { id: 's1', x: 4, y: 10, width: 42, height: 80, shape: 'arch', borderColor: '#c5a467', borderWidth: 2, shadow: true, label: 'Ceremony' },
      { id: 's2', x: 52, y: 12, width: 20, height: 36, shape: 'arch', borderColor: '#c5a467', borderWidth: 1.5, shadow: true, label: 'Ritual 1' },
      { id: 's3', x: 75, y: 12, width: 21, height: 36, shape: 'arch', borderColor: '#c5a467', borderWidth: 1.5, shadow: true, label: 'Ritual 2' },
    ],
    textSlots: [
      { id: 't1', x: 52, y: 56, width: 44, height: 10, placeholder: 'SHUBH VIVAH', fontFamily: 'Cinzel', fontSize: 22, fontStyle: 'normal', fill: '#f7ead2', align: 'center', letterSpacing: 6 },
      { id: 't2', x: 52, y: 69, width: 44, height: 6, placeholder: 'SACRED VOWS  •  TRADITIONAL CEREMONY', fontFamily: 'Montserrat', fontSize: 8, fontStyle: 'normal', fill: '#c5a467', align: 'center', letterSpacing: 3 },
    ],
    background: {
      fill: '#360a0e',
      gradient: { type: 'linear', stops: [{ offset: 0, color: '#360a0e' }, { offset: 1, color: '#5c1218' }] },
    },
    decorations: [
      { id: 'd1', type: 'ornament', assetId: 'ind-mandala-gold', x: 68, y: 76, width: 12, height: 18, opacity: 0.75 },
      { id: 'd2', type: 'shape', shapeType: 'rect', x: 2, y: 3, width: 96, height: 94, fill: 'transparent', stroke: '#c5a467', strokeWidth: 1, opacity: 0.45 },
    ],
    tags: ['traditional', 'indian', 'arch', 'mandap', 'luxury'],
    previewColor: '#360a0e',
    isSpread: true,
  },
];
