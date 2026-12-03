// Export Engine for AlbumCraft Studio
// Handles PNG, JPEG, and PDF export of album pages with bleed support and high-DPI rendering.

import Konva from 'konva';
import { jsPDF } from 'jspdf';
import type React from 'react';
import type { AlbumPage, AlbumProject, ExportOptions } from '../types/album';
import { inchesToPixels, mmToPixels } from '../utils/helpers';
import { traceMaskPath } from '../utils/maskPaths';

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

/** Slugify a string for use in filenames */
function toSlug(str: string): string {
  return str
    .trim()
    .replace(/[^a-zA-Z0-9 ]/g, '')
    .replace(/\s+/g, '-');
}

/**
 * Build a human-readable filename for a single page export.
 * Example: "Wedding-Album-Page-3.jpg"
 */
function buildFilename(
  project: AlbumProject,
  pageNumber: number | null,
  format: 'jpeg' | 'png' | 'pdf'
): string {
  const ext = format === 'jpeg' ? 'jpg' : format;
  const projectSlug = toSlug(project.name) || 'AlbumCraft';
  if (pageNumber !== null) {
    return `${projectSlug}-Page-${pageNumber}.${ext}`;
  }
  return `${projectSlug}.${ext}`;
}

/**
 * Trigger a browser download of a data URL.
 */
function triggerDownload(dataUrl: string, filename: string): void {
  const anchor = document.createElement('a');
  anchor.href = dataUrl;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

/** Wait for all images in a Konva stage to finish loading before export */
async function waitForStageImages(stage: Konva.Stage): Promise<void> {
  const images = stage.find('Image') as Konva.Image[];
  await Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          const nativeImg = img.image() as HTMLImageElement | undefined;
          if (!nativeImg || nativeImg.complete) {
            resolve();
          } else {
            nativeImg.onload = () => resolve();
            nativeImg.onerror = () => resolve(); // resolve anyway on error
          }
        })
    )
  );
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Calculate the pixel dimensions for export including optional bleed.
 *
 * @param project - The album project containing dimension config.
 * @param dpi     - Target DPI for the export.
 * @returns Object with `width` and `height` in pixels.
 */
export function getExportDimensions(
  project: AlbumProject,
  dpi: number
): { width: number; height: number } {
  const { widthInches, heightInches } = project.dimensions;
  const width = inchesToPixels(widthInches, dpi);
  const height = inchesToPixels(heightInches, dpi);
  return { width, height };
}

/**
 * Validate ExportOptions against a project and return an array of error strings.
 * An empty array means the options are valid.
 */
export function validateExportOptions(
  options: ExportOptions,
  project: AlbumProject
): string[] {
  const errors: string[] = [];

  if (!['jpeg', 'png', 'pdf'].includes(options.format)) {
    errors.push(`Unsupported format: "${options.format}". Must be jpeg, png, or pdf.`);
  }

  if (options.format === 'jpeg') {
    if (options.quality < 0 || options.quality > 1) {
      errors.push(`JPEG quality must be between 0 and 1 (got ${options.quality}).`);
    }
  }

  const validDpis = [72, 96, 150, 200, 300, 600];
  if (options.dpi <= 0) {
    errors.push(`DPI must be a positive number (got ${options.dpi}).`);
  } else if (options.dpi > 1200) {
    errors.push(`DPI is unreasonably high (${options.dpi}). Maximum supported is 1200.`);
  } else if (!validDpis.includes(options.dpi)) {
    // Warning only – not a hard error
    // Keeping this as an informational comment: unusual DPI values are accepted.
  }

  if (options.pageRange === 'custom') {
    if (!options.customPages || options.customPages.length === 0) {
      errors.push('Custom page range selected but no pages specified.');
    } else {
      const maxPage = project.pages.length;
      for (const p of options.customPages) {
        if (p < 1 || p > maxPage) {
          errors.push(`Page ${p} is out of range (project has ${maxPage} pages).`);
        }
      }
    }
  }

  if (options.includeBleed) {
    if (project.dimensions.bleedMm <= 0) {
      errors.push(
        'Include bleed is enabled but the project has no bleed margin configured (bleedMm = 0).'
      );
    }
  }

  return errors;
}

