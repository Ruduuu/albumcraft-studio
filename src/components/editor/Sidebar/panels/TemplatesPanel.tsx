import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { getAllTemplates } from '../../../../templates/index';
import type { AlbumTemplate, CanvasElement, ImageElement, TextElement, BackgroundElement, ShapeElement } from '../../../../types/album';
import { useEditorStore } from '../../../../store/editorStore';
import { useProjectStore } from '../../../../store/projectStore';
import { useHistoryStore } from '../../../../store/historyStore';
import { generateId, pctToCanvas, inchesToPixels } from '../../../../utils/helpers';
import { getAssetById, svgToDataUrl } from '../../../../assets/assetLibrary';
import TemplateThumbnail from '../../TemplateThumbnail';

const CATEGORIES: Array<{ id: string; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'wedding', label: 'Wedding' },
  { id: 'prewedding', label: 'Pre-Wedding' },
  { id: 'engagement', label: 'Engagement' },
  { id: 'birthday', label: 'Birthday' },
  { id: 'halfSaree', label: 'Half-Saree' },
  { id: 'saree', label: 'Saree' },
  { id: 'baby', label: 'Baby' },
  { id: 'maternity', label: 'Maternity' },
  { id: 'traditional', label: 'Traditional' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'outdoor', label: 'Outdoor' },
  { id: 'custom', label: 'Custom' },
];

const STYLES: Array<{ id: string; label: string }> = [
  { id: 'all', label: 'All Styles' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'luxury', label: 'Luxury' },
  { id: 'traditional', label: 'Traditional' },
  { id: 'floral', label: 'Floral' },
  { id: 'cinematic', label: 'Cinematic' },
  { id: 'collage', label: 'Collage' },
  { id: 'magazine', label: 'Magazine' },
  { id: 'modern', label: 'Modern' },
];

