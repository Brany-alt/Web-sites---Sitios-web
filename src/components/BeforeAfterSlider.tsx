import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MoveHorizontal, ImageOff } from 'lucide-react';

export type CompareViewMode = 'compare' | 'matched' | 'original';

interface BeforeAfterSliderProps {
  originalSrc: string;
  matchedSrc: string;
  alt: string;
  viewMode: CompareViewMode;
  position: number;
  onPositionChange: (pos: number) => void;
  className?: string;
}

export function BeforeAfterSlider({
  originalSrc,
  matchedSrc,
  alt,
  viewMode,
  position,
  onPositionChange,
  className = '',
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [matchedError, setMatchedError] = useState(false);
  const [originalError, setOriginalError] = useState(false);

  useEffect(() => {
    setMatchedError(false);
    setOriginalError(false);
  }, [originalSrc, matchedSrc]);

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      const clamped = Math.max(2, Math.min(98, Math.round(pct * 10) / 10));
      onPositionChange(clamped);
    },
    [onPositionChange],
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewMode !== 'compare') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || viewMode !== 'compare') return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (viewMode !== 'compare') return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onPositionChange(Math.max(2, position - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      onPositionChange(Math.min(98, position + 5));
    }
  };

  const effectiveSplit =
    viewMode === 'matched' ? 0 : viewMode === 'original' ? 100 : position;

  return (
    <div
      ref={containerRef}
      role={viewMode === 'compare' ? 'slider' : undefined}
      tabIndex={viewMode === 'compare' ? 0 : undefined}
      aria-label={
        viewMode === 'compare'
          ? `Comparar original y sabor ajustado de ${alt}`
          : undefined
      }
      aria-valuemin={viewMode === 'compare' ? 0 : undefined}
      aria-valuemax={viewMode === 'compare' ? 100 : undefined}
      aria-valuenow={viewMode === 'compare' ? Math.round(position) : undefined}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className={`relative aspect-square w-full overflow-hidden rounded-xl bg-[#EAE5DF] select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C1D5F] ${
        viewMode === 'compare' ? 'cursor-ew-resize touch-none' : 'cursor-default'
      } ${className}`}
    >
      {/* Base Layer: Flavor-Matched Image (Right / After) */}
      {matchedError ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#EFECE8] p-6 text-center text-[#635B57]">
          <ImageOff className="h-7 w-7 opacity-60" aria-hidden="true" />
          <p className="text-sm font-medium">{alt} (ajustada)</p>
        </div>
      ) : (
        <img
          src={matchedSrc}
          alt={`${alt} con sabor ajustado`}
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setMatchedError(true)}
          className="h-full w-full object-cover"
        />
      )}

      {/* Overlay Layer: Original Image (Left / Before), clipped smoothly */}
      {effectiveSplit > 0 && (
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            clipPath: `inset(0 ${100 - effectiveSplit}% 0 0)`,
          }}
        >
          {originalError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#E8E3DC] p-6 text-center text-[#635B57]">
              <ImageOff className="h-7 w-7 opacity-60" aria-hidden="true" />
              <p className="text-sm font-medium">{alt} (original)</p>
            </div>
          ) : (
            <img
              src={originalSrc}
              alt={`${alt} original`}
              referrerPolicy="no-referrer"
              draggable={false}
              onError={() => setOriginalError(true)}
              className="h-full w-full object-cover"
            />
          )}
        </div>
      )}

      {/* Measured subtle corner labels with high-contrast scrim */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/65 via-black/25 to-transparent px-4 pb-3.5 pt-10 text-xs font-medium text-white">
        <span
          className={`transition-opacity duration-150 ${
            viewMode === 'matched' ? 'opacity-0' : 'opacity-100'
          }`}
        >
          Antes · Original
        </span>
        <span
          className={`transition-opacity duration-150 ${
            viewMode === 'original' ? 'opacity-0' : 'opacity-100'
          }`}
        >
          Después · Sabor real
        </span>
      </div>

      {/* Divider line & handle */}
      {viewMode === 'compare' && (
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
          style={{ left: `${effectiveSplit}%` }}
        >
          <div
            className={`absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-[#1A1716] shadow-md transition-transform duration-150 ${
              isDragging ? 'scale-105' : 'scale-100'
            }`}
          >
            <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>
      )}
    </div>
  );
}
