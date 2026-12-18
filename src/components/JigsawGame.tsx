import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Lightbulb, RotateCcw } from 'lucide-react';
import {
  JIGSAW_LEVELS,
  findNearestJigsawSlot,
  generateJigsawEdges,
  getJigsawLevelConfig,
  isJigsawSolved,
  shuffleIndices,
  type PieceEdges
} from '../utils/gameLogic';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeJigsawLevel } from '../i18n/data/gamesAndMovementsEn';
import { UI_COPY, formatNumber } from '../i18n/ui';
import { resolveAssetUrl } from '../utils/assetUrl';
import { soundEngine } from '../utils/soundEngine';

interface JigsawGameProps {
  onCelebrate: () => void;
}

/**
 * Generates an SVG path for a 100x100 jigsaw piece with tabs (+1), blanks (-1), or flat (0) edges.
 */
function buildPiecePath(edges: PieceEdges): string {
  const s = 100;
  const tab = 22;
  const p1 = 36;
  const p2 = 64;

  const parts: string[] = [`M 0 0`];

  // Top edge (0,0) -> (100,0)
  if (edges.top === 0) {
    parts.push(`L ${s} 0`);
  } else {
    const dir = -edges.top; // outward is negative Y (-1 for tab, +1 for blank)
    parts.push(
      `L ${p1} 0`,
      `C ${p1 + 4} ${dir * 6}, ${p1 - 4} ${dir * tab}, 50 ${dir * tab}`,
      `C ${p2 + 4} ${dir * tab}, ${p2 - 4} ${dir * 6}, ${p2} 0`,
      `L ${s} 0`
    );
  }

  // Right edge (100,0) -> (100,100)
  if (edges.right === 0) {
    parts.push(`L ${s} ${s}`);
  } else {
    const dir = edges.right; // outward is +X
    parts.push(
      `L ${s} ${p1}`,
      `C ${s + dir * 6} ${p1 + 4}, ${s + dir * tab} ${p1 - 4}, ${s + dir * tab} 50`,
      `C ${s + dir * tab} ${p2 + 4}, ${s + dir * 6} ${p2 - 4}, ${s} ${p2}`,
      `L ${s} ${s}`
    );
  }

  // Bottom edge (100,100) -> (0,100)
  if (edges.bottom === 0) {
    parts.push(`L 0 ${s}`);
  } else {
    const dir = edges.bottom; // outward is +Y
    parts.push(
      `L ${p2} ${s}`,
      `C ${p2 - 4} ${s + dir * 6}, ${p2 + 4} ${s + dir * tab}, 50 ${s + dir * tab}`,
      `C ${p1 - 4} ${s + dir * tab}, ${p1 + 4} ${s + dir * 6}, ${p1} ${s}`,
      `L 0 ${s}`
    );
  }

  // Left edge (0,100) -> (0,0)
  if (edges.left === 0) {
    parts.push(`L 0 0`);
  } else {
    const dir = -edges.left; // outward is -X
    parts.push(
      `L 0 ${p2}`,
      `C ${dir * 6} ${p2 - 4}, ${dir * tab} ${p2 + 4}, ${dir * tab} 50`,
      `C ${dir * tab} ${p1 - 4}, ${dir * 6} ${p1 + 4}, 0 ${p1}`,
      `L 0 0`
    );
  }

  parts.push('Z');
  return parts.join(' ');
}

interface JigsawPieceSvgProps {
  pieceIndex: number;
  rows: number;
  cols: number;
  image: string;
  edge: PieceEdges;
  selected?: boolean;
  uid: string;
}

