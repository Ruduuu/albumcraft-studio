import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
  Stage,
  Layer,
  Image as KonvaImage,
  Text,
  Rect,
  Ellipse,
  Star,
  Transformer,
  Line,
  Group,
  Shape,
} from 'react-konva';
import Konva from 'konva';
import { useEditorStore } from '../../../store/editorStore';
import { useProjectStore } from '../../../store/projectStore';
import { useHistoryStore } from '../../../store/historyStore';
import type {
  CanvasElement,
  ImageElement,
  TextElement,
  ShapeElement,
  BackgroundElement,
} from '../../../types/album';
import { inchesToPixels, mmToPixels } from '../../../utils/helpers';
import { traceMaskPath } from '../../../utils/maskPaths';

const CANVAS_PADDING = 60;

interface AlbumCanvasProps {
  stageRef: React.RefObject<Konva.Stage | null>;
}

function useImage(src: string): [HTMLImageElement | null] {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  useEffect(() => {
    if (!src) return;
    const image = new window.Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => setImg(image);
    image.src = src;
  }, [src]);
  return [img];
}

// Individual image element renderer (supports arch, circle, pill, polaroid, and rect masks)
function ImageNode({
  el,
  isSelected,
  onSelect,
  onChange,
  stageScale,
  onDragSnap,
  onClearSnap,
}: {
  el: ImageElement;
  isSelected: boolean;
  onSelect: (id: string, multi: boolean) => void;
  onChange: (id: string, updates: Partial<ImageElement>) => void;
  stageScale: number;
  onDragSnap: (x: number, y: number, w: number, h: number) => { x: number; y: number };
  onClearSnap: () => void;
}) {
  const [img] = useImage(el.src);
  const groupRef = useRef<Konva.Group>(null);
  const nodeRef = useRef<Konva.Image>(null);
  const trRef = useRef<Konva.Transformer>(null);

  useEffect(() => {
    if (isSelected && trRef.current && groupRef.current) {
      trRef.current.nodes([groupRef.current]);
      trRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected]);

  const hasFilters =
    el.filters.brightness !== 0 ||
    el.filters.contrast !== 0 ||
    el.filters.saturation !== 0 ||
    el.filters.hue !== 0;

  useEffect(() => {
    const node = nodeRef.current;
    if (!node || !img) return;
    if (hasFilters) {
      node.cache();
    } else {
      node.clearCache();
    }
    node.getLayer()?.batchDraw();
  }, [img, hasFilters, el.filters.brightness, el.filters.contrast, el.filters.saturation, el.filters.hue, el.transform.width, el.transform.height]);

  if (!img) return null;

  const w = el.transform.width;
  const h = el.transform.height;
  const isPolaroid = el.maskShape === 'polaroid';
  const isShapedMask = el.maskShape === 'arch' || el.maskShape === 'circle' || el.maskShape === 'pill';
  const padSide = isPolaroid ? Math.max(8, w * 0.045) : 0;
  const padBottom = isPolaroid ? Math.max(24, h * 0.14) : 0;

  const crop =
    el.cropX > 0 || el.cropY > 0 || el.cropWidth < 1 || el.cropHeight < 1
      ? {
          x: el.cropX * img.naturalWidth,
          y: el.cropY * img.naturalHeight,
          width: Math.max(1, el.cropWidth * img.naturalWidth),
          height: Math.max(1, el.cropHeight * img.naturalHeight),
        }
      : undefined;

  return (
    <>
      <Group
        ref={groupRef}
        id={el.id}
        x={el.transform.x}
        y={el.transform.y}
        width={w}
        height={h}
        rotation={el.transform.rotation}
        opacity={el.filters.opacity}
        draggable={!el.locked}
        visible={el.visible}
        onClick={(e) => {
          e.cancelBubble = true;
          onSelect(el.id, e.evt.shiftKey || e.evt.ctrlKey || e.evt.metaKey);
        }}
        onTap={(e) => {
          e.cancelBubble = true;
          onSelect(el.id, false);
        }}
        onDragMove={(e) => {
          const snapped = onDragSnap(e.target.x(), e.target.y(), w, h);
          e.target.x(snapped.x);
          e.target.y(snapped.y);
        }}
        onDragEnd={(e) => {
          onClearSnap();
          onChange(el.id, {
            transform: {
              ...el.transform,
              x: e.target.x(),
              y: e.target.y(),
            },
          });
        }}
        onTransformEnd={() => {
          const node = groupRef.current;
          if (!node) return;
          onChange(el.id, {
            transform: {
              ...el.transform,
              x: node.x(),
              y: node.y(),
              width: Math.max(12, Math.abs(w * node.scaleX())),
              height: Math.max(12, Math.abs(h * node.scaleY())),
              rotation: node.rotation(),
              scaleX: 1,
              scaleY: 1,
            },
          });
          node.scaleX(1);
          node.scaleY(1);
        }}
      >
        {/* Drop shadow backing for shaped/polaroid frames */}
        {isPolaroid && (
          <Rect
            x={0}
            y={0}
            width={w}
            height={h}
            fill="#faf8f5"
            cornerRadius={2}
            shadowEnabled
            shadowColor="#000000"
            shadowBlur={18}
            shadowOffsetX={2}
            shadowOffsetY={6}
            shadowOpacity={0.28}
          />
        )}

        {/* Inner clipped image */}
        <Group
          x={padSide}
          y={padSide}
          clipFunc={
            isShapedMask
              ? (ctx) => traceMaskPath(ctx as unknown as Parameters<typeof traceMaskPath>[0], el.maskShape, w, h, el.cornerRadius)
              : undefined
          }
        >
          <KonvaImage
            ref={nodeRef}
            x={0}
            y={0}
            width={Math.max(4, w - padSide * 2)}
            height={Math.max(4, h - padSide - padBottom)}
            scaleX={el.flipX ? -1 : 1}
            scaleY={el.flipY ? -1 : 1}
            offsetX={el.flipX ? Math.max(4, w - padSide * 2) : 0}
            offsetY={el.flipY ? Math.max(4, h - padSide - padBottom) : 0}
            image={img}
            crop={crop}
            cornerRadius={!isShapedMask && !isPolaroid ? el.cornerRadius : 0}
            shadowEnabled={!isShapedMask && !isPolaroid && el.shadow.enabled}
            shadowColor={el.shadow.color}
            shadowBlur={el.shadow.blur}
            shadowOffsetX={el.shadow.offsetX}
            shadowOffsetY={el.shadow.offsetY}
            shadowOpacity={el.shadow.opacity}
            stroke={!isShapedMask && el.border.enabled ? el.border.color : undefined}
            strokeWidth={!isShapedMask && el.border.enabled ? el.border.width : 0}
            filters={hasFilters ? [Konva.Filters.Brighten, Konva.Filters.Contrast, Konva.Filters.HSV] : []}
            brightness={el.filters.brightness}
            contrast={el.filters.contrast * 100}
            saturation={el.filters.saturation}
            hue={el.filters.hue}
          />
        </Group>

        {/* Shaped mask hairline border */}
        {isShapedMask && el.border.enabled && (
          <Shape
            listening={false}
            sceneFunc={(ctx, shape) => {
              traceMaskPath(ctx as unknown as Parameters<typeof traceMaskPath>[0], el.maskShape, w, h, el.cornerRadius);
              ctx.fillStrokeShape(shape);
            }}
            stroke={el.border.color}
            strokeWidth={el.border.width}
          />
        )}
      </Group>
      {isSelected && (
        <Transformer
          ref={trRef}
          rotateEnabled
          keepRatio={false}
          borderStroke="#c5a467"
          borderStrokeWidth={1.5 / stageScale}
          anchorSize={8 / stageScale}
          anchorCornerRadius={2}
          anchorStroke="#c5a467"
          anchorFill="#fff"
          rotateAnchorOffset={20 / stageScale}
          padding={2 / stageScale}
        />
      )}
    </>
  );
}

// Text element renderer
function TextNode({
  el,
  isSelected,
  onSelect,
  onChange,
  stageScale,
}: {
  el: TextElement;
  isSelected: boolean;
  onSelect: (id: string, multi: boolean) => void;
  onChange: (id: string, updates: Partial<TextElement>) => void;
  stageScale: number;
}) {
  const nodeRef = useRef<Konva.Text>(null);
  const trRef = useRef<Konva.Transformer>(null);

  useEffect(() => {
    if (isSelected && trRef.current && nodeRef.current) {
      trRef.current.nodes([nodeRef.current]);
      trRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected]);

  return (
    <>
      <Text
        ref={nodeRef}
        id={el.id}
        x={el.transform.x}
        y={el.transform.y}
        width={el.transform.width}
        height={el.transform.height}
        rotation={el.transform.rotation}
        text={el.text}
        fontFamily={el.fontFamily}
        fontSize={el.fontSize}
        fontStyle={el.fontStyle}
        textDecoration={el.textDecoration}
        align={el.align}
        fill={el.fill}
        stroke={el.stroke || undefined}
        strokeWidth={el.strokeWidth}
        letterSpacing={el.letterSpacing}
        lineHeight={el.lineHeight}
        opacity={el.opacity}
        shadowEnabled={el.shadow.enabled}
        shadowColor={el.shadow.color}
        shadowBlur={el.shadow.blur}
        shadowOffsetX={el.shadow.offsetX}
        shadowOffsetY={el.shadow.offsetY}
        shadowOpacity={el.shadow.opacity}
        draggable={!el.locked}
        visible={el.visible}
        wrap={el.wrap}
        padding={el.padding}
        onClick={(e) => {
          e.cancelBubble = true;
          onSelect(el.id, e.evt.shiftKey || e.evt.ctrlKey || e.evt.metaKey);
        }}
        onDblClick={() => {
          // Switch to text editing mode
          const node = nodeRef.current;
          if (!node) return;
          node.hide();
          const stage = node.getStage();
          if (!stage) return;

          const stageBox = stage.container().getBoundingClientRect();
          const absPos = node.absolutePosition();

          const textarea = document.createElement('textarea');
          document.body.appendChild(textarea);

          textarea.value = el.text;
          textarea.style.position = 'absolute';
          textarea.style.top = `${stageBox.top + absPos.y - 4}px`;
          textarea.style.left = `${stageBox.left + absPos.x}px`;
          textarea.style.width = `${el.transform.width * stageScale}px`;
          textarea.style.fontSize = `${el.fontSize * stageScale}px`;
          textarea.style.border = '2px solid #c9a84c';
          textarea.style.padding = '4px';
          textarea.style.margin = '0';
          textarea.style.overflow = 'hidden';
          textarea.style.background = 'rgba(0,0,0,0.6)';
          textarea.style.color = el.fill;
          textarea.style.resize = 'none';
          textarea.style.outline = 'none';
          textarea.style.fontFamily = el.fontFamily;
          textarea.style.textAlign = el.align;
          textarea.style.borderRadius = '3px';
          textarea.style.zIndex = '9999';
          textarea.focus();
          textarea.select();

          const removeTextarea = () => {
            onChange(el.id, { text: textarea.value });
            node.show();
            document.body.removeChild(textarea);
          };

          textarea.addEventListener('blur', removeTextarea);
          textarea.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') removeTextarea();
          });
        }}
        onDragEnd={(e) => {
          onChange(el.id, {
            transform: { ...el.transform, x: e.target.x(), y: e.target.y() },
          });
        }}
        onTransformEnd={() => {
          const node = nodeRef.current;
          if (!node) return;
          onChange(el.id, {
            transform: {
              ...el.transform,
              x: node.x(),
              y: node.y(),
              width: node.width() * node.scaleX(),
              height: node.height() * node.scaleY(),
              rotation: node.rotation(),
              scaleX: 1,
              scaleY: 1,
            },
            fontSize: el.fontSize * node.scaleX(),
          });
          node.scaleX(1);
          node.scaleY(1);
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          enabledAnchors={['middle-left', 'middle-right', 'bottom-center', 'bottom-right']}
          borderStroke="#c9a84c"
          borderStrokeWidth={1.5 / stageScale}
          anchorSize={8 / stageScale}
          anchorStroke="#c9a84c"
          anchorFill="#fff"
        />
      )}
    </>
  );
}

