import React, { useRef, useEffect, useState } from 'react';
import { useEditorStore } from '../../../store/editorStore';
import { useProjectStore } from '../../../store/projectStore';
import type { CanvasElement, ImageElement, PhotoMaskShape, TextElement, ShapeElement } from '../../../types/album';
import { NumberInput, Slider, ColorPicker, Toggle } from '../../ui/Controls';
import { checkPrintResolution, inchesToPixels } from '../../../utils/helpers';
import {
  FlipHorizontal,
  FlipVertical,
  Layers,
  Square,
  Type,
  Image,
  Info,
  RefreshCw,
  AlertTriangle,
  Crop,
  Lock,
  Unlock,
  Copy,
  ChevronUp,
  ChevronDown,
  AlignHorizontalJustifyCenter,
  AlignVerticalJustifyCenter,
} from 'lucide-react';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(true);
  return (
    <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: 2 }}>
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '10px 12px',
          background: 'none',
          border: 'none',
          color: 'var(--text-secondary)',
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          cursor: 'pointer',
        }}
      >
        {title}
        <span style={{ fontSize: 14, lineHeight: 1 }}>{open ? '−' : '+'}</span>
      </button>
      {open && <div style={{ padding: '0 12px 12px' }}>{children}</div>}
    </div>
  );
}

