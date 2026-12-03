import type { AlbumCategory, AlbumTemplate, TemplateBackground, TemplateDecoration } from '../types/album';

interface EditorialTheme {
  gradients: Array<NonNullable<TemplateBackground['gradient']>>;
  accentColors: string[];
  lightTextColor: string;
  darkTextColor: string;
  displayFont: string;
  subFont: string;
}

const EDITORIAL_THEMES: Record<AlbumCategory, EditorialTheme> = {
  wedding: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#f7f4ee' }, { offset: 1, color: '#ece6dc' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#141312' }, { offset: 1, color: '#201d1b' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#faf7f4' }, { offset: 1, color: '#efe8e2' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#261116' }, { offset: 1, color: '#3b1b22' }] },
    ],
    accentColors: ['#c5a467', '#b59d88', '#8d8378'],
    lightTextColor: '#f5efe6',
    darkTextColor: '#26211d',
    displayFont: 'Cormorant Garamond',
    subFont: 'Montserrat',
  },
  prewedding: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#f5efe8' }, { offset: 1, color: '#e8ddd2' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#14191f' }, { offset: 1, color: '#222b35' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#f8f3f0' }, { offset: 1, color: '#ece0da' }] },
    ],
    accentColors: ['#b98d77', '#c5a467', '#9b8d84'],
    lightTextColor: '#f6f1ea',
    darkTextColor: '#2e241f',
    displayFont: 'Italiana',
    subFont: 'Plus Jakarta Sans',
  },
  engagement: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#121d19' }, { offset: 1, color: '#1b2e28' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#f8f5ef' }, { offset: 1, color: '#ebe4d6' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#1e161d' }, { offset: 1, color: '#30222e' }] },
    ],
    accentColors: ['#c5a467', '#96a59e', '#c0a3a6'],
    lightTextColor: '#f5efe6',
    darkTextColor: '#212723',
    displayFont: 'Playfair Display',
    subFont: 'Montserrat',
  },
  birthday: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#f9f5f0' }, { offset: 1, color: '#eee5da' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#161822' }, { offset: 1, color: '#232636' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#f7f1ec' }, { offset: 1, color: '#ebe0d6' }] },
    ],
    accentColors: ['#b8927c', '#c5a467', '#9b8a82'],
    lightTextColor: '#f8f4ee',
    darkTextColor: '#2e2521',
    displayFont: 'Playfair Display',
    subFont: 'Plus Jakarta Sans',
  },
  halfSaree: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#330e1d' }, { offset: 1, color: '#4f162d' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#0f241c' }, { offset: 1, color: '#18392d' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#f9f3e6' }, { offset: 1, color: '#ede0c7' }] },
    ],
    accentColors: ['#c5a467', '#c2989a', '#b89457'],
    lightTextColor: '#f8efe0',
    darkTextColor: '#331720',
    displayFont: 'Cinzel',
    subFont: 'Cormorant Garamond',
  },
  saree: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#2e0b12' }, { offset: 1, color: '#4b131e' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#0e2119' }, { offset: 1, color: '#173629' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#f8f2eb' }, { offset: 1, color: '#ebe0d4' }] },
    ],
    accentColors: ['#c5a467', '#b98386', '#b89457'],
    lightTextColor: '#f7eee0',
    darkTextColor: '#331519',
    displayFont: 'Cormorant Garamond',
    subFont: 'Cinzel',
  },
  baby: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#f8f5f1' }, { offset: 1, color: '#ede6dd' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#f3f6f8' }, { offset: 1, color: '#e5ebf0' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#f4f6f2' }, { offset: 1, color: '#e6eae2' }] },
    ],
    accentColors: ['#b8a59e', '#9ba8b4', '#9aa89b'],
    lightTextColor: '#ffffff',
    darkTextColor: '#3f3833',
    displayFont: 'Lora',
    subFont: 'Plus Jakarta Sans',
  },
  maternity: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#f9f4ef' }, { offset: 1, color: '#ede1d8' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#f5f1f6' }, { offset: 1, color: '#e9e1ec' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#1b171f' }, { offset: 1, color: '#2b2432' }] },
    ],
    accentColors: ['#bfa1a3', '#c5a467', '#a89c91'],
    lightTextColor: '#f6eff3',
    darkTextColor: '#3a2d30',
    displayFont: 'Cormorant Garamond',
    subFont: 'Montserrat',
  },
  traditional: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#2b0b0f' }, { offset: 1, color: '#471219' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#1f160d' }, { offset: 1, color: '#332415' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#112114' }, { offset: 1, color: '#1c3621' }] },
    ],
    accentColors: ['#c5a467', '#b89457', '#ba8c8e'],
    lightTextColor: '#f6ead4',
    darkTextColor: '#2f1313',
    displayFont: 'Cinzel',
    subFont: 'Cormorant Garamond',
  },
  fashion: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#101012' }, { offset: 1, color: '#1b1b20' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#f5f3ef' }, { offset: 1, color: '#e8e4dc' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#181615' }, { offset: 1, color: '#272320' }] },
    ],
    accentColors: ['#c5a467', '#8f8982', '#d2bc92'],
    lightTextColor: '#f4f1ec',
    darkTextColor: '#191817',
    displayFont: 'Italiana',
    subFont: 'Montserrat',
  },
  outdoor: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#f1f3ef' }, { offset: 1, color: '#e2e6de' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#121f1c' }, { offset: 1, color: '#1d322d' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#eff3f5' }, { offset: 1, color: '#dfe7ea' }] },
    ],
    accentColors: ['#778576', '#6b8582', '#b89d6d'],
    lightTextColor: '#eef2ee',
    darkTextColor: '#242e27',
    displayFont: 'Lora',
    subFont: 'Plus Jakarta Sans',
  },
  custom: {
    gradients: [
      { type: 'linear', stops: [{ offset: 0, color: '#f7f5f1' }, { offset: 1, color: '#eae5dd' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#151519' }, { offset: 1, color: '#222229' }] },
      { type: 'linear', stops: [{ offset: 0, color: '#eff2f4' }, { offset: 1, color: '#e0e6e9' }] },
    ],
    accentColors: ['#c5a467', '#788477', '#b88976'],
    lightTextColor: '#f4f2ee',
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

  // Clean subtle museum gallery hairline (no clunky corner clipart stickers)
  if (decorations.length === 0) {
    decorations.push({
      id: `${template.id}-hairline`,
      type: 'shape',
      shapeType: 'rect',
      x: 1.5,
      y: 2,
      width: 97,
      height: 96,
      fill: 'transparent',
      stroke: accent,
      strokeWidth: 0.65,
      opacity: darkBg ? 0.24 : 0.32,
      cornerRadius: 0,
    });
  }

  const upgradedTextSlots = template.textSlots.map((slot, sIdx) => ({
    ...slot,
    fontFamily: sIdx === 0 ? theme.displayFont : theme.subFont,
    fill: textColor,
    letterSpacing: slot.letterSpacing ?? (sIdx === 0 ? 1 : 3),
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
