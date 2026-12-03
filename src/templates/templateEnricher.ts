import type { AlbumCategory, AlbumTemplate, TemplateBackground, TemplateDecoration } from '../types/album';

interface CategoryTheme {
  gradients: Array<NonNullable<TemplateBackground['gradient']>>;
  ornamentIds: string[];
  accentColors: string[];
  badgeId?: string;
}

const CATEGORY_THEMES: Record<AlbumCategory, CategoryTheme> = {
  wedding: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#2b0914' }, { offset: 1, color: '#5c1428' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#1a1026' }, { offset: 1, color: '#3b1d52' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#fff5f7' }, { offset: 1, color: '#ffe4ec' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#1b1409' }, { offset: 1, color: '#3d2a0f' }] },
    ],
    ornamentIds: ['flr-rose-corner', 'wed-rings-gold', 'flr-golden-wreath', 'div-royal-gold', 'frm-corner-gold'],
    accentColors: ['#d4af37', '#f48fb1', '#e91e63'],
    badgeId: 'bdg-save-date',
  },
  prewedding: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#3b102f' }, { offset: 1, color: '#8e244d' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#ffe8e0' }, { offset: 1, color: '#ffd1dc' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#0e1f33' }, { offset: 1, color: '#2b4f75' }] },
    ],
    ornamentIds: ['flr-cherry-blossom', 'wed-heart-coral', 'brs-blush-stroke', 'div-floral-vine'],
    accentColors: ['#ff8a80', '#f48fb1', '#ffd180'],
  },
  engagement: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#0f2421' }, { offset: 1, color: '#1d4d44' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#291224' }, { offset: 1, color: '#69234e' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#fdf2f6' }, { offset: 1, color: '#f8dce8' }] },
    ],
    ornamentIds: ['wed-rings-gold', 'ico-gem', 'flr-golden-wreath', 'frm-corner-gold'],
    accentColors: ['#d4af37', '#80deea', '#f48fb1'],
  },
  birthday: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#240b4c' }, { offset: 1, color: '#6a1b9a' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#fff3e0' }, { offset: 1, color: '#ffe0b2' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#0d264a' }, { offset: 1, color: '#1976d2' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#fce4ec' }, { offset: 1, color: '#f8bbd0' }] },
    ],
    ornamentIds: ['bday-balloons', 'bday-confetti', 'bday-bunting', 'bday-cake', 'bday-crown'],
    accentColors: ['#ff5252', '#ffd740', '#40c4ff', '#e040fb'],
    badgeId: 'bdg-happy-bday',
  },
  halfSaree: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#4a0730' }, { offset: 1, color: '#880e4f' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#093829' }, { offset: 1, color: '#1b5e20' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#fff8e1' }, { offset: 1, color: '#ffecb3' }] },
    ],
    ornamentIds: ['ind-marigold-toran', 'ind-lotus-pink', 'ind-peacock-feather', 'ind-mandala-gold'],
    accentColors: ['#ffb300', '#ec407a', '#26a69a'],
  },
  saree: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#4a0c14' }, { offset: 1, color: '#8b0000' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#082419' }, { offset: 1, color: '#134e38' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#fff5f7' }, { offset: 1, color: '#ffe4ec' }] },
    ],
    ornamentIds: ['ind-lotus-pink', 'ind-paisley-gold', 'ind-mandala-crimson', 'ind-peacock-feather'],
    accentColors: ['#d4af37', '#ec407a', '#ff9800'],
  },
  baby: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#e3f2fd' }, { offset: 1, color: '#bbdefb' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#fce4ec' }, { offset: 1, color: '#f8bbd0' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#fffde7' }, { offset: 1, color: '#fff9c4' }] },
    ],
    ornamentIds: ['baby-rainbow', 'baby-cloud-stars', 'baby-footprints', 'ico-moon'],
    accentColors: ['#80d8ff', '#f48fb1', '#ffd54f'],
    badgeId: 'bdg-welcome-baby',
  },
  maternity: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#fdf0ed' }, { offset: 1, color: '#fadcd5' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#f3e5f5' }, { offset: 1, color: '#e1bee7' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#1f162b' }, { offset: 1, color: '#472a5c' }] },
    ],
    ornamentIds: ['flr-watercolor-bouquet', 'flr-cherry-blossom', 'brs-blush-stroke', 'baby-footprints'],
    accentColors: ['#f48fb1', '#ce93d8', '#ffb74d'],
  },
  traditional: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#3b0909' }, { offset: 1, color: '#7a1313' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#3b2404' }, { offset: 1, color: '#704407' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#122915' }, { offset: 1, color: '#26592c' }] },
    ],
    ornamentIds: ['ind-mandala-gold', 'ind-kalash', 'ind-diya-festive', 'ind-marigold-toran', 'ind-rangoli-star'],
    accentColors: ['#d4af37', '#ff9800', '#c62828'],
    badgeId: 'bdg-shubh-vivah',
  },
  fashion: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#111118' }, { offset: 1, color: '#281d38' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#1b1b1b' }, { offset: 1, color: '#3a2b16' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#f5f2ed' }, { offset: 1, color: '#eae2d6' }] },
    ],
    ornamentIds: ['frm-filmstrip', 'brs-gold-stroke', 'div-royal-gold'],
    accentColors: ['#d4af37', '#e91e63', '#00bcd4'],
  },
  outdoor: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#0d2622' }, { offset: 1, color: '#1e5248' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#e8f5e9' }, { offset: 1, color: '#c8e6c9' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#e0f7fa' }, { offset: 1, color: '#b2ebf2' }] },
    ],
    ornamentIds: ['flr-eucalyptus-sprig', 'flr-sunflower', 'brs-teal-stroke', 'ico-mountain'],
    accentColors: ['#26a69a', '#66bb6a', '#ffb300'],
  },
  custom: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#1d1438' }, { offset: 1, color: '#4527a0' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#fff8f2' }, { offset: 1, color: '#fde8dc' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#0e2938' }, { offset: 1, color: '#155673' }] },
    ],
    ornamentIds: ['flr-watercolor-bouquet', 'brs-gold-stroke', 'frm-corner-gold', 'div-floral-vine'],
    accentColors: ['#c9a84c', '#ff7043', '#29b6f6'],
  },
};