function ImagePropertyPanel({ el }: { el: ImageElement }) {
  const editorStore = useEditorStore();
  const { currentProject } = useProjectStore();
  const replaceInputRef = useRef<HTMLInputElement>(null);
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    if (!el.src || el.src.startsWith('data:image/svg+xml')) {
      setNaturalSize(null);
      return;
    }
    const img = new window.Image();
    img.onload = () => setNaturalSize({ w: img.naturalWidth, h: img.naturalHeight });
    img.src = el.src;
  }, [el.src]);

  const update = (updates: Partial<ImageElement>) =>
    editorStore.updateElement(el.id, updates as Partial<CanvasElement>);

  const cropZoom = Math.max(1, 1 / Math.max(0.1, Math.min(el.cropWidth, el.cropHeight)));

  const handleCropZoom = (zoomPct: number) => {
    const scale = 100 / Math.max(100, zoomPct);
    const newX = Math.min(Math.max(0, el.cropX), 1 - scale);
    const newY = Math.min(Math.max(0, el.cropY), 1 - scale);
    update({ cropWidth: scale, cropHeight: scale, cropX: newX, cropY: newY });
  };

  const handleReplacePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      if (dataUrl) {
        update({
          src: dataUrl,
          name: file.name,
          cropX: 0,
          cropY: 0,
          cropWidth: 1,
          cropHeight: 1,
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Compute physical print DPI check for this frame
  const printCheck =
    naturalSize && currentProject
      ? checkPrintResolution(
          naturalSize.w * el.cropWidth,
          naturalSize.h * el.cropHeight,
          Math.max(0.1, el.transform.width / 96),
          Math.max(0.1, el.transform.height / 96),
          currentProject.dimensions.dpi
        )
      : null;

  return (
    <>
      {/* Replace Photo + Resolution Status */}
      <div style={{ padding: '10px 12px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button
          className="btn-secondary"
          onClick={() => replaceInputRef.current?.click()}
          style={{ width: '100%', fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
        >
          <RefreshCw size={12} /> Replace Photo
        </button>
        <input
          ref={replaceInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          style={{ display: 'none' }}
          onChange={handleReplacePhoto}
        />
        {printCheck?.warning && (
          <div
            style={{
              background: printCheck.ok ? 'rgba(255,152,0,0.12)' : 'rgba(244,67,54,0.15)',
              border: `1px solid ${printCheck.ok ? 'var(--warning)' : 'var(--danger)'}`,
              borderRadius: 6,
              padding: '6px 8px',
              fontSize: 10,
              color: printCheck.ok ? '#ffb74d' : '#ef9a9a',
              display: 'flex',
              gap: 6,
              alignItems: 'flex-start',
            }}
          >
            <AlertTriangle size={13} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{printCheck.warning}</span>
          </div>
        )}
      </div>

      <Section title="Position & Size">
        <div className="prop-row">
          <span className="prop-label">X</span>
          <NumberInput
            value={Math.round(el.transform.x)}
            onChange={(v) => update({ transform: { ...el.transform, x: v } })}
          />
          <span className="prop-label" style={{ marginLeft: 4 }}>Y</span>
          <NumberInput
            value={Math.round(el.transform.y)}
            onChange={(v) => update({ transform: { ...el.transform, y: v } })}
          />
        </div>
        <div className="prop-row">
          <span className="prop-label">W</span>
          <NumberInput
            value={Math.round(el.transform.width)}
            min={10}
            onChange={(v) => update({ transform: { ...el.transform, width: v } })}
          />
          <span className="prop-label" style={{ marginLeft: 4 }}>H</span>
          <NumberInput
            value={Math.round(el.transform.height)}
            min={10}
            onChange={(v) => update({ transform: { ...el.transform, height: v } })}
          />
        </div>
        <div className="prop-row">
          <span className="prop-label">Rotation</span>
          <NumberInput
            value={Math.round(el.transform.rotation)}
            min={-180}
            max={180}
            onChange={(v) => update({ transform: { ...el.transform, rotation: v } })}
          />
          <span style={{ color: 'var(--text-muted)', fontSize: 11, marginLeft: 4 }}>°</span>
        </div>
        <Slider
          value={el.transform.rotation}
          onChange={(v) => update({ transform: { ...el.transform, rotation: v } })}
          min={-180}
          max={180}
          showValue={false}
          style={{ marginTop: 4 }}
        />
      </Section>

      <Section title="Frame Shape & Appearance">
        <div style={{ marginBottom: 10 }}>
          <span className="prop-label" style={{ display: 'block', marginBottom: 6 }}>Mask Shape</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 4 }}>
            {(['rect', 'arch', 'circle', 'pill', 'polaroid'] as PhotoMaskShape[]).map((shape) => (
              <button
                key={shape}
                className={`btn-ghost ${(el.maskShape || 'rect') === shape ? 'active' : ''}`}
                style={{
                  padding: '5px 2px',
                  fontSize: 9,
                  justifyContent: 'center',
                  textTransform: 'capitalize',
                  border: '1px solid var(--border-default)',
                }}
                onClick={() => update({ maskShape: shape })}
              >
                {shape}
              </button>
            ))}
          </div>
        </div>
        <div className="prop-row" style={{ marginBottom: 8 }}>
          <span className="prop-label">Opacity</span>
          <Slider
            value={Math.round(el.filters.opacity * 100)}
            onChange={(v) => update({ filters: { ...el.filters, opacity: v / 100 } })}
            min={0}
            max={100}
            unit="%"
            showValue
          />
        </div>
        <div className="prop-row">
          <span className="prop-label">Radius</span>
          <Slider
            value={el.cornerRadius}
            onChange={(v) => update({ cornerRadius: v })}
            min={0}
            max={100}
            showValue
          />
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
          <button
            className="btn-secondary"
            style={{ flex: 1, fontSize: 11, padding: '5px' }}
            onClick={() => editorStore.flipHorizontal(el.id)}
          >
            <FlipHorizontal size={12} style={{ marginRight: 4 }} /> Flip H
          </button>
          <button
            className="btn-secondary"
            style={{ flex: 1, fontSize: 11, padding: '5px' }}
            onClick={() => editorStore.flipVertical(el.id)}
          >
            <FlipVertical size={12} style={{ marginRight: 4 }} /> Flip V
          </button>
        </div>
      </Section>

      <Section title="Image Adjustments">
        <Slider
          label="Brightness"
          value={Math.round(el.filters.brightness * 100)}
          onChange={(v) => update({ filters: { ...el.filters, brightness: v / 100 } })}
          min={-100}
          max={100}
          unit=""
          showValue
          style={{ marginBottom: 10 }}
        />
        <Slider
          label="Contrast"
          value={Math.round(el.filters.contrast * 100)}
          onChange={(v) => update({ filters: { ...el.filters, contrast: v / 100 } })}
          min={-100}
          max={100}
          unit=""
          showValue
          style={{ marginBottom: 10 }}
        />
        <Slider
          label="Saturation"
          value={Math.round(el.filters.saturation * 100)}
          onChange={(v) => update({ filters: { ...el.filters, saturation: v / 100 } })}
          min={-100}
          max={100}
          unit=""
          showValue
          style={{ marginBottom: 10 }}
        />
        <Slider
          label="Blur"
          value={el.filters.blur}
          onChange={(v) => update({ filters: { ...el.filters, blur: v } })}
          min={0}
          max={20}
          step={0.5}
          showValue
        />
      </Section>

      <Section title="Crop & Pan in Frame">
        <Slider
          label="Frame Zoom"
          value={Math.round(cropZoom * 100)}
          onChange={handleCropZoom}
          min={100}
          max={300}
          unit="%"
          showValue
          style={{ marginBottom: 8 }}
        />
        <Slider
          label="Pan X"
          value={Math.round(el.cropX * 100)}
          onChange={(v) => update({ cropX: Math.min(v / 100, Math.max(0, 1 - el.cropWidth)) })}
          min={0}
          max={Math.max(0, Math.round((1 - el.cropWidth) * 100))}
          unit="%"
          showValue
          style={{ marginBottom: 8 }}
        />
        <Slider
          label="Pan Y"
          value={Math.round(el.cropY * 100)}
          onChange={(v) => update({ cropY: Math.min(v / 100, Math.max(0, 1 - el.cropHeight)) })}
          min={0}
          max={Math.max(0, Math.round((1 - el.cropHeight) * 100))}
          unit="%"
          showValue
          style={{ marginBottom: 8 }}
        />
        <button
          className="btn-secondary"
          style={{ width: '100%', fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}
          onClick={() => update({ cropX: 0, cropY: 0, cropWidth: 1, cropHeight: 1 })}
        >
          <Crop size={12} /> Reset Crop
        </button>
      </Section>

      <Section title="Border">
        <div style={{ marginBottom: 8 }}>
          <Toggle
            checked={el.border.enabled}
            onChange={(v) => update({ border: { ...el.border, enabled: v } })}
            label="Enable Border"
          />
        </div>
        {el.border.enabled && (
          <>
            <div className="prop-row">
              <ColorPicker
                label="Color"
                value={el.border.color}
                onChange={(c) => update({ border: { ...el.border, color: c } })}
              />
            </div>
            <div className="prop-row">
              <span className="prop-label">Width</span>
              <NumberInput
                value={el.border.width}
                min={1}
                max={50}
                onChange={(v) => update({ border: { ...el.border, width: v } })}
              />
            </div>
          </>
        )}
      </Section>

      <Section title="Shadow">
        <div style={{ marginBottom: 8 }}>
          <Toggle
            checked={el.shadow.enabled}
            onChange={(v) => update({ shadow: { ...el.shadow, enabled: v } })}
            label="Enable Shadow"
          />
        </div>
        {el.shadow.enabled && (
          <>
            <ColorPicker
              label="Color"
              value={el.shadow.color}
              onChange={(c) => update({ shadow: { ...el.shadow, color: c } })}
            />
            <Slider
              label="Blur"
              value={el.shadow.blur}
              onChange={(v) => update({ shadow: { ...el.shadow, blur: v } })}
              min={0}
              max={40}
              showValue
              style={{ marginTop: 8 }}
            />
            <div className="prop-row" style={{ marginTop: 8 }}>
              <span className="prop-label">Offset</span>
              <NumberInput
                value={el.shadow.offsetX}
                min={-50}
                max={50}
                onChange={(v) => update({ shadow: { ...el.shadow, offsetX: v } })}
              />
              <NumberInput
                value={el.shadow.offsetY}
                min={-50}
                max={50}
                onChange={(v) => update({ shadow: { ...el.shadow, offsetY: v } })}
              />
            </div>
            <Slider
              label="Opacity"
              value={Math.round(el.shadow.opacity * 100)}
              onChange={(v) => update({ shadow: { ...el.shadow, opacity: v / 100 } })}
              min={0}
              max={100}
              unit="%"
              showValue
              style={{ marginTop: 8 }}
            />
          </>
        )}
      </Section>
    </>
  );
}

function TextPropertyPanel({ el }: { el: TextElement }) {
  const editorStore = useEditorStore();
  const update = (updates: Partial<TextElement>) =>
    editorStore.updateElement(el.id, updates as Partial<CanvasElement>);

  const fonts = [
    'Cormorant Garamond',
    'Italiana',
    'Playfair Display',
    'Cinzel',
    'Lora',
    'Great Vibes',
    'Montserrat',
    'Plus Jakarta Sans',
    'Georgia',
    'Times New Roman',
    'Arial',
    'Verdana',
  ];

  return (
    <>
      <Section title="Text Content">
        <textarea
          className="input-field"
          value={el.text}
          rows={3}
          onChange={(e) => update({ text: e.target.value })}
          style={{ resize: 'vertical', minHeight: 60 }}
        />
      </Section>

      <Section title="Font">
        <div className="prop-row" style={{ marginBottom: 8 }}>
          <select
            className="select-field"
            value={el.fontFamily}
            onChange={(e) => update({ fontFamily: e.target.value })}
          >
            {fonts.map((f) => (
              <option key={f} value={f} style={{ fontFamily: f }}>
                {f}
              </option>
            ))}
          </select>
        </div>
        <div className="prop-row">
          <span className="prop-label">Size</span>
          <NumberInput
            value={el.fontSize}
            min={6}
            max={500}
            onChange={(v) => update({ fontSize: v })}
          />
          <span style={{ color: 'var(--text-muted)', fontSize: 11, marginLeft: 4 }}>px</span>
        </div>
        <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
          {(['normal', 'bold', 'italic', 'bold italic'] as const).map((style) => (
            <button
              key={style}
              className={`btn-ghost ${el.fontStyle === style ? 'active' : ''}`}
              style={{ flex: 1, fontSize: 12, padding: '4px 2px', justifyContent: 'center' }}
              onClick={() => update({ fontStyle: style })}
            >
              {style === 'normal' ? 'N' : style === 'bold' ? 'B' : style === 'italic' ? 'I' : 'BI'}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 4, marginTop: 6 }}>
          {(['left', 'center', 'right', 'justify'] as const).map((align) => (
            <button
              key={align}
              className={`btn-ghost ${el.align === align ? 'active' : ''}`}
              style={{ flex: 1, fontSize: 11, padding: '4px 2px', justifyContent: 'center' }}
              onClick={() => update({ align })}
            >
              {align === 'left' ? '≡L' : align === 'center' ? '≡C' : align === 'right' ? '≡R' : '≡J'}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Color & Opacity">
        <div className="prop-row" style={{ marginBottom: 8 }}>
          <ColorPicker
            label="Color"
            value={el.fill}
            onChange={(c) => update({ fill: c })}
          />
        </div>
        <Slider
          label="Opacity"
          value={Math.round(el.opacity * 100)}
          onChange={(v) => update({ opacity: v / 100 })}
          min={0}
          max={100}
          unit="%"
          showValue
          style={{ marginBottom: 10 }}
        />
        <Slider
          label="Letter Spacing"
          value={el.letterSpacing}
          onChange={(v) => update({ letterSpacing: v })}
          min={-10}
          max={50}
          showValue
          style={{ marginBottom: 10 }}
        />
        <Slider
          label="Line Height"
          value={el.lineHeight}
          onChange={(v) => update({ lineHeight: v })}
          min={0.8}
          max={3}
          step={0.1}
          showValue
        />
      </Section>

      <Section title="Shadow">
        <Toggle
          checked={el.shadow.enabled}
          onChange={(v) => update({ shadow: { ...el.shadow, enabled: v } })}
          label="Enable Shadow"
        />
        {el.shadow.enabled && (
          <div style={{ marginTop: 8 }}>
            <ColorPicker
              label="Color"
              value={el.shadow.color}
              onChange={(c) => update({ shadow: { ...el.shadow, color: c } })}
            />
            <Slider
              label="Blur"
              value={el.shadow.blur}
              onChange={(v) => update({ shadow: { ...el.shadow, blur: v } })}
              min={0}
              max={30}
              showValue
              style={{ marginTop: 8 }}
            />
          </div>
        )}
      </Section>

      <Section title="Position">
        <div className="prop-row">
          <span className="prop-label">X</span>
          <NumberInput
            value={Math.round(el.transform.x)}
            onChange={(v) => update({ transform: { ...el.transform, x: v } })}
          />
          <span className="prop-label" style={{ marginLeft: 4 }}>Y</span>
          <NumberInput
            value={Math.round(el.transform.y)}
            onChange={(v) => update({ transform: { ...el.transform, y: v } })}
          />
        </div>
        <div className="prop-row">
          <span className="prop-label">Rotation</span>
          <NumberInput
            value={Math.round(el.transform.rotation)}
            min={-180}
            max={180}
            onChange={(v) => update({ transform: { ...el.transform, rotation: v } })}
          />
        </div>
      </Section>
    </>
  );
}

function ShapePropertyPanel({ el }: { el: ShapeElement }) {
  const editorStore = useEditorStore();
  const update = (updates: Partial<ShapeElement>) =>
    editorStore.updateElement(el.id, updates as Partial<CanvasElement>);

  return (
    <>
      <Section title="Position & Size">
        <div className="prop-row">
          <span className="prop-label">X</span>
          <NumberInput value={Math.round(el.transform.x)} onChange={(v) => update({ transform: { ...el.transform, x: v } })} />
          <span className="prop-label" style={{ marginLeft: 4 }}>Y</span>
          <NumberInput value={Math.round(el.transform.y)} onChange={(v) => update({ transform: { ...el.transform, y: v } })} />
        </div>
        <div className="prop-row">
          <span className="prop-label">W</span>
          <NumberInput value={Math.round(el.transform.width)} min={1} onChange={(v) => update({ transform: { ...el.transform, width: v } })} />
          <span className="prop-label" style={{ marginLeft: 4 }}>H</span>
          <NumberInput value={Math.round(el.transform.height)} min={1} onChange={(v) => update({ transform: { ...el.transform, height: v } })} />
        </div>
      </Section>
      <Section title="Shape Appearance">
        <div className="prop-row" style={{ marginBottom: 8 }}>
          <ColorPicker label="Fill" value={el.fill} onChange={(c) => update({ fill: c })} />
        </div>
        <div className="prop-row" style={{ marginBottom: 8 }}>
          <ColorPicker label="Stroke" value={el.stroke || '#ffffff'} onChange={(c) => update({ stroke: c })} />
        </div>
        <div className="prop-row">
          <span className="prop-label">Stroke W</span>
          <NumberInput value={el.strokeWidth} min={0} max={30} onChange={(v) => update({ strokeWidth: v })} />
        </div>
        <Slider
          label="Opacity"
          value={Math.round(el.opacity * 100)}
          onChange={(v) => update({ opacity: v / 100 })}
          min={0}
          max={100}
          unit="%"
          showValue
          style={{ marginTop: 8 }}
        />
        {el.shapeType === 'rect' && (
          <Slider
            label="Corner Radius"
            value={el.cornerRadius}
            onChange={(v) => update({ cornerRadius: v })}
            min={0}
            max={100}
            showValue
            style={{ marginTop: 8 }}
          />
        )}
      </Section>
    </>
  );
}

export default function RightSidebar() {
  const editorStore = useEditorStore();
  const { currentProject } = useProjectStore();
  const { getSelectedElements, currentPageData } = editorStore;
  const selected = getSelectedElements();

  if (!currentPageData) {
    return (
      <div style={{ padding: 20, color: 'var(--text-muted)', fontSize: 13, textAlign: 'center' }}>
        <Info size={32} style={{ opacity: 0.3, marginBottom: 8 }} />
        <div>No page open</div>
      </div>
    );
  }

  if (selected.length === 0) {
    return (
      <div style={{ padding: 20, color: 'var(--text-muted)', fontSize: 13, textAlign: 'center' }}>
        <Layers size={32} style={{ opacity: 0.3, marginBottom: 8 }} />
        <div>Select an element to see its properties</div>
        <div style={{ marginTop: 8, fontSize: 11 }}>Click on the canvas to select</div>
      </div>
    );
  }

  if (selected.length > 1) {
    return (
      <div style={{ padding: 20, color: 'var(--text-secondary)', fontSize: 13, textAlign: 'center' }}>
        <div style={{ marginBottom: 8, color: 'var(--accent-primary)', fontSize: 24, fontWeight: 600 }}>
          {selected.length}
        </div>
        <div>elements selected</div>
        <div style={{ marginTop: 16, fontSize: 11, color: 'var(--text-muted)' }}>
          Multi-select: press Delete to remove all
        </div>
      </div>
    );
  }

  const el = selected[0];
  const canvasW = currentProject ? inchesToPixels(currentProject.dimensions.widthInches, 96) : 1200;
  const canvasH = currentProject ? inchesToPixels(currentProject.dimensions.heightInches, 96) : 800;

  return (
    <div style={{ overflowY: 'auto', height: '100%' }}>
      <div
        style={{
          padding: '10px 12px',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        {el.type === 'image' && <Image size={14} color="var(--accent-primary)" />}
        {el.type === 'text' && <Type size={14} color="var(--accent-primary)" />}
        {el.type === 'shape' && <Square size={14} color="var(--accent-primary)" />}
        <span style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{el.name}</span>
        <span
          style={{
            marginLeft: 'auto',
            fontSize: 10,
            color: 'var(--text-muted)',
            background: 'var(--bg-secondary)',
            padding: '2px 6px',
            borderRadius: 4,
          }}
        >
          {el.type}
        </span>
      </div>

      {/* Quick Actions: Align & Layer Order */}
      {el.type !== 'background' && (
        <div
          style={{
            padding: '6px 12px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            gap: 4,
            justifyContent: 'space-between',
          }}
        >
          <button
            className="btn-ghost"
            style={{ padding: 5 }}
            title="Center Horizontally"
            onClick={() =>
              editorStore.updateElement(el.id, {
                transform: { ...el.transform, x: (canvasW - el.transform.width) / 2 },
              } as Partial<CanvasElement>)
            }
          >
            <AlignHorizontalJustifyCenter size={13} />
          </button>
          <button
            className="btn-ghost"
            style={{ padding: 5 }}
            title="Center Vertically"
            onClick={() =>
              editorStore.updateElement(el.id, {
                transform: { ...el.transform, y: (canvasH - el.transform.height) / 2 },
              } as Partial<CanvasElement>)
            }
          >
            <AlignVerticalJustifyCenter size={13} />
          </button>
          <button
            className="btn-ghost"
            style={{ padding: 5 }}
            title="Bring Forward"
            onClick={() => editorStore.bringForward(el.id)}
          >
            <ChevronUp size={13} />
          </button>
          <button
            className="btn-ghost"
            style={{ padding: 5 }}
            title="Send Backward"
            onClick={() => editorStore.sendBackward(el.id)}
          >
            <ChevronDown size={13} />
          </button>
          <button
            className="btn-ghost"
            style={{ padding: 5 }}
            title={el.locked ? 'Unlock' : 'Lock'}
            onClick={() => (el.locked ? editorStore.unlockElement(el.id) : editorStore.lockElement(el.id))}
          >
            {el.locked ? <Lock size={13} color="var(--accent-primary)" /> : <Unlock size={13} />}
          </button>
          <button
            className="btn-ghost"
            style={{ padding: 5 }}
            title="Duplicate (Ctrl+D)"
            onClick={() => editorStore.duplicateElement(el.id)}
          >
            <Copy size={13} />
          </button>
        </div>
      )}

      {el.type === 'image' && <ImagePropertyPanel el={el as ImageElement} />}
      {el.type === 'text' && <TextPropertyPanel el={el as TextElement} />}
      {el.type === 'shape' && <ShapePropertyPanel el={el as ShapeElement} />}
    </div>
  );
}
