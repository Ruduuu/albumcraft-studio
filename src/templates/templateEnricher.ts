import type { AlbumCategory, AlbumTemplate, TemplateBackground, TemplateDecoration } from '../types/album';

interface EditorialTheme {
  gradients: Array<NonNullable<TemplateBackground['gradient']>>;
  ornamentIds: string[];
  accentColors: string[];
  lightTextColor: string;
  darkTextColor: string;
  displayFont: string;
  subFont: string;
}

const EDITORIAL_THEMES: Record<AlbumCategory, EditorialTheme> = {
  wedding: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#f8f3eb' }, { offset: 1, color: '#eee4d5' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#171311' }, { offset: 1, color: '#29221d' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#fbf3f2' }, { offset: 1, color: '#f1dfdf' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#380e16' }, { offset: 1, color: '#591824' }] },
    ],
    ornamentIds: ['flr-botanical-corner', 'flr-fine-eucalyptus', 'bdg-wax-seal', 'flr-golden-wreath', 'div-editorial-line'],
    accentColors: ['#c5a467', '#b8898d', '#d8be8f'],
    lightTextColor: '#f6efe4',
    darkTextColor: '#2d241e',
    displayFont: 'Cormorant Garamond',
    subFont: 'Montserrat',
  },
  prewedding: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#f7ede5' }, { offset: 1, color: '#ead6c8' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#151c24' }, { offset: 1, color: '#263442' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#fcf5f4' }, { offset: 1, color: '#f4e1df' }] },
    ],
    ornamentIds: ['flr-watercolor-blush', 'flr-rose-lineart', 'ph-heart-thin', 'div-editorial-line'],
    accentColors: ['#c67d63', '#c5a467', '#d49b9e'],
    lightTextColor: '#f7f1ea',
    darkTextColor: '#362721',
    displayFont: 'Italiana',
    subFont: 'Plus Jakarta Sans',
  },
  engagement: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#10211c' }, { offset: 1, color: '#1d3930' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#faf6ef' }, { offset: 1, color: '#ede3d2' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#251423' }, { offset: 1, color: '#3f213b' }] },
    ],
    ornamentIds: ['ph-diamond-duotone', 'ph-ring-duotone', 'flr-golden-wreath', 'bdg-wax-seal'],
    accentColors: ['#c5a467', '#9ab8d3', '#d49b9e'],
    lightTextColor: '#f5efe6',
    darkTextColor: '#222b26',
    displayFont: 'Playfair Display',
    subFont: 'Montserrat',
  },
  birthday: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#fcf6f0' }, { offset: 1, color: '#f6e4d6' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#17192b' }, { offset: 1, color: '#272c4a' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#fff4ef' }, { offset: 1, color: '#fce0d4' }] },
    ],
    ornamentIds: ['ph-confetti-duotone', 'ph-cake-duotone', 'ph-crown-duotone', 'flr-watercolor-blush'],
    accentColors: ['#c67d63', '#c5a467', '#d49b9e'],
    lightTextColor: '#faf5f0',
    darkTextColor: '#3a2822',
    displayFont: 'Playfair Display',
    subFont: 'Plus Jakarta Sans',
  },
  halfSaree: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#420d22' }, { offset: 1, color: '#6b1637' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#0e2920' }, { offset: 1, color: '#194738' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#fbf4e4' }, { offset: 1, color: '#f3e1bc' }] },
    ],
    ornamentIds: ['ind-lotus-line', 'ind-marigold-toran', 'ind-mandala-gold', 'ph-flower-lotus-duotone'],
    accentColors: ['#c5a467', '#d49b9e', '#e6a23c'],
    lightTextColor: '#f9f1e2',
    darkTextColor: '#3b1822',
    displayFont: 'Cinzel',
    subFont: 'Cormorant Garamond',
  },
  saree: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#3b0b13' }, { offset: 1, color: '#631421' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#0c241b' }, { offset: 1, color: '#174232' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#faf3ec' }, { offset: 1, color: '#efe0d2' }] },
    ],
    ornamentIds: ['ind-arch-mughal', 'ind-paisley-gold', 'ind-lotus-line', 'ind-mandala-gold'],
    accentColors: ['#c5a467', '#c97a7e', '#e6a23c'],
    lightTextColor: '#f8efe2',
    darkTextColor: '#3a1419',
    displayFont: 'Cormorant Garamond',
    subFont: 'Cinzel',
  },
  baby: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#f9f4ef' }, { offset: 1, color: '#efe3d9' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#f1f6fa' }, { offset: 1, color: '#e1ecf4' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#f4f7f2' }, { offset: 1, color: '#e4ebe0' }] },
    ],
    ornamentIds: ['baby-rainbow-pastel', 'ph-moon-stars-duotone', 'ph-cloud-moon-duotone', 'ph-baby-duotone'],
    accentColors: ['#d49b9e', '#9ab8d3', '#b8cbb8'],
    lightTextColor: '#ffffff',
    darkTextColor: '#4a403a',
    displayFont: 'Lora',
    subFont: 'Plus Jakarta Sans',
  },
  maternity: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#fbf3ee' }, { offset: 1, color: '#f2dfd6' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#f4eef7' }, { offset: 1, color: '#e7dced' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#1d1822' }, { offset: 1, color: '#33283b' }] },
    ],
    ornamentIds: ['flr-watercolor-blush', 'flr-fine-eucalyptus', 'ph-feather-duotone', 'flr-rose-lineart'],
    accentColors: ['#d49b9e', '#c5a467', '#b8a99a'],
    lightTextColor: '#f7f0f4',
    darkTextColor: '#453437',
    displayFont: 'Great Vibes',
    subFont: 'Montserrat',
  },
  traditional: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#360a0e' }, { offset: 1, color: '#5c1218' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#24180b' }, { offset: 1, color: '#422c14' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#112614' }, { offset: 1, color: '#1f4525' }] },
    ],
    ornamentIds: ['ind-mandala-gold', 'ind-arch-mughal', 'ind-marigold-toran', 'ind-lotus-line'],
    accentColors: ['#c5a467', '#e6a23c', '#c97a7e'],
    lightTextColor: '#f7ead2',
    darkTextColor: '#361212',
    displayFont: 'Cinzel',
    subFont: 'Cormorant Garamond',
  },
  fashion: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#111114' }, { offset: 1, color: '#212026' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#f5f3ef' }, { offset: 1, color: '#e7e2da' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#1c1816' }, { offset: 1, color: '#312924' }] },
    ],
    ornamentIds: ['ph-film-strip-thin', 'ph-frame-corners-thin', 'div-editorial-line', 'ph-aperture-thin'],
    accentColors: ['#c5a467', '#9e978e', '#d8be8f'],
    lightTextColor: '#f4f1ec',
    darkTextColor: '#191817',
    displayFont: 'Italiana',
    subFont: 'Montserrat',
  },
  outdoor: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#eff3ed' }, { offset: 1, color: '#dde5da' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#11221e' }, { offset: 1, color: '#1f3d35' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#edf4f6' }, { offset: 1, color: '#dae7eb' }] },
    ],
    ornamentIds: ['flr-watercolor-sage', 'flr-fine-eucalyptus', 'ph-sun-horizon-duotone', 'ph-mountains-duotone'],
    accentColors: ['#6c7d6b', '#5c8d89', '#c5a467'],
    lightTextColor: '#eef3ef',
    darkTextColor: '#25332a',
    displayFont: 'Lora',
    subFont: 'Plus Jakarta Sans',
  },
  custom: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#f8f5f0' }, { offset: 1, color: '#ece5db' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#16161d' }, { offset: 1, color: '#272736' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#eef3f5' }, { offset: 1, color: '#dce6ea' }] },
    ],
    ornamentIds: ['flr-botanical-corner', 'frm-kraft-tape', 'div-editorial-line', 'ph-sparkle-thin'],
    accentColors: ['#c5a467', '#6c7d6b', '#c67d63'],
    lightTextColor: '#f5f2ed',
    darkTextColor: '#242220',
    displayFont: 'Cormorant Garamond',
    subFont: 'Plus Jakarta Sans',
  },
};

function isDarkHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return true;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b < 140;
}

export function enrichTemplateWithCanvaDesign(template: AlbumTemplate, index: number): AlbumTemplate {
  if (template.tags.includes('saved') || template.id.startsWith('flag-')) return template;

  const theme = EDITORIAL_THEMES[template.category] || EDITORIAL_THEMES.custom;
  const gradient = template.background.gradient || theme.gradients[index % theme.gradients.length];
  const baseHex = gradient.stops[0].color;
  const darkBg = isDarkHex(baseHex);
  const accent = theme.accentColors[index % theme.accentColors.length];
  const textColor = darkBg ? theme.lightTextColor : theme.darkTextColor;

  const decorations: TemplateDecoration[] = [...(template.decorations || [])];

  if (decorations.length === 0) {
    decorations.push({
      id: `${template.id}-hairline`,
      type: 'shape',
      shapeType: 'rect',
      x: 2,
      y: 2.5,
      width: 96,
      height: 95,
      fill: 'transparent',
      stroke: accent,
      strokeWidth: 0.9,
      opacity: darkBg ? 0.35 : 0.45,
      cornerRadius: 4,
    });
  }

  if (!decorations.some((d) => d.type === 'ornament')) {
    const ornamentId = theme.ornamentIds[index % theme.ornamentIds.length];
    const placements = [
      { x: 2, y: 3, w: 12, h: 17 },
      { x: 85, y: 78, w: 12, h: 18 },
      { x: 85, y: 3, w: 12, h: 17 },
    ];
    const p = placements[index % placements.length];
    decorations.push({
      id: `${template.id}-orn1`,
      type: 'ornament',
      assetId: ornamentId,
      x: p.x,
      y: p.y,
      width: p.w,
      height: p.h,
      opacity: 0.85,
    });
  }

  const upgradedTextSlots = template.textSlots.map((slot, sIdx) => ({
    ...slot,
    fontFamily: sIdx === 0 ? theme.displayFont : theme.subFont,
    fill: textColor,
  }));

  return {
    ...template,
    background: {
      ...template.background,
      fill: baseHex,
      gradient,
    },
    textSlots: upgradedTextSlots,
    previewColor: baseHex,
    decorations,
  };
}