export function enrichTemplateWithCanvaDesign(template: AlbumTemplate, index: number): AlbumTemplate {
  // Preserve user-saved custom templates untouched if tagged 'saved'
  if (template.tags.includes('saved')) return template;

  const theme = CATEGORY_THEMES[template.category] || CATEGORY_THEMES.custom;
  const gradient = template.background.gradient || theme.gradients[index % theme.gradients.length];
  const accent = theme.accentColors[index % theme.accentColors.length];
  const accent2 = theme.accentColors[(index + 1) % theme.accentColors.length];

  const hasExistingDecorations = template.decorations && template.decorations.length > 0;
  if (hasExistingDecorations && template.background.gradient) {
    return template;
  }

  const decorations: TemplateDecoration[] = [...(template.decorations || [])];

  // Add subtle colorful Canva-style geometric corner accents & frames if none exist
  if (decorations.length === 0) {
    decorations.push({
      id: `${template.id}-border`,
      type: 'shape',
      shapeType: 'rect',
      x: 1.5,
      y: 2,
      width: 97,
      height: 96,
      fill: 'transparent',
      stroke: accent,
      strokeWidth: 1.5,
      opacity: 0.55,
      cornerRadius: 6,
    });

    // Corner decorative circle accent
    decorations.push({
      id: `${template.id}-orb1`,
      type: 'shape',
      shapeType: 'ellipse',
      x: -4,
      y: -6,
      width: 16,
      height: 22,
      fill: accent2,
      opacity: 0.22,
    });
  }

  // Add a curated vector ornament from the offline asset library
  const primaryOrnament = theme.ornamentIds[index % theme.ornamentIds.length];
  const cornerPositions: Array<{ x: number; y: number; w: number; h: number }> = [
    { x: 1.5, y: 2, w: 15, h: 20 },
    { x: 83, y: 76, w: 15, h: 21 },
    { x: 82, y: 2, w: 16, h: 21 },
  ];
  const pos = cornerPositions[index % cornerPositions.length];

  if (!decorations.some((d) => d.type === 'ornament')) {
    decorations.push({
      id: `${template.id}-orn1`,
      type: 'ornament',
      assetId: primaryOrnament,
      x: pos.x,
      y: pos.y,
      width: pos.w,
      height: pos.h,
      opacity: 0.9,
    });
  }

  // Add top garland/bunting/divider on every 3rd template for variety
  if (index % 3 === 1 && theme.badgeId && template.textSlots.length === 0) {
    decorations.push({
      id: `${template.id}-bdg`,
      type: 'ornament',
      assetId: theme.badgeId,
      x: 34,
      y: 2.5,
      width: 32,
      height: 11,
      opacity: 0.95,
    });
  }

  return {
    ...template,
    background: {
      ...template.background,
      gradient,
    },
    previewColor: gradient.stops[0].color,
    decorations,
  };
}