/**
 * Export the current Konva stage as a data URL for a single page.
 *
 * The function temporarily scales the stage up to match the target export
 * resolution (based on `options.dpi`), captures the image, then restores
 * the stage to its original size.
 *
 * @param stageRef - React ref pointing to the live Konva Stage.
 * @param options  - Export configuration.
 * @param project  - Album project (for dimension info and filename).
 * @returns A base64 data URL of the exported page.
 */
export async function exportPageAsDataUrl(
  stageRef: React.RefObject<Konva.Stage>,
  options: ExportOptions,
  project: AlbumProject
): Promise<string> {
  const stage = stageRef.current;
  if (!stage) {
    throw new Error('Stage reference is not mounted. Cannot export.');
  }

  await waitForStageImages(stage);

  // Calculate target pixel dimensions
  const { width: exportW, height: exportH } = getExportDimensions(project, options.dpi);

  // Add bleed pixels if requested
  const bleedPx = options.includeBleed
    ? mmToPixels(project.dimensions.bleedMm, options.dpi)
    : 0;

  const totalW = exportW + bleedPx * 2;
  const totalH = exportH + bleedPx * 2;

  // Remember current stage size to restore later
  const originalW = stage.width();
  const originalH = stage.height();
  const originalScaleX = stage.scaleX();
  const originalScaleY = stage.scaleY();

  // Scale stage to export resolution
  const scaleX = totalW / originalW;
  const scaleY = totalH / originalH;

  stage.width(totalW);
  stage.height(totalH);
  stage.scaleX(scaleX);
  stage.scaleY(scaleY);
  stage.draw();

  const mimeType = options.format === 'png' ? 'image/png' : 'image/jpeg';
  const dataUrl = stage.toDataURL({
    mimeType,
    quality: options.format === 'jpeg' ? options.quality : 1,
    pixelRatio: 1,
    x: options.includeBleed ? 0 : 0,
    y: options.includeBleed ? 0 : 0,
    width: totalW,
    height: totalH,
  });

  // Restore original stage dimensions
  stage.width(originalW);
  stage.height(originalH);
  stage.scaleX(originalScaleX);
  stage.scaleY(originalScaleY);
  stage.draw();

  return dataUrl;
}

/**
 * Export all (or a filtered set of) pages as an array of data URL strings.
 *
 * @param pages      - Full list of album pages.
 * @param project    - The album project.
 * @param options    - Export configuration.
 * @param renderPage - Caller-supplied function that renders a given page and
 *                     returns its data URL (e.g. by mounting it off-screen).
 * @returns Array of base64 data URLs, one per exported page.
 */
export async function exportAllPages(
  pages: AlbumPage[],
  project: AlbumProject,
  options: ExportOptions,
  renderPage: (page: AlbumPage) => Promise<string>
): Promise<string[]> {
  const errors = validateExportOptions(options, project);
  if (errors.length > 0) {
    throw new Error(`Export validation failed:\n${errors.join('\n')}`);
  }

  // Determine which pages to export
  let pagesToExport: AlbumPage[];
  if (options.pageRange === 'all') {
    pagesToExport = [...pages];
  } else if (options.pageRange === 'custom' && options.customPages) {
    const pageNumbers = new Set(options.customPages);
    pagesToExport = pages.filter((p) => pageNumbers.has(p.pageNumber));
  } else {
    // 'current' – the caller should have passed only the current page; export all passed pages
    pagesToExport = [...pages];
  }

  const results: string[] = [];
  for (const page of pagesToExport) {
    const dataUrl = await renderPage(page);
    results.push(dataUrl);
  }

  // For non-PDF single-image downloads, trigger individual file saves
  if (options.format !== 'pdf') {
    pagesToExport.forEach((page, idx) => {
      const filename = buildFilename(project, page.pageNumber, options.format);
      triggerDownload(results[idx], filename);
    });
  }

  return results;
}

/**
 * Export the album as a multi-page PDF and trigger a browser download.
 *
 * Each AlbumPage becomes one PDF page with the correct physical dimensions.
 * The PDF uses the album's inch dimensions so print shops receive accurate sizing.
 *
 * @param pages      - Full list of album pages to include.
 * @param project    - The album project (dimensions, name, metadata).
 * @param options    - Export configuration (dpi, bleed, pdf metadata).
 * @param renderPage - Callback that renders a page and returns its data URL.
 */
