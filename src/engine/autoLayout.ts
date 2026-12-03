// Auto Layout Engine for AlbumCraft Studio
// Automatically distributes a photo library across album pages by selecting
// the best template for each set of photos and mapping them to canvas elements.

import type {
  AlbumPage,
  AlbumTemplate,
  PhotoItem,
  AutoLayoutConfig,
  AlbumProject,
  ImageElement,
  TextElement,
  BackgroundElement,
  ShapeElement,
  CanvasElement,
  ImageFilters,
  Shadow,
  Border,
  Transform,
  TemplatePhotoSlot,
} from '../types/album';
import { generateId, pctToCanvas } from '../utils/helpers';
import { createDarkroomSlotDataUrl } from '../utils/maskPaths';
import { getAssetById, svgToDataUrl } from '../assets/assetLibrary';

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

/** Default filter values for newly placed images */
const DEFAULT_FILTERS: ImageFilters = {
  brightness: 0,
  contrast: 0,
  saturation: 0,
  hue: 0,
  blur: 0,
  opacity: 1,
};

/** Default shadow (disabled) */
const DEFAULT_SHADOW: Shadow = {
  enabled: false,
  color: '#000000',
  blur: 10,
  offsetX: 5,
  offsetY: 5,
  opacity: 0.5,
};

/** Default border (disabled) */
const DEFAULT_BORDER: Border = {
  enabled: false,
  color: '#ffffff',
  width: 2,
  style: 'solid',
};

/** Build a default Transform */
function makeTransform(x: number, y: number, w: number, h: number, rotation = 0): Transform {
  return { x, y, width: w, height: h, rotation, scaleX: 1, scaleY: 1 };
}

/**
 * Determine the orientation of a photo slot based on its aspect ratio.
 * Slots with ratio > 1.1 are "landscape", < 0.9 are "portrait", else "square".
 */
function slotOrientation(slot: TemplatePhotoSlot): 'portrait' | 'landscape' | 'square' {
  const ratio = slot.width / slot.height;
  if (ratio > 1.1) return 'landscape';
  if (ratio < 0.9) return 'portrait';
  return 'square';
}

/**
 * Score how well a photo's orientation matches a slot's aspect ratio.
 * Lower score = better match.
 */
function orientationMatchScore(photo: PhotoItem, slot: TemplatePhotoSlot): number {
  const slotAr = slot.width / slot.height;
  return Math.abs(photo.aspectRatio - slotAr);
}

/**
 * Map a template style string to the AutoLayoutConfig style vocabulary.
 * Falls back to 'minimal' for unknown styles.
 */
