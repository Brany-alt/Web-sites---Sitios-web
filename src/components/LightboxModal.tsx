import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react';
import {
  AMBASSADOR_DIRECT_TIERS,
  BRAND_INFO,
  CakeFlavor,
  WHOLESALE_TIERS,
  formatCOP,
} from '../data/cakes';
import { BeforeAfterSlider, CompareViewMode } from './BeforeAfterSlider';

interface LightboxModalProps {
  cakes: CakeFlavor[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
  onDownload: (cake: CakeFlavor) => void;
}

export function LightboxModal({
  cakes,
  activeIndex,
  onClose,
  onSelectIndex,
  onDownload,
}: LightboxModalProps) {
  const [viewMode, setViewMode] = useState<CompareViewMode>('matched');
  const [sliderPos, setSliderPos] = useState(50);

  const isOpen = activeIndex !== null;
  const activeCake = activeIndex !== null ? cakes[activeIndex] : null;
  const minWholesalePrice = WHOLESALE_TIERS[WHOLESALE_TIERS.length - 1].unitPrice;
  const minAmbassadorPrice =
    AMBASSADOR_DIRECT_TIERS[AMBASSADOR_DIRECT_TIERS.length - 1].finalPrice;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && viewMode !== 'compare') {
        onSelectIndex((activeIndex - 1 + cakes.length) % cakes.length);
      } else if (e.key === 'ArrowRight' && viewMode !== 'compare') {
        onSelectIndex((activeIndex + 1) % cakes.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, cakes.length, onClose, onSelectIndex, viewMode]);

  if (!isOpen || !activeCake || activeIndex === null) return null;

  const handlePrev = () => {
    onSelectIndex((activeIndex - 1 + cakes.length) % cakes.length);
  };

  const handleNext = () => {
    onSelectIndex((activeIndex + 1) % cakes.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Vista detallada de ${activeCake.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141110]/90 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#FAFAFA] text-[#1A1716] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E6E3DF] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-xs text-[#635B57] tabular-nums">
              {activeCake.index} / 0{cakes.length} · {activeCake.labelColor} · {activeCake.weight}
            </p>
            <h3 className="truncate font-display text-lg font-semibold text-[#1A1716] sm:text-xl">
              {activeCake.name}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Sabor anterior"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6E3DF] bg-white text-[#1A1716] transition-colors hover:bg-[#F4F3F1] focus-visible:outline-2 focus-visible:outline-[#7C1D5F]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Siguiente sabor"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6E3DF] bg-white text-[#1A1716] transition-colors hover:bg-[#F4F3F1] focus-visible:outline-2 focus-visible:outline-[#7C1D5F]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar vista detallada"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6E3DF] bg-white text-[#1A1716] transition-colors hover:bg-[#F4F3F1] focus-visible:outline-2 focus-visible:outline-[#7C1D5F]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="grid flex-1 grid-cols-1 gap-6 overflow-y-auto p-5 sm:p-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <BeforeAfterSlider
              originalSrc={activeCake.originalSrc}
              matchedSrc={activeCake.matchedSrc}
              alt={activeCake.name}
              viewMode={viewMode}
              position={sliderPos}
              onPositionChange={setSliderPos}
            />
          </div>

          <div className="flex flex-col gap-5 md:col-span-5">
            <div>
              <p className="text-xs font-medium text-[#635B57]">Modo de vista</p>
              <div className="mt-2 inline-flex w-full rounded-lg bg-[#EFECE8] p-1">
                {(
                  [
                    { id: 'matched', label: 'Foto oficial' },
                    { id: 'compare', label: 'Comparar' },
                    { id: 'original', label: 'Anterior' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setViewMode(tab.id)}
                    className={`flex-1 rounded-md px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                      viewMode === tab.id
                        ? 'bg-white text-[#1A1716] shadow-xs'
                        : 'text-[#635B57] hover:text-[#1A1716]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t border-[#E6E3DF] pt-4 text-sm">
              <p className="leading-relaxed text-[#4A433F]">{activeCake.description}</p>
              <p className="text-xs leading-relaxed text-[#635B57]">
                <span className="font-medium text-[#1A1716]">Ideal para:</span>{' '}
                {activeCake.idealFor}
              </p>
              <dl className="divide-y divide-[#EFECE8] border-y border-[#EFECE8]">
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#635B57]">Precio al público (PVP)</dt>
                  <dd className="font-semibold text-[#1A1716] tabular-nums">
                    {formatCOP(activeCake.retailPrice)} COP
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#635B57]">Mayoristas B2B desde</dt>
                  <dd className="font-semibold text-[#7C1D5F] tabular-nums">
                    {formatCOP(minWholesalePrice)} COP
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#635B57]">Embajadores desde</dt>
                  <dd className="font-semibold text-[#1A1716] tabular-nums">
                    {formatCOP(minAmbassadorPrice)} COP
                  </dd>
                </div>
              </dl>
              <p className="text-xs leading-relaxed text-[#635B57]">{BRAND_INFO.conservation}</p>
            </div>

            <button
              type="button"
              onClick={() => onDownload(activeCake)}
              className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#7C1D5F] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#64154B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C1D5F]"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Descargar foto oficial</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