export async function exportAsPdf(
  pages: AlbumPage[],
  project: AlbumProject,
  options: ExportOptions,
  renderPage: (page: AlbumPage) => Promise<string>
): Promise<void> {
  const errors = validateExportOptions(options, project);
  if (errors.length > 0) {
    throw new Error(`Export validation failed:\n${errors.join('\n')}`);
  }

  // Determine pages to include
  let pagesToExport: AlbumPage[];
  if (options.pageRange === 'all') {
    pagesToExport = [...pages];
  } else if (options.pageRange === 'custom' && options.customPages) {
    const pageNumbers = new Set(options.customPages);
    pagesToExport = pages.filter((p) => pageNumbers.has(p.pageNumber));
  } else {
    pagesToExport = [...pages];
  }

  if (pagesToExport.length === 0) {
    throw new Error('No pages to export. Check your page range selection.');
  }

  // Physical dimensions in mm for jsPDF
  const { widthInches, heightInches, bleedMm } = project.dimensions;
  const pageWidthMm = widthInches * 25.4 + (options.includeBleed ? bleedMm * 2 : 0);
  const pageHeightMm = heightInches * 25.4 + (options.includeBleed ? bleedMm * 2 : 0);

  const isLandscape = pageWidthMm > pageHeightMm;

  // Create jsPDF instance – first page is added automatically
  const pdf = new jsPDF({
    orientation: isLandscape ? 'landscape' : 'portrait',
    unit: 'mm',
    format: [pageWidthMm, pageHeightMm],
    compress: true,
  });

  // Set PDF metadata
  pdf.setProperties({
    title: options.pdfTitle ?? project.name,
    author: options.pdfAuthor ?? (project.clientName ?? 'AlbumCraft Studio'),
    subject: `${project.category} Album – ${project.clientName ?? ''}`.trim(),
    creator: 'AlbumCraft Studio',
    keywords: project.tags.join(', '),
  });

  for (let i = 0; i < pagesToExport.length; i++) {
    const page = pagesToExport[i];

    // Add a new PDF page for every page after the first
    if (i > 0) {
      pdf.addPage([pageWidthMm, pageHeightMm], isLandscape ? 'landscape' : 'portrait');
    }

    // Render the page to a data URL
    const dataUrl = await renderPage(page);

    // Determine image format from data URL header
    const isJpeg = dataUrl.startsWith('data:image/jpeg');
    const imgFormat = isJpeg ? 'JPEG' : 'PNG';

    // Place image to fill entire PDF page
    pdf.addImage(dataUrl, imgFormat, 0, 0, pageWidthMm, pageHeightMm, undefined, 'FAST');

    // Add a page-number label in the metadata via a hidden annotation (non-printing)
    // This is for navigation only inside PDF viewers
    pdf.setFontSize(0); // invisible
    pdf.text(`Page ${page.pageNumber}`, 0, 0);
  }

  // Output as blob to avoid massive data-URL strings
  const pdfBlob = pdf.output('blob');
  const blobUrl = URL.createObjectURL(pdfBlob);
  const filename = buildFilename(project, null, 'pdf');

  const anchor = document.createElement('a');
  anchor.href = blobUrl;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  // Revoke the object URL after a short delay to allow the download to start
  setTimeout(() => URL.revokeObjectURL(blobUrl), 10_000);
}

// ---------------------------------------------------------------------------
// Advanced: High-resolution off-screen renderer helper
// ---------------------------------------------------------------------------

/**
 * Render an AlbumPage off-screen at the target export DPI using a temporary
 * Konva Stage.  Returns the data URL.
 *
 * This is the recommended `renderPage` callback to pass to `exportAllPages`
 * and `exportAsPdf` when you do not have a live editor stage.
 *
 * @param page       - The page to render.
 * @param project    - Album project for dimension info.
 * @param options    - Export options (format, dpi, quality, bleed).
 * @param imageCache - Optional map from src URL to already-loaded HTMLImageElement
 *                     for performance (avoids reloading the same images).
 */
