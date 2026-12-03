import assert from 'node:assert/strict';
import { getAllTemplates, getTemplatesByCategory, getTemplateById } from '../src/templates/index';
import { generateAutoLayout, sortPhotosForLayout, selectBestTemplate } from '../src/engine/autoLayout';
import { getExportDimensions, validateExportOptions } from '../src/engine/exportEngine';
import { ALL_ASSETS, searchAssets } from '../src/assets/assetLibrary';
import { generateProceduralAsset, sanitizeSvg } from '../src/engine/promptAssetEngine';
import { inchesToPixels, mmToPixels, checkPrintResolution, CATEGORY_NAMES, ALBUM_SIZE_PRESETS } from '../src/utils/helpers';
import type { AlbumCategory, AlbumProject, PhotoItem } from '../src/types/album';

export async function runCoreTests(): Promise<void> {
  // 1. Template Library Verification
  const templates = getAllTemplates();
  console.log(`Loaded ${templates.length} templates.`);
  assert.ok(templates.length >= 120, `Expected >=120 templates, got ${templates.length}`);

  const ids = new Set<string>();
  for (const t of templates) {
    assert.ok(!ids.has(t.id), `Duplicate template ID: ${t.id}`);
    ids.add(t.id);
    for (const s of t.photoSlots) {
      assert.ok(s.x >= 0 && s.y >= 0, `Negative coords in ${t.id}/${s.id}`);
      assert.ok(s.x + s.width <= 100.5, `Slot width overflow in ${t.id}/${s.id}: ${s.x + s.width}`);
      assert.ok(s.y + s.height <= 100.5, `Slot height overflow in ${t.id}/${s.id}: ${s.y + s.height}`);
    }
  }

  const requiredCategories: AlbumCategory[] = [
    'wedding', 'prewedding', 'engagement', 'birthday', 'halfSaree',
    'saree', 'baby', 'maternity', 'traditional', 'fashion', 'outdoor', 'custom',
  ];
  for (const cat of requiredCategories) {
    const list = getTemplatesByCategory(cat);
    assert.ok(list.length >= 8, `Category ${cat} has only ${list.length} templates`);
    assert.ok(CATEGORY_NAMES[cat], `Missing CATEGORY_NAMES entry for ${cat}`);
  }
  assert.ok(getTemplateById('wedding-001'), 'Expected wedding-001 to exist');
  assert.ok(getTemplateById('saree-001'), 'Expected saree-001 to exist');
  assert.ok(getTemplateById('fashion-001'), 'Expected fashion-001 to exist');
  assert.ok(getTemplateById('outdoor-001'), 'Expected outdoor-001 to exist');

  // 2. Print & DPI Calculations
  assert.equal(inchesToPixels(12, 300), 3600);
  assert.equal(inchesToPixels(24, 300), 7200);
  assert.equal(mmToPixels(25.4, 300), 300);
  assert.ok(ALBUM_SIZE_PRESETS.some((p) => p.widthInches === 24 && p.heightInches === 12), 'Missing 12x24 spread preset');

  const lowRes = checkPrintResolution(800, 600, 12, 8, 300);
  assert.equal(lowRes.ok, false, '800x600 at 12x8 should fail 150 DPI minimum');
  const midRes = checkPrintResolution(2400, 1600, 12, 8, 300);
  assert.equal(midRes.ok, true);
  assert.ok(midRes.warning, '200 DPI image at 300 DPI target should emit warning');
  const hiRes = checkPrintResolution(3600, 2400, 12, 8, 300);
  assert.equal(hiRes.ok, true);
  assert.equal(hiRes.warning, undefined);

  // 3. Auto-Layout Engine Verification
  const samplePhotos: PhotoItem[] = [
    { id: 'p1', name: 'land1.jpg', path: 'land1.jpg', dataUrl: 'data:image/jpeg;base64,abc', thumbnailUrl: '', width: 4000, height: 2667, fileSize: 2000000, mimeType: 'image/jpeg', orientation: 'landscape', aspectRatio: 1.5, isFavorite: true, tags: [], importedAt: '2026-11-01' },
    { id: 'p2', name: 'port1.jpg', path: 'port1.jpg', dataUrl: 'data:image/jpeg;base64,def', thumbnailUrl: '', width: 2667, height: 4000, fileSize: 2000000, mimeType: 'image/jpeg', orientation: 'portrait', aspectRatio: 0.667, isFavorite: false, tags: [], importedAt: '2026-11-01' },
    { id: 'p3', name: 'land2.jpg', path: 'land2.jpg', dataUrl: 'data:image/jpeg;base64,ghi', thumbnailUrl: '', width: 4000, height: 2667, fileSize: 2000000, mimeType: 'image/jpeg', orientation: 'landscape', aspectRatio: 1.5, isFavorite: false, tags: [], importedAt: '2026-11-01' },
    { id: 'p4', name: 'sq1.jpg', path: 'sq1.jpg', dataUrl: 'data:image/jpeg;base64,jkl', thumbnailUrl: '', width: 3000, height: 3000, fileSize: 1800000, mimeType: 'image/jpeg', orientation: 'square', aspectRatio: 1.0, isFavorite: false, tags: [], importedAt: '2026-11-01' },
    { id: 'p5', name: 'port2.jpg', path: 'port2.jpg', dataUrl: 'data:image/jpeg;base64,mno', thumbnailUrl: '', width: 2667, height: 4000, fileSize: 2000000, mimeType: 'image/jpeg', orientation: 'portrait', aspectRatio: 0.667, isFavorite: false, tags: [], importedAt: '2026-11-01' },
  ];

  const sorted = sortPhotosForLayout(samplePhotos);
  assert.equal(sorted.length, 5);
  const bestTpl = selectBestTemplate(samplePhotos.slice(0, 3), getTemplatesByCategory('wedding'), 'luxury');
  assert.ok(bestTpl, 'selectBestTemplate should return a template');

  const mockProject: AlbumProject = {
    id: 'proj-1',
    name: 'Test Wedding',
    category: 'wedding',
    createdAt: '2026-11-01',
    updatedAt: '2026-11-01',
    dimensions: { widthInches: 12, heightInches: 8, dpi: 300, bleedMm: 3, safeMm: 5, orientation: 'landscape' },
    pages: [{ id: 'pg-1', pageNumber: 1, elements: [], isSpread: false }],
    photoPaths: [],
    tags: [],
    pageCount: 1,
    isSpreadMode: false,
  };

  for (const style of ['minimal', 'balanced', 'collage', 'traditional', 'luxury'] as const) {
    const pages = generateAutoLayout(samplePhotos, mockProject, templates, {
      style,
      photosPerPage: 2,
      gap: 2,
      coverStyle: 'single',
      endStyle: 'collage',
    });
    assert.ok(pages.length >= 2, `AutoLayout style ${style} generated ${pages.length} pages`);
    const placedImages = pages.flatMap((p) => p.elements.filter((e) => e.type === 'image'));
    assert.ok(placedImages.length >= 5, `AutoLayout style ${style} dropped photos`);
  }

  // 4. Export Dimension & Validation Verification
  const dims = getExportDimensions(mockProject, 300);
  assert.equal(dims.width, 3600);
  assert.equal(dims.height, 2400);

  const validErrors = validateExportOptions(
    { format: 'pdf', quality: 0.95, dpi: 300, pageRange: 'all', includeBleed: true },
    mockProject
  );
  assert.equal(validErrors.length, 0, `Unexpected export validation errors: ${validErrors.join('; ')}`);

  const badErrors = validateExportOptions(
    { format: 'jpeg', quality: 2, dpi: 1500, pageRange: 'custom', customPages: [], includeBleed: false },
    mockProject
  );
  assert.ok(badErrors.length >= 3, `Expected >= 3 invalid export errors, got ${badErrors.length}`);

  // 5. Asset Library & Search Verification
  assert.ok(ALL_ASSETS.length >= 40, `Expected >= 40 assets, got ${ALL_ASSETS.length}`);
  assert.ok(searchAssets('mandala').length >= 1, 'Search for mandala failed');
  assert.ok(searchAssets('floral').length >= 2, 'Search for floral failed');
  assert.ok(searchAssets('editorial').length >= 3, 'Search for editorial failed');

  // 6. Procedural Prompt-to-Asset Verification
  const p1 = generateProceduralAsset('Royal crimson & gold mandala');
  assert.ok(p1.svg.includes('<svg') && p1.svg.includes('</svg>'));
  const p2 = generateProceduralAsset('Blush pink floral bouquet');
  assert.ok(p2.svg.includes('<svg'));
  assert.equal(sanitizeSvg('<svg><script>alert(1)</script><circle/></svg>')?.includes('<script>'), false);

  // 7. Flagship 2026 Editorial Templates & Normalized Crop Verification
  assert.ok(templates.some((t) => t.id === 'flag-wed-arch-spread'), 'Expected flagship arch spread template');
  const flagship = templates.filter((t) => t.id.startsWith('flag-'));
  assert.ok(flagship.length >= 10, `Expected >= 10 flagship templates, got ${flagship.length}`);
  assert.ok(
    flagship.some((t) => t.photoSlots.some((s) => s.shape === 'arch' || s.shape === 'pill' || s.shape === 'polaroid')),
    'Expected modern mask shapes (arch/pill/polaroid) in flagship templates'
  );
  assert.ok(
    templates.filter((t) => !t.id.startsWith('flag-')).every((t) => t.decorations.length > 0 && Boolean(t.background.gradient)),
    'Enriched base templates should have balanced gradients and decorations'
  );
  const firstAutoPage = generateAutoLayout(samplePhotos, mockProject, templates, {
    style: 'balanced',
    photosPerPage: 2,
    gap: 2,
    coverStyle: 'single',
    endStyle: 'collage',
  })[0];
  const imgEls = firstAutoPage.elements.filter((e) => e.type === 'image');
  for (const img of imgEls) {
    if (img.type === 'image') {
      assert.ok(img.cropWidth > 0 && img.cropWidth <= 1, `Expected normalized cropWidth (0..1], got ${img.cropWidth}`);
      assert.ok(img.cropHeight > 0 && img.cropHeight <= 1, `Expected normalized cropHeight (0..1], got ${img.cropHeight}`);
    }
  }

  console.log('ALL CORE ENGINE TESTS PASSED!');
}