function JigsawPieceSvg({
  pieceIndex,
  rows,
  cols,
  image,
  edge,
  selected,
  uid
}: JigsawPieceSvgProps) {
  const row = Math.floor(pieceIndex / cols);
  const col = pieceIndex % cols;
  const path = useMemo(() => buildPiecePath(edge), [edge]);
  const clipId = `clip-${uid}-${pieceIndex}`;

  return (
    <svg
      viewBox="-26 -26 152 152"
      className={`w-full h-full overflow-visible select-none pointer-events-none ${
        selected ? 'drop-shadow-[0_0_10px_rgba(68,77,54,0.95)]' : 'drop-shadow-xs'
      }`}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={path} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <image
          href={resolveAssetUrl(image)}
          x={-col * 100}
          y={-row * 100}
          width={cols * 100}
          height={rows * 100}
          preserveAspectRatio="none"
        />
      </g>
      <path
        d={path}
        fill="none"
        stroke={selected ? '#444D36' : '#2D2418'}
        strokeWidth={selected ? 3.5 : 2}
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface DragState {
  pieceIdx: number;
  x: number;
  y: number;
  size: number;
  fromSlot?: number;
}

export function JigsawGame({ onCelebrate }: JigsawGameProps) {
  const { lang, isRtl } = useLanguage();
  const copy = UI_COPY[lang].jigsaw;

  const [level, setLevel] = useState(1);
  const config = localizeJigsawLevel(getJigsawLevelConfig(level), lang);
  const totalPieces = config.rows * config.cols;

  const edges = useMemo(
    () => generateJigsawEdges(config.rows, config.cols),
    [config.rows, config.cols]
  );

  const [trayPieces, setTrayPieces] = useState<number[]>(() => shuffleIndices(totalPieces));
  const [boardSlots, setBoardSlots] = useState<Record<number, number>>({});
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);
  const [activeDrag, setActiveDrag] = useState<DragState | null>(null);
  const [hoveredSlot, setHoveredSlot] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [hintPeeksUsed, setHintPeeksUsed] = useState(0);
  const [solved, setSolved] = useState(false);

  const boardRef = useRef<HTMLDivElement | null>(null);
  const hintTimerRef = useRef<number | null>(null);
  const snapMargin = config.snapMargin ?? 36;
  const maxHintPeeks = config.maxHintPeeks;
  const hintPeeksRemaining =
    maxHintPeeks !== undefined ? Math.max(0, maxHintPeeks - hintPeeksUsed) : null;

  const clearHintTimer = () => {
    if (hintTimerRef.current !== null) {
      window.clearTimeout(hintTimerRef.current);
      hintTimerRef.current = null;
    }
  };

  const resetLevel = (targetLevel = level) => {
    const cfg = getJigsawLevelConfig(targetLevel);
    const count = cfg.rows * cfg.cols;
    clearHintTimer();
    setTrayPieces(shuffleIndices(count));
    setBoardSlots({});
    setSelectedPiece(null);
    setActiveDrag(null);
    setHoveredSlot(null);
    setShowHint(false);
    setHintPeeksUsed(0);
    setSolved(false);
  };

  useEffect(() => {
    resetLevel(level);
    return () => clearHintTimer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level]);

  const placePieceInSlot = (pieceIdx: number, slotIdx: number) => {
    if (solved) return;
    // Disallow overwriting already locked correct pieces
    if (boardSlots[slotIdx] === slotIdx) return;

    const nextBoard = { ...boardSlots };
    // Remove piece from any previous slot it occupied
    for (const [sKey, pVal] of Object.entries(nextBoard)) {
      if (pVal === pieceIdx) {
        delete nextBoard[Number(sKey)];
      }
    }

    const displacedPiece = nextBoard[slotIdx];
    nextBoard[slotIdx] = pieceIdx;

    const nextTray = trayPieces.filter((p) => p !== pieceIdx);
    if (displacedPiece !== undefined && displacedPiece !== pieceIdx) {
      nextTray.push(displacedPiece);
    }

    setBoardSlots(nextBoard);
    setTrayPieces(nextTray);
    setSelectedPiece(null);

    const isNowSolved = isJigsawSolved(nextBoard, totalPieces);
    if (isNowSolved) {
      setSolved(true);
      soundEngine.playCelebration();
      onCelebrate();
    } else if (pieceIdx === slotIdx) {
      soundEngine.playSnap();
    } else {
      soundEngine.playTap();
    }
  };

  const returnPieceToTray = (slotIdx: number) => {
    if (solved) return;
    const pieceIdx = boardSlots[slotIdx];
    if (pieceIdx === undefined) return;
    // Correctly locked pieces cannot be removed
    if (pieceIdx === slotIdx) return;

    soundEngine.playTap();
    setBoardSlots((prev) => {
      const next = { ...prev };
      delete next[slotIdx];
      return next;
    });
    setTrayPieces((prev) => (prev.includes(pieceIdx) ? prev : [...prev, pieceIdx]));
  };

  // Robust pointer drag handler with attached window listeners
  const handlePiecePointerDown = (
    e: React.PointerEvent<HTMLElement>,
    pieceIdx: number,
    fromSlot?: number
  ) => {
    if (solved) return;
    if (fromSlot !== undefined && boardSlots[fromSlot] === fromSlot) return;

    const startX = e.clientX;
    const startY = e.clientY;
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height, 65);
    let hasMoved = false;

    const onPointerMove = (moveEv: PointerEvent) => {
      const dx = moveEv.clientX - startX;
      const dy = moveEv.clientY - startY;

      if (!hasMoved && Math.hypot(dx, dy) > 8) {
        hasMoved = true;
        soundEngine.playTap();
      }

      if (hasMoved) {
        setActiveDrag({
          pieceIdx,
          x: moveEv.clientX,
          y: moveEv.clientY,
          size,
          fromSlot
        });

        const el = document.elementFromPoint(moveEv.clientX, moveEv.clientY);
        const slotEl = el?.closest('[data-jigsaw-slot]');
        let targetSlot: number | null = null;

        if (slotEl) {
          const sIdx = Number(slotEl.getAttribute('data-jigsaw-slot'));
          if (!isNaN(sIdx) && sIdx >= 0 && sIdx < totalPieces) {
            targetSlot = sIdx;
          }
        } else if (boardRef.current) {
          const bRect = boardRef.current.getBoundingClientRect();
          targetSlot = findNearestJigsawSlot(
            { x: moveEv.clientX, y: moveEv.clientY },
            bRect,
            config.rows,
            config.cols,
            snapMargin
          );
        }

        if (targetSlot !== null && boardSlots[targetSlot] === targetSlot) {
          setHoveredSlot(null);
        } else {
          setHoveredSlot(targetSlot);
        }
      }
    };

    const onPointerUp = (upEv: PointerEvent) => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);

      if (hasMoved) {
        const el = document.elementFromPoint(upEv.clientX, upEv.clientY);
        const slotEl = el?.closest('[data-jigsaw-slot]');
        let targetSlot: number | null = null;

        if (slotEl) {
          const sIdx = Number(slotEl.getAttribute('data-jigsaw-slot'));
          if (!isNaN(sIdx) && sIdx >= 0 && sIdx < totalPieces) {
            targetSlot = sIdx;
          }
        } else if (boardRef.current) {
          const bRect = boardRef.current.getBoundingClientRect();
          targetSlot = findNearestJigsawSlot(
            { x: upEv.clientX, y: upEv.clientY },
            bRect,
            config.rows,
            config.cols,
            snapMargin
          );
        }

        if (
          targetSlot !== null &&
          targetSlot >= 0 &&
          targetSlot < totalPieces &&
          boardSlots[targetSlot] !== targetSlot
        ) {
          placePieceInSlot(pieceIdx, targetSlot);
        } else if (fromSlot !== undefined && targetSlot === null) {
          returnPieceToTray(fromSlot);
        }

        setActiveDrag(null);
        setHoveredSlot(null);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: false });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  };

  const placedCorrectCount = Object.entries(boardSlots).filter(
    ([slot, piece]) => Number(slot) === piece
  ).length;

  return (
    <div className="max-w-[960px] mx-auto px-4 pt-3 pb-10 select-none">
      {/* Level Selector Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-black text-[#3E352B]">{copy.title}</h1>
            {config.maxHintPeeks !== undefined && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#C8DFC0] border border-[#789D68] text-[11px] font-extrabold text-[#28471C]">
                {copy.hardBadge}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-[#6C5F4E]">
            {copy.subtitle(
              config.artworkTitle,
              config.artist,
              formatNumber(config.rows, lang),
              formatNumber(config.cols, lang)
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label={copy.levelTabAria}>
          {JIGSAW_LEVELS.map((lvl) => (
            <button
              key={lvl.level}
              type="button"
              role="tab"
              aria-selected={lvl.level === level}
              onClick={() => {
                soundEngine.playTap();
                setLevel(lvl.level);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                lvl.level === level
                  ? 'bg-[#444D36] text-[#F5E9C7] border-[#444D36]'
                  : 'bg-[#DED2B4] text-[#4D4438] border-[#A89B7C] hover:bg-[#D2C3A0]'
              }`}
            >
              {copy.levelBtn(formatNumber(lvl.level, lang))}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Board + Piece Tray matching page_puzzles_a2722b3b.jpg */}
      <div
        dir="ltr"
        className="grid grid-cols-1 lg:grid-cols-[1fr_290px] gap-6 items-start"
      >
        {/* Left: Jigsaw Board Frame with exact aspect ratio (cols / rows) for 0px drift */}
        <div className="flex flex-col items-center">
          <div
            className="w-full bg-[#E8DCC0] border-2 border-[#B9AD8A] rounded-[18px] p-2.5 shadow-sm"
            style={{
              maxWidth: config.cols > config.rows ? '480px' : '420px'
            }}
          >
            <div
              ref={boardRef}
              dir="ltr"
              data-testid="jigsaw-board"
              className="relative w-full bg-[#DDD0B0] rounded-[12px] border border-[#7C715C] overflow-hidden"
              style={{
                aspectRatio: `${config.cols} / ${config.rows}`
              }}
            >
              {/* Hint background preview */}
              {showHint && (
                <img
                  src={resolveAssetUrl(config.image)}
                  alt={copy.hintPreviewAlt}
                  className={`absolute inset-0 w-full h-full object-cover pointer-events-none ${
                    config.hintDurationMs ? 'opacity-15' : 'opacity-35'
                  }`}
                />
              )}

              {/* Grid Slots (LTR guaranteed so col 0 is left, matching SVG slicing) */}
              <div
                dir="ltr"
                className="relative w-full h-full grid"
                style={{
                  gridTemplateColumns: `repeat(${config.cols}, minmax(0, 1fr))`,
                  gridTemplateRows: `repeat(${config.rows}, minmax(0, 1fr))`
                }}
              >
                {Array.from({ length: totalPieces }, (_, slotIdx) => {
                  const placedPieceIdx = boardSlots[slotIdx];
                  const isPlaced = placedPieceIdx !== undefined;
                  const isCorrectSpot = placedPieceIdx === slotIdx;
                  const isHovered = hoveredSlot === slotIdx;
                  const isTargetReady = selectedPiece !== null && !isCorrectSpot;

                  return (
                    <div
                      key={slotIdx}
                      data-jigsaw-slot={slotIdx}
                      data-testid={`jigsaw-slot-${slotIdx}`}
                      onClick={() => {
                        soundEngine.playTap();
                        if (selectedPiece !== null) {
                          placePieceInSlot(selectedPiece, slotIdx);
                        } else if (isPlaced && !isCorrectSpot) {
                          returnPieceToTray(slotIdx);
                        }
                      }}
                      onPointerDown={(e) => {
                        if (isPlaced && !isCorrectSpot) {
                          handlePiecePointerDown(e, placedPieceIdx, slotIdx);
                        }
                      }}
                      className={`relative w-full h-full transition-all ${
                        isCorrectSpot
                          ? 'border-none'
                          : 'border border-dashed border-[#8E8168]/45'
                      } ${
                        isHovered
                          ? 'bg-[#444D36]/30 ring-2 ring-[#444D36] z-30'
                          : isTargetReady
                            ? 'hover:bg-[#7D938B]/25 cursor-pointer'
                            : ''
                      } ${isPlaced && !isCorrectSpot ? 'cursor-grab active:cursor-grabbing' : ''}`}
                    >
                      <button
                        type="button"
                        aria-label={copy.slotAria(formatNumber(slotIdx + 1, lang), isCorrectSpot)}
                        className={`w-full h-full block focus:outline-none relative ${
                          isCorrectSpot ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        {/* Placed Piece SVG with pointer-events-none so neighbor tabs don't block clicks */}
                        {isPlaced && (
                          <div
                            className={`absolute inset-[-26%] pointer-events-none ${
                              isCorrectSpot ? 'z-10' : 'z-20'
                            }`}
                          >
                            <JigsawPieceSvg
                              pieceIndex={placedPieceIdx}
                              rows={config.rows}
                              cols={config.cols}
                              image={config.image}
                              edge={edges[placedPieceIdx]}
                              uid={`board-${level}`}
                            />
                          </div>
                        )}

                        {/* Lock indicator */}
                        {isCorrectSpot && (
                          <div className="absolute top-1 right-1 z-30 opacity-75">
                            <span className="sr-only">{copy.lockedSr}</span>
                          </div>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Solved Victory Banner */}
          {solved && (
            <div
              dir={isRtl ? 'rtl' : 'ltr'}
              data-testid="jigsaw-victory-banner"
              className="mt-4 w-full max-w-[460px] bg-[#D6D4AD] border-2 border-[#444D36] rounded-2xl p-4 text-center shadow-md animate-fadeIn"
            >
              <div className="flex items-center justify-center gap-2 mb-1">
                <Check className="w-5 h-5 text-[#444D36]" />
                <p className="text-lg font-black text-[#3E352B]">
                  {copy.victoryTitle(config.artworkTitle)}
                </p>
              </div>
              {level < JIGSAW_LEVELS.length && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setLevel((l) => Math.min(JIGSAW_LEVELS.length, l + 1));
                  }}
                  className="mt-2.5 px-6 py-1.5 rounded-full bg-[#444D36] text-[#F5E9C7] text-sm font-bold hover:bg-[#323A27] transition-colors"
                >
                  {copy.nextLevelBtn(formatNumber(level + 1, lang))}
                </button>
              )}
            </div>
          )}

          {/* Bottom Controls */}
          <div
            dir={isRtl ? 'rtl' : 'ltr'}
            className="w-full max-w-[460px] flex items-center justify-between mt-5 gap-3"
          >
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                if (config.hintDurationMs && maxHintPeeks !== undefined) {
                  if (showHint) {
                    clearHintTimer();
                    setShowHint(false);
                    return;
                  }
                  if (hintPeeksUsed >= maxHintPeeks) return;
                  setHintPeeksUsed((c) => c + 1);
                  setShowHint(true);
                  clearHintTimer();
                  hintTimerRef.current = window.setTimeout(() => {
                    setShowHint(false);
                    hintTimerRef.current = null;
                  }, config.hintDurationMs);
                } else {
                  setShowHint((h) => !h);
                }
              }}
              disabled={!showHint && hintPeeksRemaining === 0}
              aria-pressed={showHint}
              className={`px-6 py-2 rounded-full border text-sm font-extrabold flex items-center gap-2 transition-colors disabled:opacity-45 disabled:cursor-not-allowed ${
                showHint
                  ? 'bg-[#C9BC9A] border-[#7C715C] text-[#3E352B]'
                  : 'bg-[#DED2B4] border-[#A89B7C] text-[#5B5041] hover:bg-[#D2C3A0]'
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              <span>
                {hintPeeksRemaining !== null
                  ? copy.hintWithCount(formatNumber(hintPeeksRemaining, lang))
                  : copy.hint}
              </span>
            </button>

            <span className="text-xs font-bold text-[#6C5F4E] tabular-nums">
              {copy.lockedCounter(
                formatNumber(placedCorrectCount, lang),
                formatNumber(totalPieces, lang)
              )}
            </span>

            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                resetLevel(level);
              }}
              className="px-6 py-2 rounded-full bg-[#DED2B4] border border-[#A89B7C] text-sm font-extrabold text-[#5B5041] hover:bg-[#D2C3A0] flex items-center gap-2 transition-colors"
            >
              <span>{copy.restart}</span>
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right: Piece Tray Panel matching page_puzzles_a2722b3b.jpg */}
        <div dir={isRtl ? 'rtl' : 'ltr'} className="relative pt-4">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 px-6 py-1 rounded-full bg-[#C6B999] border border-[#9D9676] text-sm font-extrabold text-[#4E4436] whitespace-nowrap shadow-xs">
            {copy.trayTitle}
          </div>

          <div
            data-testid="jigsaw-tray"
            className="bg-[#DFD3B4] border-2 border-[#A89B7C] rounded-[20px] pt-7 pb-4 px-3 min-h-[380px] max-h-[460px] overflow-y-auto"
          >
            {trayPieces.length === 0 ? (
              <div className="h-60 flex items-center justify-center text-sm font-bold text-[#6C5F4E] text-center px-4">
                {copy.trayEmpty}
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2 p-2">
                {trayPieces.map((pieceIdx) => {
                  const isSelected = selectedPiece === pieceIdx;
                  return (
                    <button
                      key={pieceIdx}
                      type="button"
                      data-testid={`jigsaw-piece-${pieceIdx}`}
                      aria-label={copy.pieceAria(formatNumber(pieceIdx + 1, lang))}
                      onClick={() => {
                        soundEngine.playTap();
                        setSelectedPiece((prev) => (prev === pieceIdx ? null : pieceIdx));
                      }}
                      onPointerDown={(e) => handlePiecePointerDown(e, pieceIdx)}
                      className={`relative aspect-square p-1 rounded-xl transition-transform touch-none focus:outline-none cursor-grab active:cursor-grabbing ${
                        isSelected
                          ? 'bg-[#C8BE9C] ring-2 ring-[#444D36] scale-105'
                          : 'hover:bg-[#D4C7A6]'
                      }`}
                    >
                      <JigsawPieceSvg
                        pieceIndex={pieceIdx}
                        rows={config.rows}
                        cols={config.cols}
                        image={config.image}
                        edge={edges[pieceIdx]}
                        selected={isSelected}
                        uid={`tray-${level}`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Dragged Piece following the cursor / finger with smooth drop-shadow */}
      {activeDrag !== null && (
        <div
          className="fixed pointer-events-none z-50 select-none touch-none"
          style={{
            left: activeDrag.x,
            top: activeDrag.y,
            width: activeDrag.size,
            height: activeDrag.size,
            transform: 'translate(-50%, -50%)',
            filter: 'drop-shadow(0 14px 28px rgba(45,36,24,0.5))'
          }}
        >
          <div className="w-full h-full relative">
            <div className="absolute inset-[-26%] pointer-events-none">
              <JigsawPieceSvg
                pieceIndex={activeDrag.pieceIdx}
                rows={config.rows}
                cols={config.cols}
                image={config.image}
                edge={edges[activeDrag.pieceIdx]}
                selected={true}
                uid={`drag-${activeDrag.pieceIdx}`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