export async function renderPageOffscreen(
  page: AlbumPage,
  project: AlbumProject,
  options: ExportOptions,
  imageCache: Map<string, HTMLImageElement> = new Map()
): Promise<string> {
  const { width: baseW, height: baseH } = getExportDimensions(project, options.dpi);
  const bleedPx = options.includeBleed
    ? mmToPixels(project.dimensions.bleedMm, options.dpi)
    : 0;
  const totalW = baseW + bleedPx * 2;
  const totalH = baseH + bleedPx * 2;

  // Create a temporary container div (not attached to DOM; Konva still works)
  const container = document.createElement('div');
  container.style.position = 'absolute';
  container.style.left = '-99999px';
  container.style.width = `${totalW}px`;
  container.style.height = `${totalH}px`;
  document.body.appendChild(container);

  // The canvas coordinates stored in the project are at the project's base DPI
  // (usually 96 or 150 for screen). We need to scale them to the export DPI.
  const projectBaseDpi = project.dimensions.dpi || 96;
  const scaleFactor = options.dpi / projectBaseDpi;

  const stage = new Konva.Stage({
    container,
    width: totalW,
    height: totalH,
  });

  const layer = new Konva.Layer();
  stage.add(layer);

  // Helper: load an image (with caching)
  const getImage = (src: string): Promise<HTMLImageElement> => {
    if (imageCache.has(src)) {
      return Promise.resolve(imageCache.get(src)!);
    }
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        imageCache.set(src, img);
        resolve(img);
      };
      img.onerror = reject;
      img.src = src;
    });
  };

  // Sort elements by zIndex
  const sorted = [...page.elements].sort((a, b) => a.zIndex - b.zIndex);

  for (const el of sorted) {
    if (!el.visible) continue;

    if (el.type === 'background') {
      // Background rectangle covering entire canvas
      if (el.imageUrl) {
        try {
          const img = await getImage(el.imageUrl);
          const bgImg = new Konva.Image({
            x: 0,
            y: 0,
            width: totalW,
            height: totalH,
            image: img,
            opacity: el.opacity,
          });
          layer.add(bgImg);
        } catch {
          // Fallback to solid color
          const bg = new Konva.Rect({
            x: 0,
            y: 0,
            width: totalW,
            height: totalH,
            fill: el.fill || '#ffffff',
            opacity: el.opacity,
          });
          layer.add(bg);
        }
      } else if (el.gradient) {
        const bg = new Konva.Rect({
          x: 0,
          y: 0,
          width: totalW,
          height: totalH,
          opacity: el.opacity,
        });
        // Apply gradient via fillLinearGradientColorStops or fillRadialGradientColorStops
        if (el.gradient.type === 'linear') {
          const angleDeg = el.gradient.angle ?? 0;
          const angleRad = (angleDeg * Math.PI) / 180;
          const stops: (number | string)[] = [];
          for (const s of el.gradient.stops) {
            stops.push(s.offset, s.color);
          }
          bg.fillLinearGradientStartPoint({ x: 0, y: 0 });
          bg.fillLinearGradientEndPoint({
            x: Math.cos(angleRad) * totalW,
            y: Math.sin(angleRad) * totalH,
          });
          bg.fillLinearGradientColorStops(stops);
        } else {
          const stops: (number | string)[] = [];
          for (const s of el.gradient.stops) {
            stops.push(s.offset, s.color);
          }
          bg.fillRadialGradientStartPoint({ x: totalW / 2, y: totalH / 2 });
          bg.fillRadialGradientEndPoint({ x: totalW / 2, y: totalH / 2 });
          bg.fillRadialGradientStartRadius(0);
          bg.fillRadialGradientEndRadius(Math.max(totalW, totalH) / 2);
          bg.fillRadialGradientColorStops(stops);
        }
        layer.add(bg);
      } else {
        const bg = new Konva.Rect({
          x: 0,
          y: 0,
          width: totalW,
          height: totalH,
          fill: el.fill || '#ffffff',
          opacity: el.opacity,
        });
        layer.add(bg);
      }
    } else if (el.type === 'image') {
      try {
        const img = await getImage(el.src);
        const t = el.transform;
        const w = t.width * scaleFactor;
        const h = t.height * scaleFactor;
        const gx = (t.x + bleedPx / scaleFactor) * scaleFactor;
        const gy = (t.y + bleedPx / scaleFactor) * scaleFactor;
        const isPolaroid = el.maskShape === 'polaroid';
        const isShapedMask = el.maskShape === 'arch' || el.maskShape === 'circle' || el.maskShape === 'pill';
        const padSide = isPolaroid ? Math.max(8 * scaleFactor, w * 0.045) : 0;
        const padBottom = isPolaroid ? Math.max(24 * scaleFactor, h * 0.14) : 0;

        const crop =
          el.cropX > 0 || el.cropY > 0 || el.cropWidth < 1 || el.cropHeight < 1
            ? {
                x: el.cropX * img.naturalWidth,
                y: el.cropY * img.naturalHeight,
                width: Math.max(1, el.cropWidth * img.naturalWidth),
                height: Math.max(1, el.cropHeight * img.naturalHeight),
              }
            : undefined;

        const group = new Konva.Group({
          x: gx,
          y: gy,
          width: w,
          height: h,
          rotation: t.rotation,
          opacity: el.filters.opacity,
        });

        if (isPolaroid) {
          group.add(
            new Konva.Rect({
              x: 0,
              y: 0,
              width: w,
              height: h,
              fill: '#faf8f5',
              cornerRadius: 2 * scaleFactor,
              shadowEnabled: true,
              shadowColor: '#000000',
              shadowBlur: 18 * scaleFactor,
              shadowOffsetX: 2 * scaleFactor,
              shadowOffsetY: 6 * scaleFactor,
              shadowOpacity: 0.28,
            })
          );
        }

        const innerW = Math.max(4, w - padSide * 2);
        const innerH = Math.max(4, h - padSide - padBottom);
        const clipGroup = new Konva.Group({
          x: padSide,
          y: padSide,
          clipFunc: isShapedMask
            ? (ctx) => traceMaskPath(ctx as unknown as Parameters<typeof traceMaskPath>[0], el.maskShape, w, h, el.cornerRadius * scaleFactor)
            : undefined,
        });

        const konvaImg = new Konva.Image({
          x: 0,
          y: 0,
          width: innerW,
          height: innerH,
          scaleX: el.flipX ? -1 : 1,
          scaleY: el.flipY ? -1 : 1,
          offsetX: el.flipX ? innerW : 0,
          offsetY: el.flipY ? innerH : 0,
          image: img,
          crop,
          cornerRadius: !isShapedMask && !isPolaroid ? el.cornerRadius * scaleFactor : 0,
        });

        if (!isShapedMask && !isPolaroid && el.shadow.enabled) {
          konvaImg.shadowColor(el.shadow.color);
          konvaImg.shadowBlur(el.shadow.blur * scaleFactor);
          konvaImg.shadowOffsetX(el.shadow.offsetX * scaleFactor);
          konvaImg.shadowOffsetY(el.shadow.offsetY * scaleFactor);
          konvaImg.shadowOpacity(el.shadow.opacity);
        }

        if (!isShapedMask && el.border.enabled) {
          konvaImg.strokeEnabled(true);
          konvaImg.stroke(el.border.color);
          konvaImg.strokeWidth(el.border.width * scaleFactor);
        }

        const activeFilters: Parameters<Konva.Image['filters']>[0] = [];
        if (el.filters.brightness !== 0 || el.filters.contrast !== 0) {
          activeFilters.push(Konva.Filters.Brighten, Konva.Filters.Contrast);
          konvaImg.brightness(el.filters.brightness);
          konvaImg.contrast(el.filters.contrast * 100);
        }
        if (el.filters.blur > 0) {
          activeFilters.push(Konva.Filters.Blur);
          konvaImg.blurRadius(el.filters.blur);
        }
        if (el.filters.saturation !== 0) {
          activeFilters.push(Konva.Filters.HSL);
          konvaImg.saturation(el.filters.saturation);
          konvaImg.hue(el.filters.hue);
        }
        if (activeFilters.length > 0) {
          konvaImg.cache();
          konvaImg.filters(activeFilters);
        }

        clipGroup.add(konvaImg);
        group.add(clipGroup);

        if (isShapedMask && el.border.enabled) {
          group.add(
            new Konva.Shape({
              sceneFunc: (ctx, shape) => {
                traceMaskPath(ctx as unknown as Parameters<typeof traceMaskPath>[0], el.maskShape, w, h, el.cornerRadius * scaleFactor);
                ctx.fillStrokeShape(shape);
              },
              stroke: el.border.color,
              strokeWidth: el.border.width * scaleFactor,
            })
          );
        }

        layer.add(group);
      } catch {
        // If image fails to load, draw a placeholder rectangle
        const placeholder = new Konva.Rect({
          x: el.transform.x * scaleFactor,
          y: el.transform.y * scaleFactor,
          width: el.transform.width * scaleFactor,
          height: el.transform.height * scaleFactor,
          fill: '#cccccc',
        });
        layer.add(placeholder);
      }
    } else if (el.type === 'text') {
      const t = el.transform;
      const konvaText = new Konva.Text({
        x: (t.x + bleedPx / scaleFactor) * scaleFactor,
        y: (t.y + bleedPx / scaleFactor) * scaleFactor,
        width: t.width * scaleFactor,
        height: t.height * scaleFactor,
        rotation: t.rotation,
        scaleX: t.scaleX,
        scaleY: t.scaleY,
        text: el.text,
        fontFamily: el.fontFamily,
        fontSize: el.fontSize * scaleFactor,
        fontStyle: el.fontStyle,
        textDecoration: el.textDecoration,
        align: el.align,
        fill: el.fill,
        stroke: el.stroke || undefined,
        strokeWidth: el.strokeWidth * scaleFactor,
        letterSpacing: el.letterSpacing,
        lineHeight: el.lineHeight,
        opacity: el.opacity,
        padding: el.padding * scaleFactor,
        wrap: el.wrap,
      });

      if (el.shadow.enabled) {
        konvaText.shadowColor(el.shadow.color);
        konvaText.shadowBlur(el.shadow.blur * scaleFactor);
        konvaText.shadowOffsetX(el.shadow.offsetX * scaleFactor);
        konvaText.shadowOffsetY(el.shadow.offsetY * scaleFactor);
        konvaText.shadowOpacity(el.shadow.opacity);
      }

      layer.add(konvaText);
    } else if (el.type === 'shape') {
      const t = el.transform;
      const sharedProps = {
        x: (t.x + bleedPx / scaleFactor) * scaleFactor,
        y: (t.y + bleedPx / scaleFactor) * scaleFactor,
        rotation: t.rotation,
        scaleX: t.scaleX,
        scaleY: t.scaleY,
        fill: el.fill,
        stroke: el.stroke || undefined,
        strokeWidth: el.strokeWidth * scaleFactor,
        opacity: el.opacity,
      };

      let shape: Konva.Shape;
      if (el.shapeType === 'ellipse') {
        shape = new Konva.Ellipse({
          ...sharedProps,
          radiusX: (t.width / 2) * scaleFactor,
          radiusY: (t.height / 2) * scaleFactor,
        });
      } else if (el.shapeType === 'star') {
        shape = new Konva.Star({
          ...sharedProps,
          numPoints: el.numPoints ?? 5,
          innerRadius: (el.innerRadius ?? t.width * 0.25) * scaleFactor,
          outerRadius: (el.outerRadius ?? t.width * 0.5) * scaleFactor,
        });
      } else {
        // Default: rect
        shape = new Konva.Rect({
          ...sharedProps,
          width: t.width * scaleFactor,
          height: t.height * scaleFactor,
          cornerRadius: el.cornerRadius * scaleFactor,
        });
      }

      if (el.shadow.enabled) {
        shape.shadowColor(el.shadow.color);
        shape.shadowBlur(el.shadow.blur * scaleFactor);
        shape.shadowOffsetX(el.shadow.offsetX * scaleFactor);
        shape.shadowOffsetY(el.shadow.offsetY * scaleFactor);
        shape.shadowOpacity(el.shadow.opacity);
      }

      layer.add(shape);
    }
  }

  layer.draw();

  const mimeType = options.format === 'png' ? 'image/png' : 'image/jpeg';
  const dataUrl = stage.toDataURL({
    mimeType,
    quality: options.format === 'jpeg' ? options.quality : 1,
    pixelRatio: 1,
  });

  // Clean up the temporary DOM node and Konva stage
  stage.destroy();
  document.body.removeChild(container);

  return dataUrl;
}

// ---------------------------------------------------------------------------
// Convenience: export a single page from a live stage and immediately download
// ---------------------------------------------------------------------------

/**
 * Export the currently visible Konva stage as a single image file and
 * trigger an immediate browser download.
 *
 * @param stageRef   - Ref to the live Konva Stage.
 * @param options    - Export options.
 * @param project    - Album project.
 * @param pageNumber - Page number for the filename.
 */
export async function exportAndDownloadPage(
  stageRef: React.RefObject<Konva.Stage>,
  options: ExportOptions,
  project: AlbumProject,
  pageNumber: number
): Promise<void> {
  const errors = validateExportOptions(options, project);
  if (errors.length > 0) {
    throw new Error(`Export validation failed:\n${errors.join('\n')}`);
  }

  const dataUrl = await exportPageAsDataUrl(stageRef, options, project);
  const filename = buildFilename(project, pageNumber, options.format);
  triggerDownload(dataUrl, filename);
}