// Shape element renderer
function ShapeNode({
  el,
  isSelected,
  onSelect,
  onChange,
  stageScale,
}: {
  el: ShapeElement;
  isSelected: boolean;
  onSelect: (id: string, multi: boolean) => void;
  onChange: (id: string, updates: Partial<ShapeElement>) => void;
  stageScale: number;
}) {
  const nodeRef = useRef<Konva.Rect | Konva.Ellipse | Konva.Star | null>(null);
  const trRef = useRef<Konva.Transformer>(null);

  useEffect(() => {
    if (isSelected && trRef.current && nodeRef.current) {
      trRef.current.nodes([nodeRef.current as Konva.Node]);
      trRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected]);

  const commonProps = {
    id: el.id,
    x: el.transform.x,
    y: el.transform.y,
    rotation: el.transform.rotation,
    fill: el.fill,
    stroke: el.stroke || undefined,
    strokeWidth: el.strokeWidth,
    opacity: el.opacity,
    shadowEnabled: el.shadow.enabled,
    shadowColor: el.shadow.color,
    shadowBlur: el.shadow.blur,
    shadowOffsetX: el.shadow.offsetX,
    shadowOffsetY: el.shadow.offsetY,
    shadowOpacity: el.shadow.opacity,
    draggable: !el.locked,
    visible: el.visible,
    onClick: (e: Konva.KonvaEventObject<MouseEvent>) => {
      e.cancelBubble = true;
      onSelect(el.id, e.evt.shiftKey || e.evt.ctrlKey || e.evt.metaKey);
    },
    onDragEnd: (e: Konva.KonvaEventObject<DragEvent>) => {
      onChange(el.id, {
        transform: { ...el.transform, x: e.target.x(), y: e.target.y() },
      });
    },
    onTransformEnd: () => {
      const node = nodeRef.current;
      if (!node) return;
      onChange(el.id, {
        transform: {
          ...el.transform,
          x: node.x(),
          y: node.y(),
          width: node.width() * node.scaleX(),
          height: node.height() * node.scaleY(),
          rotation: node.rotation(),
          scaleX: 1,
          scaleY: 1,
        },
      });
      node.scaleX(1);
      node.scaleY(1);
    },
  };

  const transformerNode = isSelected && (
    <Transformer
      ref={trRef}
      borderStroke="#c9a84c"
      borderStrokeWidth={1.5 / stageScale}
      anchorSize={8 / stageScale}
      anchorStroke="#c9a84c"
      anchorFill="#fff"
    />
  );

  if (el.shapeType === 'ellipse') {
    return (
      <>
        <Ellipse
          ref={nodeRef as React.RefObject<Konva.Ellipse>}
          {...commonProps}
          radiusX={el.transform.width / 2}
          radiusY={el.transform.height / 2}
          offsetX={-el.transform.width / 2}
          offsetY={-el.transform.height / 2}
        />
        {transformerNode}
      </>
    );
  }

  if (el.shapeType === 'star') {
    return (
      <>
        <Star
          ref={nodeRef as React.RefObject<Konva.Star>}
          {...commonProps}
          numPoints={el.numPoints || 5}
          innerRadius={el.innerRadius || 40}
          outerRadius={el.outerRadius || 70}
          offsetX={-(el.outerRadius || 70)}
          offsetY={-(el.outerRadius || 70)}
        />
        {transformerNode}
      </>
    );
  }

  // Default: rect
  return (
    <>
      <Rect
        ref={nodeRef as React.RefObject<Konva.Rect>}
        {...commonProps}
        width={el.transform.width}
        height={el.transform.height}
        cornerRadius={el.cornerRadius}
      />
      {transformerNode}
    </>
  );
}

// Background element renderer
function BackgroundNode({ el, canvasWidth, canvasHeight }: {
  el: BackgroundElement;
  canvasWidth: number;
  canvasHeight: number;
}) {
  if (el.gradient) {
    // Gradient backgrounds
    return (
      <Rect
        x={0}
        y={0}
        width={canvasWidth}
        height={canvasHeight}
        fillLinearGradientStartPoint={{ x: 0, y: 0 }}
        fillLinearGradientEndPoint={{ x: canvasWidth, y: canvasHeight }}
        fillLinearGradientColorStops={el.gradient.stops.flatMap((s: { offset: number; color: string }) => [s.offset, s.color])}
        opacity={el.opacity}
        listening={false}
      />
    );
  }
  return (
    <Rect
      x={0}
      y={0}
      width={canvasWidth}
      height={canvasHeight}
      fill={el.fill}
      opacity={el.opacity}
      listening={false}
    />
  );
}

export default function AlbumCanvas({ stageRef }: AlbumCanvasProps) {
  const editorStore = useEditorStore();
  const { currentProject } = useProjectStore();
  const historyStore = useHistoryStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({ width: 800, height: 600 });
  const [snapLines, setSnapLines] = useState<{ x: number | null; y: number | null }>({ x: null, y: null });

  const { editorState, currentPageData } = editorStore;
  const { zoom, selectedIds, stageOffset } = editorState;

  // Calculate canvas dimensions
  const dimensions = currentProject?.dimensions;
  const canvasWidth = dimensions
    ? inchesToPixels(dimensions.widthInches, 96) // 96px/inch for screen
    : 1200;
  const canvasHeight = dimensions
    ? inchesToPixels(dimensions.heightInches, 96)
    : 800;

  const isSpread = Boolean(
    currentProject?.isSpreadMode || (dimensions && dimensions.widthInches >= dimensions.heightInches * 1.8)
  );

  const onDragSnap = useCallback(
    (x: number, y: number, w: number, h: number) => {
      const THRESHOLD = 7;
      let nextX = x;
      let nextY = y;
      let guideX: number | null = null;
      let guideY: number | null = null;

      const cx = x + w / 2;
      const cy = y + h / 2;
      const centerTargetsX = [canvasWidth / 2, isSpread ? canvasWidth * 0.25 : null, isSpread ? canvasWidth * 0.75 : null].filter(
        (v): v is number => v !== null
      );

      for (const tx of centerTargetsX) {
        if (Math.abs(cx - tx) < THRESHOLD) {
          nextX = tx - w / 2;
          guideX = tx;
          break;
        }
      }
      if (Math.abs(cy - canvasHeight / 2) < THRESHOLD) {
        nextY = canvasHeight / 2 - h / 2;
        guideY = canvasHeight / 2;
      }

      setSnapLines({ x: guideX, y: guideY });
      return { x: nextX, y: nextY };
    },
    [canvasWidth, canvasHeight, isSpread]
  );

  const onClearSnap = useCallback(() => {
    setSnapLines({ x: null, y: null });
  }, []);

  // Observe container size
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });
    obs.observe(el);
    setContainerSize({ width: el.clientWidth, height: el.clientHeight });
    return () => obs.disconnect();
  }, []);

  // Auto-fit scale
  const fitScale = Math.min(
    (containerSize.width - CANVAS_PADDING * 2) / canvasWidth,
    (containerSize.height - CANVAS_PADDING * 2) / canvasHeight
  );
  const stageScale = fitScale * zoom;

  // Center stage
  const stageX =
    (containerSize.width - canvasWidth * stageScale) / 2 + stageOffset.x;
  const stageY =
    (containerSize.height - canvasHeight * stageScale) / 2 + stageOffset.y;

  const handleStageClick = useCallback(
    (e: Konva.KonvaEventObject<MouseEvent>) => {
      if (e.target === e.target.getStage() || e.target.name() === 'canvas-bg') {
        editorStore.clearSelection();
      }
      editorStore.hideContextMenu();
    },
    [editorStore]
  );

  const handleContextMenu = useCallback(
    (e: Konva.KonvaEventObject<MouseEvent>) => {
      e.evt.preventDefault();
      const target = e.target;
      const id = target.id() || null;
      const stage = e.target.getStage();
      if (!stage) return;
      const pos = stage.getPointerPosition();
      if (!pos) return;
      editorStore.showContextMenu(
        pos.x * stageScale + stageX,
        pos.y * stageScale + stageY,
        id
      );
    },
    [editorStore, stageScale, stageX, stageY]
  );

  const handleWheel = useCallback(
    (e: Konva.KonvaEventObject<WheelEvent>) => {
      e.evt.preventDefault();
      if (e.evt.ctrlKey || e.evt.metaKey) {
        const delta = -e.evt.deltaY / 1000;
        editorStore.setZoom(zoom + delta);
      } else {
        editorStore.setStageOffset({
          x: stageOffset.x - e.evt.deltaX,
          y: stageOffset.y - e.evt.deltaY,
        });
      }
    },
    [editorStore, zoom, stageOffset]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const photoData = e.dataTransfer.getData('application/json') || e.dataTransfer.getData('photo-data');
      if (!photoData) return;

      const stage = stageRef.current;
      if (!stage) return;

      const stageRect = stage.container().getBoundingClientRect();
      const relX = (e.clientX - stageRect.left - stageX) / stageScale;
      const relY = (e.clientY - stageRect.top - stageY) / stageScale;

      const photo = JSON.parse(photoData);

      // Check if dropped onto an existing image frame (topmost first)
      if (currentPageData) {
        const imageTargets = [...currentPageData.elements]
          .filter((el): el is ImageElement => el.type === 'image' && el.visible && !el.locked)
          .sort((a, b) => b.zIndex - a.zIndex);

        const hitFrame = imageTargets.find(
          (el) =>
            relX >= el.transform.x &&
            relX <= el.transform.x + el.transform.width &&
            relY >= el.transform.y &&
            relY <= el.transform.y + el.transform.height
        );

        if (hitFrame) {
          editorStore.updateElement(hitFrame.id, {
            src: photo.dataUrl,
            name: photo.name || hitFrame.name,
            cropX: 0,
            cropY: 0,
            cropWidth: 1,
            cropHeight: 1,
          } as Partial<ImageElement>);
          editorStore.setSelectedIds([hitFrame.id]);
          historyStore.pushHistory(currentPageData, 'Replace photo in frame');
          return;
        }
      }

      const aspectRatio = photo.aspectRatio || 1.5;
      const w = 300;
      const h = w / aspectRatio;

      editorStore.addImageElement(
        photo.dataUrl,
        Math.max(0, relX - w / 2),
        Math.max(0, relY - h / 2),
        w,
        h
      );
      if (currentPageData) {
        historyStore.pushHistory(currentPageData, 'Add photo');
      }
    },
    [stageRef, stageX, stageY, stageScale, editorStore, currentPageData, historyStore]
  );

  const handleDragOver = (e: React.DragEvent) => e.preventDefault();

  const onSelect = useCallback(
    (id: string, multi: boolean) => {
      if (multi) {
        editorStore.addToSelection(id);
      } else {
        editorStore.setSelectedIds([id]);
      }
    },
    [editorStore]
  );

  const onChangeImage = useCallback(
    (id: string, updates: Partial<ImageElement>) => {
      editorStore.updateElement(id, updates as Partial<CanvasElement>);
      if (currentPageData) {
        historyStore.pushHistory(currentPageData, 'Transform photo');
      }
    },
    [editorStore, currentPageData, historyStore]
  );

  const onChangeText = useCallback(
    (id: string, updates: Partial<TextElement>) => {
      editorStore.updateElement(id, updates as Partial<CanvasElement>);
      if (currentPageData) {
        historyStore.pushHistory(currentPageData, 'Edit text');
      }
    },
    [editorStore, currentPageData, historyStore]
  );

  const onChangeShape = useCallback(
    (id: string, updates: Partial<ShapeElement>) => {
      editorStore.updateElement(id, updates as Partial<CanvasElement>);
      if (currentPageData) {
        historyStore.pushHistory(currentPageData, 'Transform shape');
      }
    },
    [editorStore, currentPageData, historyStore]
  );

  // Sort elements by zIndex for rendering order
  const sortedElements = currentPageData
    ? [...currentPageData.elements].sort((a, b) => a.zIndex - b.zIndex)
    : [];

  const backgrounds = sortedElements.filter((el) => el.type === 'background') as BackgroundElement[];
  const contentElements = sortedElements.filter((el) => el.type !== 'background');

  return (
    <div
      ref={containerRef}
      className="canvas-workspace"
      style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <Stage
        ref={stageRef as React.RefObject<Konva.Stage>}
        width={containerSize.width}
        height={containerSize.height}
        x={stageX}
        y={stageY}
        scaleX={stageScale}
        scaleY={stageScale}
        onClick={handleStageClick}
        onContextMenu={handleContextMenu}
        onWheel={handleWheel}
      >
        {/* Background layer */}
        <Layer>
          {/* Canvas white background */}
          <Rect
            name="canvas-bg"
            x={0}
            y={0}
            width={canvasWidth}
            height={canvasHeight}
            fill="#ffffff"
            shadowColor="rgba(0,0,0,0.5)"
            shadowBlur={20 / stageScale}
            shadowOffsetY={4 / stageScale}
            shadowEnabled
          />
          {/* Background elements */}
          {backgrounds.map((el) => (
            <BackgroundNode
              key={el.id}
              el={el}
              canvasWidth={canvasWidth}
              canvasHeight={canvasHeight}
            />
          ))}
        </Layer>

        {/* Content layer */}
        <Layer>
          {contentElements.map((el) => {
            const isSelected = selectedIds.includes(el.id);
            if (el.type === 'image') {
              return (
                <ImageNode
                  key={el.id}
                  el={el as ImageElement}
                  isSelected={isSelected}
                  onSelect={onSelect}
                  onChange={onChangeImage}
                  stageScale={stageScale}
                  onDragSnap={onDragSnap}
                  onClearSnap={onClearSnap}
                />
              );
            }
            if (el.type === 'text') {
              return (
                <TextNode
                  key={el.id}
                  el={el as TextElement}
                  isSelected={isSelected}
                  onSelect={onSelect}
                  onChange={onChangeText}
                  stageScale={stageScale}
                />
              );
            }
            if (el.type === 'shape') {
              return (
                <ShapeNode
                  key={el.id}
                  el={el as ShapeElement}
                  isSelected={isSelected}
                  onSelect={onSelect}
                  onChange={onChangeShape}
                  stageScale={stageScale}
                />
              );
            }
            return null;
          })}
        </Layer>

        {/* Guide lines layer */}
        <Layer listening={false}>
          {editorState.showBleed && dimensions && (() => {
            const bleedPx = mmToPixels(dimensions.bleedMm, 96);
            return (
              <>
                <Rect
                  x={-bleedPx}
                  y={-bleedPx}
                  width={canvasWidth + bleedPx * 2}
                  height={canvasHeight + bleedPx * 2}
                  stroke="rgba(255,100,100,0.5)"
                  strokeWidth={1 / stageScale}
                  dash={[4 / stageScale, 4 / stageScale]}
                  fill="transparent"
                  listening={false}
                />
              </>
            );
          })()}
          {editorState.showSafe && dimensions && (() => {
            const safePx = mmToPixels(dimensions.safeMm, 96);
            return (
              <Rect
                x={safePx}
                y={safePx}
                width={canvasWidth - safePx * 2}
                height={canvasHeight - safePx * 2}
                stroke="rgba(100,200,100,0.4)"
                strokeWidth={1 / stageScale}
                dash={[4 / stageScale, 4 / stageScale]}
                fill="transparent"
                listening={false}
              />
            );
          })()}
          {isSpread && (
            <>
              {/* Realistic lay-flat flush-mount album book spine crease shadow */}
              <Rect
                x={canvasWidth / 2 - 22}
                y={0}
                width={22}
                height={canvasHeight}
                fillLinearGradientStartPoint={{ x: 0, y: 0 }}
                fillLinearGradientEndPoint={{ x: 22, y: 0 }}
                fillLinearGradientColorStops={[0, 'rgba(0,0,0,0)', 1, 'rgba(0,0,0,0.16)']}
                listening={false}
              />
              <Rect
                x={canvasWidth / 2}
                y={0}
                width={22}
                height={canvasHeight}
                fillLinearGradientStartPoint={{ x: 0, y: 0 }}
                fillLinearGradientEndPoint={{ x: 22, y: 0 }}
                fillLinearGradientColorStops={[0, 'rgba(0,0,0,0.14)', 1, 'rgba(0,0,0,0)']}
                listening={false}
              />
            </>
          )}
          {editorState.showGuides && isSpread && (
            <Line
              points={[canvasWidth / 2, 0, canvasWidth / 2, canvasHeight]}
              stroke="rgba(197,164,103,0.75)"
              strokeWidth={1.2 / stageScale}
              dash={[6 / stageScale, 5 / stageScale]}
              listening={false}
            />
          )}
          {snapLines.x !== null && (
            <Line
              points={[snapLines.x, 0, snapLines.x, canvasHeight]}
              stroke="#e5b84b"
              strokeWidth={1.5 / stageScale}
              listening={false}
            />
          )}
          {snapLines.y !== null && (
            <Line
              points={[0, snapLines.y, canvasWidth, snapLines.y]}
              stroke="#e5b84b"
              strokeWidth={1.5 / stageScale}
              listening={false}
            />
          )}
          {editorState.showGuides && (
            <>
              <Line
                points={[canvasWidth / 2, 0, canvasWidth / 2, canvasHeight]}
                stroke="rgba(76,142,207,0.22)"
                strokeWidth={1 / stageScale}
                dash={[3 / stageScale, 5 / stageScale]}
                listening={false}
              />
              <Line
                points={[0, canvasHeight / 2, canvasWidth, canvasHeight / 2]}
                stroke="rgba(76,142,207,0.22)"
                strokeWidth={1 / stageScale}
                dash={[3 / stageScale, 5 / stageScale]}
                listening={false}
              />
            </>
          )}
          {editorState.showGrid && (() => {
            const gridSize = 50;
            const lines = [];
            for (let x = 0; x < canvasWidth; x += gridSize) {
              lines.push(
                <Line
                  key={`vg-${x}`}
                  points={[x, 0, x, canvasHeight]}
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth={1 / stageScale}
                  listening={false}
                />
              );
            }
            for (let y = 0; y < canvasHeight; y += gridSize) {
              lines.push(
                <Line
                  key={`hg-${y}`}
                  points={[0, y, canvasWidth, y]}
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth={1 / stageScale}
                  listening={false}
                />
              );
            }
            return lines;
          })()}
        </Layer>
      </Stage>

      {/* Page info overlay */}
      <div
        style={{
          position: 'absolute',
          bottom: 12,
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(0,0,0,0.6)',
          color: '#a0a0a0',
          fontSize: '11px',
          padding: '4px 12px',
          borderRadius: '12px',
          pointerEvents: 'none',
          whiteSpace: 'nowrap',
        }}
      >
        {dimensions &&
          `${dimensions.widthInches}" × ${dimensions.heightInches}" • ${Math.round(stageScale * 100)}%`}
      </div>
    </div>
  );
}
