import { useEffect, useRef, useState } from 'react';
import {
  Download,
  Eraser,
  LayoutGrid,
  Paintbrush,
  Pipette,
  Redo2,
  RotateCcw,
  SprayCan,
  Undo2
} from 'lucide-react';
import { COLORING_TEMPLATES } from '../data/coloringTemplates';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeColoringTemplate } from '../i18n/data/gamesAndMovementsEn';
import { UI_COPY } from '../i18n/ui';
import { resolveAssetUrl } from '../utils/assetUrl';
import { soundEngine } from '../utils/soundEngine';

type ToolMode = 'fill' | 'brush' | 'spray' | 'eraser' | 'eyedropper';

const PALETTE_SWATCHES = [
  '#0D6EBD',
  '#1E3A8A',
  '#4F86C6',
  '#8FC1E3',
  '#F5C438',
  '#E87A24',
  '#B83A32',
  '#2E6F40',
  '#5A7D5C',
  '#2B333C',
  '#8B6D4E',
  '#FFFFFF'
];

export function ColoringGame() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].coloring;

  const [templateIdx, setTemplateIdx] = useState(0);
  const template = localizeColoringTemplate(COLORING_TEMPLATES[templateIdx], lang);

  const [tool, setTool] = useState<ToolMode>('fill');
  const [activeColor, setActiveColor] = useState('#0D6EBD');
  const [paletteOpen, setPaletteOpen] = useState(false);

  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const paintCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const colorPickerInputRef = useRef<HTMLInputElement | null>(null);
  const lineArtDataRef = useRef<Uint8ClampedArray | null>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const undoStackRef = useRef<ImageData[]>([]);
  const redoStackRef = useRef<ImageData[]>([]);

  const pushUndoSnapshot = () => {
    const canvas = paintCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    undoStackRef.current.push(snapshot);
    if (undoStackRef.current.length > 20) {
      undoStackRef.current.shift();
    }
    redoStackRef.current = [];
    setCanUndo(true);
    setCanRedo(false);
  };

  // Load and prepare the template image and initialize the canvas
  useEffect(() => {
    const canvas = paintCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    // Reset stacks on template change
    undoStackRef.current = [];
    redoStackRef.current = [];
    setCanUndo(false);
    setCanRedo(false);
    lineArtDataRef.current = null;

    // Initialize paint canvas with crisp pure white
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Save initial blank snapshot
    const initialSnapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    undoStackRef.current.push(initialSnapshot);

    // Load line-art image for flood-fill boundary detection
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = resolveAssetUrl(template.image);
    img.onload = () => {
      const offCanvas = document.createElement('canvas');
      offCanvas.width = template.width;
      offCanvas.height = template.height;
      const offCtx = offCanvas.getContext('2d', { willReadFrequently: true });
      if (offCtx) {
        offCtx.drawImage(img, 0, 0, template.width, template.height);
        lineArtDataRef.current = offCtx.getImageData(0, 0, template.width, template.height).data;
      }
    };
  }, [template.id, template.image, template.width, template.height]);

  const getCanvasCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = paintCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = Math.max(0, Math.min(canvas.width - 1, Math.floor((e.clientX - rect.left) * scaleX)));
    const y = Math.max(0, Math.min(canvas.height - 1, Math.floor((e.clientY - rect.top) * scaleY)));
    return { x, y };
  };

  const handleFloodFill = (startX: number, startY: number) => {
    const canvas = paintCanvasRef.current;
    const lineArt = lineArtDataRef.current;
    if (!canvas || !lineArt) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    const getLum = (x: number, y: number) => {
      const idx = (y * width + x) * 4;
      return 0.299 * lineArt[idx] + 0.587 * lineArt[idx + 1] + 0.114 * lineArt[idx + 2];
    };

    // If user clicked directly on a black line contour, find the nearest interior non-line pixel
    let seedX = startX;
    let seedY = startY;
    if (getLum(seedX, seedY) < 135) {
      let found = false;
      for (let r = 1; r <= 8 && !found; r++) {
        for (let dx = -r; dx <= r && !found; dx++) {
          for (let dy = -r; dy <= r && !found; dy++) {
            const nx = seedX + dx;
            const ny = seedY + dy;
            if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
              if (getLum(nx, ny) >= 155) {
                seedX = nx;
                seedY = ny;
                found = true;
              }
            }
          }
        }
      }
      if (!found) return;
    }

    const imgData = ctx.getImageData(0, 0, width, height);
    const paint32 = new Uint32Array(imgData.data.buffer);

    // Target color to replace
    const targetVal = paint32[seedY * width + seedX];

    // Compute active color 32-bit (little-endian RGBA / ABGR)
    const r = parseInt(activeColor.slice(1, 3), 16);
    const g = parseInt(activeColor.slice(3, 5), 16);
    const b = parseInt(activeColor.slice(5, 7), 16);
    const fillVal = (255 << 24) | (b << 16) | (g << 8) | r;

    if (targetVal === fillVal) return;

    pushUndoSnapshot();

    // High performance 32-bit Queue Flood Fill
    const total = width * height;
    const queue = new Int32Array(total);
    let qHead = 0;
    let qTail = 0;

    queue[qTail++] = (seedY << 16) | seedX;
    const visited = new Uint8Array(total);
    visited[seedY * width + seedX] = 1;

    while (qHead < qTail) {
      const val = queue[qHead++];
      const qx = val & 0xffff;
      const qy = val >> 16;
      const idx = qy * width + qx;

      paint32[idx] = fillVal;

      const neighbors = [
        qx > 0 ? idx - 1 : -1,
        qx < width - 1 ? idx + 1 : -1,
        qy > 0 ? idx - width : -1,
        qy < height - 1 ? idx + width : -1
      ];

      for (let i = 0; i < 4; i++) {
        const nIdx = neighbors[i];
        if (nIdx < 0 || visited[nIdx]) continue;

        // Boundary check: line art contour threshold
        const lb = nIdx * 4;
        const lum = 0.299 * lineArt[lb] + 0.587 * lineArt[lb + 1] + 0.114 * lineArt[lb + 2];
        if (lum < 130) continue;

        // Color check: only fill matching target color
        if (paint32[nIdx] !== targetVal) continue;

        visited[nIdx] = 1;
        const nx = nIdx % width;
        const ny = (nIdx / width) | 0;
        queue[qTail++] = (ny << 16) | nx;
      }
    }

    ctx.putImageData(imgData, 0, 0);
    soundEngine.playSnap();
  };

  const handleEyedropper = (x: number, y: number) => {
    const canvas = paintCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const pixel = ctx.getImageData(x, y, 1, 1).data;
    const hex = `#${((1 << 24) + (pixel[0] << 16) + (pixel[1] << 8) + pixel[2])
      .toString(16)
      .slice(1)
      .toUpperCase()}`;
    setActiveColor(hex);
    setTool('fill');
    soundEngine.playTap();
  };

  const paintSpray = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    ctx.fillStyle = activeColor;
    for (let i = 0; i < 28; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 18;
      ctx.fillRect(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius, 2.5, 2.5);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const { x, y } = getCanvasCoords(e);

    if (tool === 'eyedropper') {
      handleEyedropper(x, y);
      return;
    }

    if (tool === 'fill') {
      handleFloodFill(x, y);
      return;
    }

    // Brush, spray, eraser: start stroke
    const canvas = paintCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    pushUndoSnapshot();
    drawingRef.current = true;
    lastPointRef.current = { x, y };

    if (tool === 'spray') {
      paintSpray(ctx, x, y);
    } else {
      ctx.beginPath();
      ctx.arc(x, y, tool === 'eraser' ? 12 : 4, 0, Math.PI * 2);
      ctx.fillStyle = tool === 'eraser' ? '#FFFFFF' : activeColor;
      ctx.fill();
    }
    soundEngine.playTap();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastPointRef.current) return;
    const canvas = paintCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { x, y } = getCanvasCoords(e);

    if (tool === 'spray') {
      paintSpray(ctx, x, y);
      lastPointRef.current = { x, y };
    } else if (tool === 'brush') {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.strokeStyle = activeColor;
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
      lastPointRef.current = { x, y };
    } else if (tool === 'eraser') {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 24;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
      lastPointRef.current = { x, y };
    }
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    lastPointRef.current = null;
  };

  const handleUndo = () => {
    const canvas = paintCanvasRef.current;
    if (!canvas || undoStackRef.current.length <= 1) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    soundEngine.playTap();
    // Current state becomes top of redo
    const current = undoStackRef.current.pop()!;
    redoStackRef.current.push(current);

    // Apply previous state
    const previous = undoStackRef.current[undoStackRef.current.length - 1];
    ctx.putImageData(previous, 0, 0);

    setCanUndo(undoStackRef.current.length > 1);
    setCanRedo(true);
  };

  const handleRedo = () => {
    const canvas = paintCanvasRef.current;
    if (!canvas || redoStackRef.current.length === 0) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    soundEngine.playTap();
    const next = redoStackRef.current.pop()!;
    undoStackRef.current.push(next);
    ctx.putImageData(next, 0, 0);

    setCanUndo(true);
    setCanRedo(redoStackRef.current.length > 0);
  };

  const handleClearAll = () => {
    const canvas = paintCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    soundEngine.playTap();
    pushUndoSnapshot();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const handleExportPng = () => {
    const paintCanvas = paintCanvasRef.current;
    if (!paintCanvas) return;

    const out = document.createElement('canvas');
    out.width = template.width;
    out.height = template.height;
    const ctx = out.getContext('2d');
    if (!ctx) return;

    // Draw paint background & colors
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(paintCanvas, 0, 0);

    // Blend line-art image on top with multiply mode
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = resolveAssetUrl(template.image);
    img.onload = () => {
      ctx.globalCompositeOperation = 'multiply';
      ctx.drawImage(img, 0, 0, out.width, out.height);
      ctx.globalCompositeOperation = 'source-over';

      const a = document.createElement('a');
      a.download = `artsy-${template.id}.png`;
      a.href = out.toDataURL('image/png');
      a.click();
      soundEngine.playCelebration();
    };
  };

  return (
    <div className="max-w-[780px] mx-auto px-4 pt-3 pb-10">
      {/* Template Switcher Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h1 className="text-2xl font-black text-[#3E352B]">{copy.title}</h1>
          <p className="text-xs text-[#6C5F4E]">
            {copy.subtitle(template.title, template.artist)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label={copy.templateTabAria}>
          {COLORING_TEMPLATES.map((rawTpl, idx) => {
            const tpl = localizeColoringTemplate(rawTpl, lang);
            return (
              <button
                key={tpl.id}
                type="button"
                role="tab"
                aria-selected={idx === templateIdx}
                onClick={() => {
                  soundEngine.playTap();
                  setTemplateIdx(idx);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                  idx === templateIdx
                    ? 'bg-[#444D36] text-[#F5E9C7] border-[#444D36]'
                    : 'bg-[#DED2B4] text-[#4D4438] border-[#A89B7C] hover:bg-[#D2C3A0]'
                }`}
              >
                {tpl.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Coloring Box with User Vector Line-Art Overlay */}
      <div
        className="max-w-[540px] mx-auto bg-white border-[3px] border-[#C7BA97] rounded-[12px] overflow-hidden shadow-md relative select-none"
        style={{ aspectRatio: `${template.width} / ${template.height}` }}
      >
        {/* Underneath: Interactive Paint Canvas (stores fills, brush, spray) */}
        <canvas
          ref={paintCanvasRef}
          data-testid="coloring-canvas"
          width={template.width}
          height={template.height}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className={`w-full h-full block select-none touch-none ${
            tool === 'eyedropper'
              ? 'cursor-crosshair'
              : tool === 'fill'
                ? 'cursor-pointer'
                : 'cursor-crosshair'
          }`}
        />

        {/* Top: Pure User-Attached Vector Drawing blended with 'multiply' (keeps black lines 100% crisp) */}
        <img
          src={resolveAssetUrl(template.image)}
          alt={template.title}
          className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none"
          style={{ mixBlendMode: 'multiply' }}
        />
      </div>

      {/* Exact 2-Row x 4-Column Tool Grid from page_paint_b141600d.jpg */}
      <div
        dir="ltr"
        className="max-w-[330px] mx-auto mt-6 grid grid-cols-4 gap-3 place-items-center"
      >
        {/* Row 1: 3x3 Palette Grid, Eraser, Spray, Paintbrush */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            setTool('fill');
            setPaletteOpen((v) => !v);
          }}
          aria-label={copy.toolFillAria}
          aria-pressed={tool === 'fill'}
          className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
            tool === 'fill'
              ? 'bg-[#DDD1B4] ring-2 ring-[#5E4A35] text-[#4E3D29]'
              : 'text-[#5E4A35] hover:bg-[#E7DCB9]'
          }`}
        >
          <LayoutGrid className="w-9 h-9" strokeWidth={1.8} />
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            setTool('eraser');
          }}
          aria-label={copy.toolEraserAria}
          aria-pressed={tool === 'eraser'}
          className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
            tool === 'eraser'
              ? 'bg-[#DDD1B4] ring-2 ring-[#5E4A35] text-[#4E3D29]'
              : 'text-[#5E4A35] hover:bg-[#E7DCB9]'
          }`}
        >
          <Eraser className="w-9 h-9" strokeWidth={1.8} />
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            setTool('spray');
          }}
          aria-label={copy.toolSprayAria}
          aria-pressed={tool === 'spray'}
          className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
            tool === 'spray'
              ? 'bg-[#DDD1B4] ring-2 ring-[#5E4A35] text-[#4E3D29]'
              : 'text-[#5E4A35] hover:bg-[#E7DCB9]'
          }`}
        >
          <SprayCan className="w-9 h-9" strokeWidth={1.8} />
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            setTool('brush');
          }}
          aria-label={copy.toolBrushAria}
          aria-pressed={tool === 'brush'}
          className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
            tool === 'brush'
              ? 'bg-[#DDD1B4] ring-2 ring-[#5E4A35] text-[#4E3D29]'
              : 'text-[#5E4A35] hover:bg-[#E7DCB9]'
          }`}
        >
          <Paintbrush className="w-9 h-9" strokeWidth={1.8} />
        </button>

        {/* Row 2: Active Color Swatch, Eyedropper, Undo, Redo */}
        <div className="relative">
          <input
            ref={colorPickerInputRef}
            type="color"
            value={activeColor}
            onChange={(e) => setActiveColor(e.target.value)}
            aria-label={copy.colorInputAria}
            className="sr-only"
          />
          <button
            type="button"
            data-testid="active-color-swatch"
            onClick={() => {
              soundEngine.playTap();
              setPaletteOpen((v) => !v);
            }}
            onDoubleClick={() => colorPickerInputRef.current?.click()}
            aria-label={copy.activeSwatchAria}
            style={{ backgroundColor: activeColor }}
            className="w-12 h-12 rounded-[12px] border-[2.5px] border-[#5E4A35] shadow-xs hover:scale-105 transition-transform"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            setTool('eyedropper');
          }}
          aria-label={copy.toolEyedropperAria}
          aria-pressed={tool === 'eyedropper'}
          className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
            tool === 'eyedropper'
              ? 'bg-[#DDD1B4] ring-2 ring-[#5E4A35] text-[#4E3D29]'
              : 'text-[#5E4A35] hover:bg-[#E7DCB9]'
          }`}
        >
          <Pipette className="w-9 h-9" strokeWidth={1.8} />
        </button>

        <button
          type="button"
          onClick={handleUndo}
          disabled={!canUndo}
          aria-label={copy.undoAria}
          className="w-14 h-14 rounded-xl flex items-center justify-center text-[#5E4A35] hover:bg-[#E7DCB9] disabled:opacity-35 disabled:cursor-not-allowed transition-all"
        >
          <Undo2 className="w-9 h-9" strokeWidth={1.8} />
        </button>

        <button
          type="button"
          onClick={handleRedo}
          disabled={!canRedo}
          aria-label={copy.redoAria}
          className="w-14 h-14 rounded-xl flex items-center justify-center text-[#5E4A35] hover:bg-[#E7DCB9] disabled:opacity-35 disabled:cursor-not-allowed transition-all"
        >
          <Redo2 className="w-9 h-9" strokeWidth={1.8} />
        </button>
      </div>

      {/* Expandable Quick Color Swatch Strip */}
      <div
        className={`max-w-[520px] mx-auto mt-5 bg-[#E7DCB9] border border-[#B5A888] rounded-2xl p-3 transition-all ${
          paletteOpen ? 'ring-2 ring-[#5E4A35]/40' : ''
        }`}
      >
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {PALETTE_SWATCHES.map((hex) => (
            <button
              key={hex}
              type="button"
              aria-label={copy.pickColorAria(hex)}
              onClick={() => {
                soundEngine.playTap();
                setActiveColor(hex);
                if (tool === 'eraser' || tool === 'eyedropper') setTool('fill');
              }}
              style={{ backgroundColor: hex }}
              className={`w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 ${
                activeColor.toLowerCase() === hex.toLowerCase()
                  ? 'border-[#3E352B] scale-115 ring-2 ring-[#444D36]'
                  : 'border-[#FFF8EB]'
              }`}
            />
          ))}
          <button
            type="button"
            onClick={() => colorPickerInputRef.current?.click()}
            className="px-3 py-1 rounded-full bg-[#D9CEB2] border border-[#9D9676] text-xs font-bold text-[#3E352B] hover:bg-[#CDC0A0]"
          >
            {copy.customColorBtn}
          </button>
        </div>
      </div>

      {/* Action Buttons: Clear Canvas & Save PNG */}
      <div className="flex items-center justify-center gap-3 mt-4">
        <button
          type="button"
          onClick={handleClearAll}
          className="px-5 py-2 rounded-full bg-[#DED2B4] border border-[#A89B7C] text-xs font-extrabold text-[#4D4438] hover:bg-[#D2C3A0] flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{copy.clearCanvas}</span>
        </button>

        <button
          type="button"
          onClick={handleExportPng}
          className="px-5 py-2 rounded-full bg-[#444D36] text-[#F5E9C7] text-xs font-extrabold hover:bg-[#323A27] flex items-center gap-1.5"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{copy.savePainting}</span>
        </button>
      </div>
    </div>
  );
}
