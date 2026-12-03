// Core TypeScript types for AlbumCraft Studio

export type AlbumCategory =
  | 'wedding'
  | 'prewedding'
  | 'engagement'
  | 'birthday'
  | 'halfSaree'
  | 'saree'
  | 'baby'
  | 'maternity'
  | 'traditional'
  | 'fashion'
  | 'outdoor'
  | 'custom';

export type ElementType = 'image' | 'text' | 'shape' | 'background' | 'frame' | 'sticker';

export type ShapeType = 'rect' | 'ellipse' | 'line' | 'star' | 'polygon' | 'arrow';

export interface Transform {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
}

export interface ImageFilters {
  brightness: number;   // -1 to 1
  contrast: number;     // -1 to 1
  saturation: number;   // -1 to 1
  hue: number;          // 0-360
  blur: number;         // 0-20
  opacity: number;      // 0-1
}

export interface Shadow {
  enabled: boolean;
  color: string;
  blur: number;
  offsetX: number;
  offsetY: number;
  opacity: number;
}

export interface Border {
  enabled: boolean;
  color: string;
  width: number;
  style: 'solid' | 'dashed' | 'dotted';
}

export type PhotoMaskShape = 'rect' | 'arch' | 'circle' | 'pill' | 'polaroid';

export interface ImageElement {
  id: string;
  type: 'image';
  transform: Transform;
  src: string;          // data URL or object URL
  originalSrc?: string; // original file path
  cropX: number;
  cropY: number;
  cropWidth: number;
  cropHeight: number;
  filters: ImageFilters;
  shadow: Shadow;
  border: Border;
  cornerRadius: number;
  maskShape?: PhotoMaskShape;
  locked: boolean;
  visible: boolean;
  name: string;
  zIndex: number;
  flipX: boolean;
  flipY: boolean;
}

export interface TextElement {
  id: string;
  type: 'text';
  transform: Transform;
  text: string;
  fontFamily: string;
  fontSize: number;
  fontStyle: 'normal' | 'bold' | 'italic' | 'bold italic';
  textDecoration: '' | 'underline' | 'line-through';
  align: 'left' | 'center' | 'right' | 'justify';
  fill: string;
  stroke: string;
  strokeWidth: number;
  letterSpacing: number;
  lineHeight: number;
  shadow: Shadow;
  opacity: number;
  locked: boolean;
  visible: boolean;
  name: string;
  zIndex: number;
  padding: number;
  wrap: 'word' | 'char' | 'none';
}

export interface ShapeElement {
  id: string;
  type: 'shape';
  shapeType: ShapeType;
  transform: Transform;
  fill: string;
  stroke: string;
  strokeWidth: number;
  opacity: number;
  shadow: Shadow;
  cornerRadius: number;
  locked: boolean;
  visible: boolean;
  name: string;
  zIndex: number;
  // Star specific
  numPoints?: number;
  innerRadius?: number;
  outerRadius?: number;
}

export interface BackgroundElement {
  id: string;
  type: 'background';
  fill: string;
  gradient?: {
    type: 'linear' | 'radial';
    stops: Array<{ offset: number; color: string }>;
    angle?: number;
  };
  imageUrl?: string;
  opacity: number;
  locked: boolean;
  visible: boolean;
  name: string;
  zIndex: number;
}

export type CanvasElement = ImageElement | TextElement | ShapeElement | BackgroundElement;

export interface AlbumPage {
  id: string;
  pageNumber: number;
  elements: CanvasElement[];
  thumbnail?: string; // base64 thumbnail
  isSpread: boolean; // double-page spread
  notes?: string;
}

export interface AlbumDimensions {
  widthInches: number;
  heightInches: number;
  dpi: number;
  bleedMm: number;
  safeMm: number;
  orientation: 'portrait' | 'landscape';
}

export interface AlbumProject {
  id: string;
  name: string;
  category: AlbumCategory;
  clientName?: string;
  eventDate?: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  dimensions: AlbumDimensions;
  pages: AlbumPage[];
  coverPageId?: string;
  templateId?: string;
  photoPaths: string[];
  thumbnail?: string;
  tags: string[];
  pageCount: number;
  isSpreadMode: boolean;
}