function templateStyleCompatible(
  templateStyle: AlbumTemplate['style'],
  layoutStyle: AutoLayoutConfig['style']
): boolean {
  const mapping: Record<AutoLayoutConfig['style'], AlbumTemplate['style'][]> = {
    minimal: ['minimal', 'modern', 'magazine'],
    balanced: ['minimal', 'modern', 'fullpage', 'cinematic'],
    collage: ['collage'],
    traditional: ['traditional', 'floral'],
    luxury: ['luxury', 'cinematic', 'floral'],
  };
  return mapping[layoutStyle]?.includes(templateStyle) ?? false;
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Sort photos intelligently so that similar orientations are grouped together.
 *
 * Order: landscapes first (wider, good for spreads), then squares,
 * then portraits.  Within each group photos are kept in their original order
 * (preserving chronological sequence where possible).
 *
 * @param photos - Unsorted array of PhotoItem objects.
 * @returns New sorted array.
 */
export function sortPhotosForLayout(photos: PhotoItem[]): PhotoItem[] {
  const landscapes = photos.filter((p) => p.orientation === 'landscape');
  const squares = photos.filter((p) => p.orientation === 'square');
  const portraits = photos.filter((p) => p.orientation === 'portrait');
  return [...landscapes, ...squares, ...portraits];
}

/**
 * Select the best-fitting template for a given set of photos.
 *
 * Selection criteria (in order of priority):
 * 1. Template `photoCount` exactly matches number of available photos.
 * 2. If no exact match, prefer templates with slightly fewer slots than photos
 *    (we can leave some photos for the next page) over templates with too many slots.
 * 3. Among equally-sized candidates, prefer templates whose style matches
 *    `config.style`.
 * 4. Break remaining ties by orientation match score (compare the dominant
 *    orientation of photos vs. template slots).
 *
 * @param photos             - Photos that need to be placed on this page.
 * @param availableTemplates - Pool of templates to choose from.
 * @param style              - Layout style preference from AutoLayoutConfig.
 * @returns The chosen AlbumTemplate.
 */
export function selectBestTemplate(
  photos: PhotoItem[],
  availableTemplates: AlbumTemplate[],
  style: AutoLayoutConfig['style']
): AlbumTemplate {
  if (availableTemplates.length === 0) {
    throw new Error('No templates available for auto layout.');
  }

  const photoCount = photos.length;

  // Build a scored list
  type ScoredTemplate = { template: AlbumTemplate; score: number };
  const scored: ScoredTemplate[] = availableTemplates.map((t) => {
    let score = 0;

    // ── Slot count match (lower is better) ──────────────────────────────────
    const diff = t.photoCount - photoCount;
    if (diff === 0) {
      score += 0; // perfect
    } else if (diff < 0) {
      // Template has fewer slots than photos – we'll leave photos for next page
      score += Math.abs(diff) * 10;
    } else {
      // Template has more slots than photos – some slots will be empty
      score += diff * 20;
    }

    // ── Style compatibility ─────────────────────────────────────────────────
    if (!templateStyleCompatible(t.style, style)) {
      score += 50;
    }

    // ── Orientation match ───────────────────────────────────────────────────
    // Count dominant orientations in photo set
    const landscapeCount = photos.filter((p) => p.orientation === 'landscape').length;
    const portraitCount = photos.filter((p) => p.orientation === 'portrait').length;
    const dominantPhotoOrientation = landscapeCount >= portraitCount ? 'landscape' : 'portrait';

    const landscapeSlots = t.photoSlots.filter((s) => slotOrientation(s) === 'landscape').length;
    const portraitSlots = t.photoSlots.filter((s) => slotOrientation(s) === 'portrait').length;
    const dominantSlotOrientation = landscapeSlots >= portraitSlots ? 'landscape' : 'portrait';

    if (dominantPhotoOrientation !== dominantSlotOrientation) {
      score += 15;
    }

    return { template: t, score };
  });

  // Sort by ascending score (best match first)
  scored.sort((a, b) => a.score - b.score);
  return scored[0].template;
}

/**
 * Place a set of photos onto a template and return a fully-populated AlbumPage.
 *
 * Photo-to-slot assignment uses a greedy orientation-match approach:
 * for each slot (sorted by size descending) assign the photo with the
 * closest aspect ratio that hasn't been used yet.
 *
 * Template coordinates are stored as percentages (0–100) relative to the
 * canvas dimensions and are converted to absolute pixel values here.
 *
 * @param template     - The template to use.
 * @param photos       - Photos to fill the template slots with.
 * @param pageNumber   - 1-based page number.
 * @param canvasWidth  - Canvas width in pixels.
 * @param canvasHeight - Canvas height in pixels.
 * @returns A complete AlbumPage ready for the editor.
 */
export function applyTemplateWithPhotos(
  template: AlbumTemplate,
  photos: PhotoItem[],
  pageNumber: number,
  canvasWidth: number,
  canvasHeight: number
): AlbumPage {
  const elements: CanvasElement[] = [];
  let zIndex = 0;

  // ── 1. Background element ──────────────────────────────────────────────────
  const bg = template.background;
  const backgroundElement: BackgroundElement = {
    id: generateId(),
    type: 'background',
    fill: bg.fill ?? '#ffffff',
    gradient: bg.gradient,
    imageUrl: bg.imageUrl,
    opacity: 1,
    locked: true,
    visible: true,
    name: 'Background',
    zIndex: zIndex++,
  };
  elements.push(backgroundElement);

  // ── 2. Decoration / shape / ornament elements ─────────────────────────────
  for (const dec of template.decorations) {
    const decX = pctToCanvas(dec.x, canvasWidth);
    const decY = pctToCanvas(dec.y, canvasHeight);
    const decW = dec.width !== undefined ? pctToCanvas(dec.width, canvasWidth) : 50;
    const decH = dec.height !== undefined ? pctToCanvas(dec.height, canvasHeight) : 50;

    if (dec.type === 'ornament') {
      const asset = dec.assetId ? getAssetById(dec.assetId) : undefined;
      const svg = dec.svgMarkup || asset?.svg;
      if (svg) {
        const ornEl: ImageElement = {
          id: generateId(),
          type: 'image',
          transform: makeTransform(decX, decY, decW, decH, dec.rotation ?? 0),
          src: svgToDataUrl(svg),
          cropX: 0,
          cropY: 0,
          cropWidth: 1,
          cropHeight: 1,
          filters: { ...DEFAULT_FILTERS, opacity: dec.opacity ?? 0.92 },
          shadow: { ...DEFAULT_SHADOW },
          border: { ...DEFAULT_BORDER },
          cornerRadius: 0,
          locked: false,
          visible: true,
          name: asset?.name || `Ornament-${dec.id}`,
          zIndex: zIndex + 10,
          flipX: false,
          flipY: false,
        };
        elements.push(ornEl);
      }
      continue;
    }

    const shapeEl: ShapeElement = {
      id: generateId(),
      type: 'shape',
      shapeType: dec.shapeType ?? 'rect',
      transform: makeTransform(decX, decY, decW, decH, dec.rotation ?? 0),
      fill: dec.fill ?? 'transparent',
      stroke: dec.stroke ?? '#000000',
      strokeWidth: dec.strokeWidth ?? 1,
      opacity: dec.opacity ?? 1,
      shadow: { ...DEFAULT_SHADOW },
      cornerRadius: dec.cornerRadius ?? 0,
      locked: false,
      visible: true,
      name: `Decoration-${dec.id}`,
      zIndex: zIndex++,
    };
    elements.push(shapeEl);
  }

  // ── 3. Photo image elements ────────────────────────────────────────────────
  // Sort slots by area descending so the largest slot gets the best photo
  const sortedSlots = [...template.photoSlots].sort(
    (a, b) => b.width * b.height - a.width * a.height
  );

  // Track which photos have been assigned
  const availablePhotos = [...photos];
  const usedPhotoIds = new Set<string>();

  for (let slotIdx = 0; slotIdx < sortedSlots.length; slotIdx++) {
    const slot = sortedSlots[slotIdx];
    const slotX = pctToCanvas(slot.x, canvasWidth);
    const slotY = pctToCanvas(slot.y, canvasHeight);
    const slotW = pctToCanvas(slot.width, canvasWidth);
    const slotH = pctToCanvas(slot.height, canvasHeight);

    if (availablePhotos.length === 0) {
      if (photos.length === 0) {
        elements.push({
          id: generateId(),
          type: 'image',
          transform: makeTransform(slotX, slotY, slotW, slotH, slot.rotation ?? 0),
          src: createDarkroomSlotDataUrl(slotIdx),
          cropX: 0,
          cropY: 0,
          cropWidth: 1,
          cropHeight: 1,
          filters: { ...DEFAULT_FILTERS },
          shadow: slot.shadow
            ? { enabled: true, color: '#000000', blur: 14, offsetX: 0, offsetY: 6, opacity: 0.28 }
            : { ...DEFAULT_SHADOW },
          border:
            slot.borderWidth && slot.borderWidth > 0
              ? { enabled: true, color: slot.borderColor || '#ffffff', width: slot.borderWidth, style: 'solid' }
              : { ...DEFAULT_BORDER },
          cornerRadius: slot.cornerRadius ?? 0,
          maskShape: slot.shape === 'ellipse' ? 'circle' : slot.shape || 'rect',
          locked: false,
          visible: true,
          name: slot.label || `Photo ${slotIdx + 1}`,
          zIndex: zIndex++,
          flipX: false,
          flipY: false,
        });
        continue;
      }
      break;
    }

    // Find the unused photo with the best orientation match for this slot
    let bestIdx = 0;
    let bestScore = Infinity;
    for (let i = 0; i < availablePhotos.length; i++) {
      if (usedPhotoIds.has(availablePhotos[i].id)) continue;
      const score = orientationMatchScore(availablePhotos[i], slot);
      if (score < bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }

    const photo = availablePhotos[bestIdx];
    usedPhotoIds.add(photo.id);
    availablePhotos.splice(bestIdx, 1);

    // Calculate crop to fill the slot while maintaining photo aspect ratio
    const photoAr = photo.aspectRatio; // width / height
    const slotAr = slotW / slotH;

    let cropX = 0;
    let cropY = 0;
    let cropW = photo.width;
    let cropH = photo.height;

    if (photoAr > slotAr) {
      // Photo is wider than slot – crop sides
      cropW = Math.round(photo.height * slotAr);
      cropX = Math.round((photo.width - cropW) / 2);
    } else if (photoAr < slotAr) {
      // Photo is taller than slot – crop top/bottom
      cropH = Math.round(photo.width / slotAr);
      cropY = Math.round((photo.height - cropH) / 2);
    }

    const imageEl: ImageElement = {
      id: generateId(),
      type: 'image',
      transform: makeTransform(slotX, slotY, slotW, slotH, slot.rotation ?? 0),
      src: photo.dataUrl,
      originalSrc: photo.path,
      cropX: photo.width > 0 ? cropX / photo.width : 0,
      cropY: photo.height > 0 ? cropY / photo.height : 0,
      cropWidth: photo.width > 0 ? cropW / photo.width : 1,
      cropHeight: photo.height > 0 ? cropH / photo.height : 1,
      filters: { ...DEFAULT_FILTERS },
      shadow: slot.shadow
        ? { enabled: true, color: '#000000', blur: 14, offsetX: 0, offsetY: 6, opacity: 0.28 }
        : { ...DEFAULT_SHADOW },
      border:
        slot.borderWidth && slot.borderWidth > 0
          ? { enabled: true, color: slot.borderColor || '#ffffff', width: slot.borderWidth, style: 'solid' }
          : { ...DEFAULT_BORDER },
      cornerRadius: slot.cornerRadius ?? 0,
      maskShape: slot.shape === 'ellipse' ? 'circle' : slot.shape || 'rect',
      locked: false,
      visible: true,
      name: photo.name,
      zIndex: zIndex++,
      flipX: false,
      flipY: false,
    };
    elements.push(imageEl);
  }

  // ── 4. Text elements from template text slots ──────────────────────────────
  for (const textSlot of template.textSlots) {
    const tsX = pctToCanvas(textSlot.x, canvasWidth);
    const tsY = pctToCanvas(textSlot.y, canvasHeight);
    const tsW = pctToCanvas(textSlot.width, canvasWidth);
    const tsH = pctToCanvas(textSlot.height, canvasHeight);

    const textEl: TextElement = {
      id: generateId(),
      type: 'text',
      transform: makeTransform(tsX, tsY, tsW, tsH),
      text: textSlot.placeholder,
      fontFamily: textSlot.fontFamily || 'Georgia',
      fontSize: textSlot.fontSize || 24,
      fontStyle: (textSlot.fontStyle as TextElement['fontStyle']) || 'normal',
      textDecoration: '',
      align: textSlot.align || 'center',
      fill: textSlot.fill || '#333333',
      stroke: '',
      strokeWidth: 0,
      letterSpacing: textSlot.letterSpacing ?? 0,
      lineHeight: 1.4,
      shadow: { ...DEFAULT_SHADOW },
      opacity: 1,
      locked: false,
      visible: true,
      name: `Text-${textSlot.id}`,
      zIndex: zIndex++,
      padding: 8,
      wrap: 'word',
    };
    elements.push(textEl);
  }

  return {
    id: generateId(),
    pageNumber,
    elements,
    isSpread: template.isSpread,
    thumbnail: undefined,
    notes: '',
  };
}

/**
 * Main entry point: auto-distribute a photo library across album pages.
 *
 * Algorithm overview:
 * 1. Sort photos by orientation (grouping similar orientations).
 * 2. Respect `config.photosPerPage` as the target photos-per-page.
 * 3. The first page (cover) uses `config.coverStyle` to select templates.
 * 4. The last page uses `config.endStyle`.
 * 5. Interior pages pick the best template from `templates` for each batch.
 * 6. Each batch is converted to an AlbumPage via `applyTemplateWithPhotos`.
 *
 * @param photos    - Full photo library to lay out.
 * @param project   - Album project (provides canvas dimensions).
 * @param templates - Available templates to choose from.
 * @param config    - Auto layout configuration.
 * @returns Array of AlbumPage objects, ordered from first to last.
 */
export function generateAutoLayout(
  photos: PhotoItem[],
  project: AlbumProject,
  templates: AlbumTemplate[],
  config: AutoLayoutConfig
): AlbumPage[] {
  if (photos.length === 0) {
    throw new Error('No photos provided for auto layout.');
  }
  if (templates.length === 0) {
    throw new Error('No templates provided for auto layout.');
  }

  // Derive canvas pixel dimensions from the project
  const { widthInches, heightInches, dpi } = project.dimensions;
  const canvasWidth = Math.round(widthInches * dpi);
  const canvasHeight = Math.round(heightInches * dpi);

  // Step 2: Sort photos
  const sortedPhotos = sortPhotosForLayout(photos);
  const photosPerPage = Math.max(1, config.photosPerPage);
  const pages: AlbumPage[] = [];

  let cursor = 0;
  let pageNumber = 1;

  // Step 3: Place cover page first
  if (sortedPhotos.length > 0) {
    const coverTarget = config.coverStyle === 'single' ? 1 : Math.min(photosPerPage, sortedPhotos.length);
    const coverBatch = sortedPhotos.slice(0, coverTarget);
    const exactCoverPool = templates.filter((t) => t.photoCount === coverTarget);
    const fallbackCoverPool = templates.filter((t) => t.photoCount >= 1 && t.photoCount <= coverTarget);
    const coverPool = exactCoverPool.length > 0 ? exactCoverPool : fallbackCoverPool.length > 0 ? fallbackCoverPool : templates;

    const coverTemplate = selectBestTemplate(coverBatch, coverPool, config.style);
    const coverCount = Math.min(coverTemplate.photoCount, coverBatch.length);
    pages.push(
      applyTemplateWithPhotos(
        coverTemplate,
        coverBatch.slice(0, coverCount),
        pageNumber++,
        canvasWidth,
        canvasHeight
      )
    );
    cursor += coverCount;
  }

  // Step 4: Consume all remaining photos without dropping any
  while (cursor < sortedPhotos.length) {
    const remaining = sortedPhotos.slice(cursor);
    const isLikelyEnd = remaining.length <= photosPerPage;
    const targetCount = Math.min(photosPerPage, remaining.length);
    const batch = remaining.slice(0, targetCount);

    let candidatePool: AlbumTemplate[];
    if (isLikelyEnd && config.endStyle === 'collage') {
      const endCollages = templates.filter(
        (t) => t.style === 'collage' && t.photoCount >= 1 && t.photoCount <= targetCount
      );
      candidatePool = endCollages.length > 0 ? endCollages : templates;
    } else {
      const exactInterior = templates.filter((t) => t.photoCount === targetCount);
      const fitInterior = templates.filter((t) => t.photoCount >= 1 && t.photoCount <= targetCount);
      candidatePool = exactInterior.length > 0 ? exactInterior : fitInterior.length > 0 ? fitInterior : templates;
    }

    const selectedTemplate = selectBestTemplate(batch, candidatePool, config.style);
    const placedCount = Math.min(selectedTemplate.photoCount, batch.length);

    pages.push(
      applyTemplateWithPhotos(
        selectedTemplate,
        batch.slice(0, placedCount),
        pageNumber++,
        canvasWidth,
        canvasHeight
      )
    );
    cursor += Math.max(1, placedCount);
  }

  return pages;
}