function TemplatePreviewCard({
  template,
  onApply,
}: {
  template: AlbumTemplate;
  onApply: (t: AlbumTemplate) => void;
}) {
  return (
    <div
      className="template-card"
      onClick={() => onApply(template)}
      title={`Apply: ${template.name}`}
    >
      <TemplateThumbnail template={template} />
      {/* Info */}
      <div style={{ padding: '6px 8px' }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {template.name}
        </div>
        <div style={{ display: 'flex', gap: 4, marginTop: 3, flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: 9,
              padding: '1px 5px',
              borderRadius: 3,
              background: 'var(--accent-muted)',
              color: 'var(--accent-primary)',
              fontWeight: 600,
              textTransform: 'uppercase',
            }}
          >
            {template.style}
          </span>
          <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>
            {template.photoCount} photo{template.photoCount !== 1 ? 's' : ''}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function TemplatesPanel() {
  const [category, setCategory] = useState('all');
  const [style, setStyle] = useState('all');
  const [search, setSearch] = useState('');

  const editorStore = useEditorStore();
  const projectStore = useProjectStore();
  const historyStore = useHistoryStore();

  const filtered = useMemo(() => {
    let list = getAllTemplates();
    if (category !== 'all') list = list.filter((t) => t.category === category);
    if (style !== 'all') list = list.filter((t) => t.style === style);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }
    return list;
  }, [category, style, search]);

  const applyTemplate = (template: AlbumTemplate) => {
    const { currentProject } = projectStore;
    const { currentPageData } = editorStore;
    if (!currentProject || !currentPageData) return;

    const dims = currentProject.dimensions;
    const canvasW = inchesToPixels(dims.widthInches, 96);
    const canvasH = inchesToPixels(dims.heightInches, 96);

    const newElements: CanvasElement[] = [];

    // Background element
    const bg: BackgroundElement = {
      id: generateId(),
      type: 'background',
      fill: template.background.fill || '#ffffff',
      gradient: template.background.gradient,
      opacity: 1,
      locked: true,
      visible: true,
      name: 'Background',
      zIndex: 0,
    };
    newElements.push(bg);

    // Photo frame placeholders
    template.photoSlots.forEach((slot, i) => {
      const imgEl: ImageElement = {
        id: generateId(),
        type: 'image',
        name: slot.label || `Photo ${i + 1}`,
        transform: {
          x: pctToCanvas(slot.x, canvasW),
          y: pctToCanvas(slot.y, canvasH),
          width: pctToCanvas(slot.width, canvasW),
          height: pctToCanvas(slot.height, canvasH),
          rotation: slot.rotation || 0,
          scaleX: 1,
          scaleY: 1,
        },
        src: `data:image/svg+xml,${encodeURIComponent(
          `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><defs><linearGradient id="pbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e8dfd3"/><stop offset="100%" stop-color="#c9bba8"/></linearGradient></defs><rect fill="url(#pbg)" width="400" height="300"/><rect x="14" y="14" width="372" height="272" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="1.5"/><text x="200" y="150" fill="#5b4e42" font-family="Georgia, serif" font-style="italic" font-size="18" text-anchor="middle" dominant-baseline="middle">Drop Photo Here</text></svg>`
        )}`,
        cropX: 0,
        cropY: 0,
        cropWidth: 1,
        cropHeight: 1,
        filters: { brightness: 0, contrast: 0, saturation: 0, hue: 0, blur: 0, opacity: 1 },
        shadow: {
          enabled: Boolean(slot.shadow),
          color: '#000000',
          blur: 14,
          offsetX: 0,
          offsetY: 6,
          opacity: 0.28,
        },
        border: {
          enabled: Boolean(slot.borderWidth && slot.borderWidth > 0),
          color: slot.borderColor || '#ffffff',
          width: slot.borderWidth || 2,
          style: 'solid',
        },
        cornerRadius: slot.cornerRadius || 0,
        maskShape: slot.shape === 'ellipse' ? 'circle' : slot.shape || 'rect',
        locked: false,
        visible: true,
        zIndex: i + 1,
        flipX: false,
        flipY: false,
      };
      newElements.push(imgEl);
    });

    // Text placeholders
    template.textSlots.forEach((slot, i) => {
      const textEl: TextElement = {
        id: generateId(),
        type: 'text',
        name: `Text ${i + 1}`,
        transform: {
          x: pctToCanvas(slot.x, canvasW),
          y: pctToCanvas(slot.y, canvasH),
          width: pctToCanvas(slot.width, canvasW),
          height: pctToCanvas(slot.height, canvasH),
          rotation: 0,
          scaleX: 1,
          scaleY: 1,
        },
        text: slot.placeholder,
        fontFamily: slot.fontFamily,
        fontSize: slot.fontSize,
        fontStyle: (slot.fontStyle as TextElement['fontStyle']) || 'normal',
        textDecoration: '',
        align: slot.align || 'center',
        fill: slot.fill || '#ffffff',
        stroke: '',
        strokeWidth: 0,
        letterSpacing: slot.letterSpacing || 0,
        lineHeight: 1.3,
        shadow: { enabled: false, color: '#000', blur: 6, offsetX: 2, offsetY: 2, opacity: 0.5 },
        opacity: 1,
        locked: false,
        visible: true,
        zIndex: template.photoSlots.length + i + 1,
        padding: 4,
        wrap: 'word',
      };
      newElements.push(textEl);
    });

    // Decorative elements
    template.decorations.forEach((dec, i) => {
      if (dec.type === 'shape' && dec.shapeType) {
        const shapeEl: ShapeElement = {
          id: generateId(),
          type: 'shape',
          shapeType: dec.shapeType,
          name: `Decoration ${i + 1}`,
          transform: {
            x: pctToCanvas(dec.x, canvasW),
            y: pctToCanvas(dec.y, canvasH),
            width: pctToCanvas(dec.width || 10, canvasW),
            height: pctToCanvas(dec.height || 10, canvasH),
            rotation: dec.rotation || 0,
            scaleX: 1,
            scaleY: 1,
          },
          fill: dec.fill || '#c9a84c',
          stroke: dec.stroke || '',
          strokeWidth: dec.strokeWidth || 0,
          opacity: dec.opacity ?? 1,
          shadow: { enabled: false, color: '#000', blur: 0, offsetX: 0, offsetY: 0, opacity: 0 },
          cornerRadius: dec.cornerRadius || 0,
          locked: false,
          visible: true,
          zIndex: template.photoSlots.length + template.textSlots.length + i + 1,
        };
        newElements.push(shapeEl);
      } else if (dec.type === 'ornament') {
        const asset = dec.assetId ? getAssetById(dec.assetId) : undefined;
        const svg = dec.svgMarkup || asset?.svg;
        if (svg) {
          const ornEl: ImageElement = {
            id: generateId(),
            type: 'image',
            name: asset?.name || `Ornament ${i + 1}`,
            transform: {
              x: pctToCanvas(dec.x, canvasW),
              y: pctToCanvas(dec.y, canvasH),
              width: pctToCanvas(dec.width || 16, canvasW),
              height: pctToCanvas(dec.height || 16, canvasH),
              rotation: dec.rotation || 0,
              scaleX: 1,
              scaleY: 1,
            },
            src: svgToDataUrl(svg),
            cropX: 0,
            cropY: 0,
            cropWidth: 1,
            cropHeight: 1,
            filters: { brightness: 0, contrast: 0, saturation: 0, hue: 0, blur: 0, opacity: dec.opacity ?? 0.92 },
            shadow: { enabled: false, color: '#000', blur: 0, offsetX: 0, offsetY: 0, opacity: 0 },
            border: { enabled: false, color: '#fff', width: 0, style: 'solid' },
            cornerRadius: 0,
            locked: false,
            visible: true,
            zIndex: template.photoSlots.length + template.textSlots.length + i + 10,
            flipX: false,
            flipY: false,
          };
          newElements.push(ornEl);
        }
      }
    });

    // Update current page
    editorStore.setCurrentPage({ ...currentPageData, elements: newElements });
    historyStore.pushHistory(
      { ...currentPageData, elements: newElements },
      `Apply template: ${template.name}`
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Search */}
      <div style={{ padding: '8px 10px', borderBottom: '1px solid var(--border-subtle)', flexShrink: 0 }}>
        <div style={{ position: 'relative' }}>
          <Search size={13} style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            className="input-field"
            placeholder="Search templates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: 28, fontSize: 12 }}
          />
        </div>
      </div>

      {/* Category tabs */}
      <div
        style={{
          display: 'flex',
          gap: 4,
          padding: '6px 8px',
          overflowX: 'auto',
          flexShrink: 0,
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            style={{
              flexShrink: 0,
              padding: '3px 8px',
              borderRadius: 20,
              border: `1px solid ${category === cat.id ? 'var(--accent-primary)' : 'var(--border-default)'}`,
              background: category === cat.id ? 'var(--accent-muted)' : 'transparent',
              color: category === cat.id ? 'var(--accent-primary)' : 'var(--text-muted)',
              fontSize: 10,
              cursor: 'pointer',
              fontWeight: 500,
              whiteSpace: 'nowrap',
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Style filter */}
      <div style={{ padding: '4px 8px', flexShrink: 0 }}>
        <select
          className="select-field"
          value={style}
          onChange={(e) => setStyle(e.target.value)}
          style={{ fontSize: 11 }}
        >
          {STYLES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {/* Template grid */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '8px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 6,
          alignContent: 'start',
        }}
      >
        {filtered.length === 0 ? (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--text-muted)', padding: 24, fontSize: 12 }}>
            No templates found
          </div>
        ) : (
          filtered.map((template) => (
            <TemplatePreviewCard key={template.id} template={template} onApply={applyTemplate} />
          ))
        )}
      </div>

      {/* Count */}
      <div
        style={{
          padding: '6px 10px',
          borderTop: '1px solid var(--border-subtle)',
          fontSize: 10,
          color: 'var(--text-muted)',
          flexShrink: 0,
        }}
      >
        {filtered.length} template{filtered.length !== 1 ? 's' : ''}
      </div>
    </div>
  );
}