// Template types
export interface TemplatePhotoSlot {
  id: string;
  x: number; // percentage 0-100
  y: number;
  width: number;
  height: number;
  cornerRadius?: number;
  shape?: 'rect' | 'ellipse' | 'arch' | 'circle' | 'pill' | 'polaroid';
  rotation?: number;
  label?: string;
  borderColor?: string;
  borderWidth?: number;
  shadow?: boolean;
}

export interface TemplateTextSlot {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  placeholder: string;
  fontFamily: string;
  fontSize: number; // in pixels at 100%
  fontStyle: string;
  fill: string;
  align: 'left' | 'center' | 'right';
  letterSpacing?: number;
}

export interface TemplateBackground {
  fill?: string;
  gradient?: {
    type: 'linear' | 'radial';
    stops: Array<{ offset: number; color: string }>;
    angle?: number;
  };
  pattern?: string;
  imageUrl?: string;
}

export interface TemplateDecoration {
  id: string;
  type: 'shape' | 'line' | 'ornament';
  x: number;
  y: number;
  width?: number;
  height?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
  rotation?: number;
  cornerRadius?: number;
  shapeType?: ShapeType;
  svgPath?: string;
  svgMarkup?: string;
  assetId?: string;
}

export interface AlbumTemplate {
  id: string;
  name: string;
  category: AlbumCategory;
  subcategory?: string;
  style: 'minimal' | 'luxury' | 'traditional' | 'floral' | 'cinematic' | 'collage' | 'magazine' | 'fullpage' | 'modern';
  photoCount: number;
  photoSlots: TemplatePhotoSlot[];
  textSlots: TemplateTextSlot[];
  background: TemplateBackground;
  decorations: TemplateDecoration[];
  tags: string[];
  previewColor: string; // hex for thumbnail bg
  isSpread: boolean;
}

// Photo library
export interface PhotoItem {
  id: string;
  name: string;
  path: string;         // original file path
  dataUrl: string;      // cached data URL
  thumbnailUrl: string; // small thumbnail
  width: number;
  height: number;
  fileSize: number;
  mimeType: string;
  orientation: 'portrait' | 'landscape' | 'square';
  aspectRatio: number;
  isFavorite: boolean;
  tags: string[];
  importedAt: string;
  albumId?: string;
}

// Editor state
export interface SelectionBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Guide {
  id: string;
  type: 'horizontal' | 'vertical';
  position: number;
  color?: string;
}

export interface EditorState {
  currentPage: number;
  selectedIds: string[];
  zoom: number;
  stageOffset: { x: number; y: number };
  guides: Guide[];
  showGrid: boolean;
  showGuides: boolean;
  showBleed: boolean;
  showSafe: boolean;
  isReadOnly: boolean;
  activeTool: 'select' | 'text' | 'shape' | 'pan';
}

// Export types
export interface ExportOptions {
  format: 'jpeg' | 'png' | 'pdf';
  quality: number; // 0-1 for JPEG
  dpi: number;
  pageRange: 'all' | 'current' | 'custom';
  customPages?: number[];
  includeBleed: boolean;
  pdfTitle?: string;
  pdfAuthor?: string;
}

// History
export interface HistoryEntry {
  id: string;
  timestamp: number;
  description: string;
  pages: AlbumPage[];
}

// Auto layout
export interface AutoLayoutConfig {
  style: 'minimal' | 'balanced' | 'collage' | 'traditional' | 'luxury';
  photosPerPage: number;
  gap: number; // percentage
  coverStyle: 'single' | 'full';
  endStyle: 'single' | 'collage';
}

export type SidebarPanel = 
  | 'templates'
  | 'photos'
  | 'backgrounds'
  | 'frames'
  | 'elements'
  | 'text'
  | 'stickers'
  | 'shapes'
  | 'assistant'
  | 'layers';
