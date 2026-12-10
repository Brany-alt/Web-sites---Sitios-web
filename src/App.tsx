import { useState } from 'react';
import {
  Check,
  Download,
  Expand,
  FileCode2,
  FileText,
  ImageOff,
  SlidersHorizontal,
} from 'lucide-react';
import {
  AMBASSADOR_DIRECT_TIERS,
  BRAND_INFO,
  CAKE_FLAVORS,
  CakeFlavor,
  PORTFOLIO_PDF_SRC,
  SUGGESTED_RETAIL_PRICE,
  WHOLESALE_TIERS,
  formatCOP,
} from './data/cakes';
import { BeforeAfterSlider, CompareViewMode } from './components/BeforeAfterSlider';
import { LightboxModal } from './components/LightboxModal';
import { NutritionSection } from './components/NutritionSection';
import { SalesPlanSection } from './components/SalesPlanSection';
import { downloadImageFile } from './utils/downloadImage';

export default function App() {
  const [selectedId, setSelectedId] = useState<string>(CAKE_FLAVORS[0].id);
  const [heroViewMode, setHeroViewMode] = useState<CompareViewMode>('matched');
  const [sliderPosition, setSliderPosition] = useState<number>(48);
  const [galleryMode, setGalleryMode] = useState<'matched' | 'original'>('matched');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [isDownloadingAll, setIsDownloadingAll] = useState(false);
  const [downloadAllDone, setDownloadAllDone] = useState(false);
  const [isDownloadingHtml, setIsDownloadingHtml] = useState(false);
  const [htmlDownloadDone, setHtmlDownloadDone] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const selectedIndex = CAKE_FLAVORS.findIndex((c) => c.id === selectedId);
  const activeCake = CAKE_FLAVORS[selectedIndex >= 0 ? selectedIndex : 0];
  const minWholesalePrice = WHOLESALE_TIERS[WHOLESALE_TIERS.length - 1].unitPrice;
  const minAmbassadorPrice =
    AMBASSADOR_DIRECT_TIERS[AMBASSADOR_DIRECT_TIERS.length - 1].finalPrice;

  const handleDownloadSingle = async (cake: CakeFlavor) => {
    try {
      setDownloadingId(cake.id);
      await downloadImageFile(cake.matchedSrc, cake.downloadName);
      setDownloadedId(cake.id);
      window.setTimeout(() => {
        setDownloadedId((curr) => (curr === cake.id ? null : curr));
      }, 2200);
    } catch {
      const link = document.createElement('a');
      link.href = cake.matchedSrc;
      link.download = cake.downloadName;
      link.click();
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDownloadAll = async () => {
    if (isDownloadingAll) return;
    setIsDownloadingAll(true);
    setDownloadAllDone(false);
    try {
      for (const cake of CAKE_FLAVORS) {
        await downloadImageFile(cake.matchedSrc, cake.downloadName);
        await new Promise((resolve) => window.setTimeout(resolve, 260));
      }
      setDownloadAllDone(true);
      window.setTimeout(() => setDownloadAllDone(false), 3000);
    } finally {
      setIsDownloadingAll(false);
    }
  };

  const handleDownloadStandaloneHtml = async () => {
    if (isDownloadingHtml) return;
    setIsDownloadingHtml(true);
    try {
      await downloadImageFile(
        '/Rubi_Portafolio_Comercial.html',
        'Rubi_Portafolio_Comercial.html',
      );
      setHtmlDownloadDone(true);
      window.setTimeout(() => setHtmlDownloadDone(false), 3000);
    } catch {
      const link = document.createElement('a');
      link.href = '/Rubi_Portafolio_Comercial.html';
      link.download = 'Rubi_Portafolio_Comercial.html';
      link.click();
    } finally {
      setIsDownloadingHtml(false);
    }
  };

  const handleInspectInHero = (cakeId: string) => {
    setSelectedId(cakeId);
    setHeroViewMode('compare');
    setSliderPosition(48);
    const heroEl = document.getElementById('sabores');
    heroEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#1A1716]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-[#E6E3DF] bg-[#FAFAFA]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#sabores"
            className="font-display text-lg font-semibold tracking-tight text-[#1A1716] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C1D5F]"
          >
            Rubi Pasteles y Cupcakes
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Secciones principales"
            className="hidden items-center gap-7 text-sm font-medium text-[#635B57] md:flex"
          >
            <a
              href="#sabores"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1A1716] hover:underline underline-offset-4"
            >
              Catálogo
            </a>
            <a
              href="#galeria"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1A1716] hover:underline underline-offset-4"
            >
              Galería
            </a>
            <a
              href="#nutricion"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1A1716] hover:underline underline-offset-4"
            >
              Nutrición
            </a>
            <a
              href="#mayoristas"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1A1716] hover:underline underline-offset-4"
            >
              Mayoristas
            </a>
            <a
              href="#embajadores"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#1A1716] hover:underline underline-offset-4"
            >
              Embajadores
            </a>
          </nav>

          {/* Zone 3: Single primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadStandaloneHtml}
              disabled={isDownloadingHtml}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#7C1D5F] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#64154B] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C1D5F]"
            >
              {htmlDownloadDone ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>HTML descargado</span>
                </>
              ) : (
                <>
                  <FileCode2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{isDownloadingHtml ? 'Preparando…' : 'Descargar página HTML'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Section 1: Hero Catalog & Showcase */}
        <section
          id="sabores"
          className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
        >
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-medium text-[#635B57]">
              {BRAND_INFO.line} · &ldquo;{BRAND_INFO.tagline}&rdquo; · {BRAND_INFO.city}
            </p>
            <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.12] tracking-tight text-[#1A1716] text-balance">
              Portafolio Comercial — Rubi Pasteles y Cupcakes
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#524B47]">{BRAND_INFO.intro}</p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left Column: High-Res Product & Comparison Canvas */}
            <div className="flex flex-col gap-3 lg:col-span-6">
              <BeforeAfterSlider
                originalSrc={activeCake.originalSrc}
                matchedSrc={activeCake.matchedSrc}
                alt={activeCake.name}
                viewMode={heroViewMode}
                position={sliderPosition}
                onPositionChange={setSliderPosition}
              />

              {/* Compact view mode toolbar beneath canvas */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Modo de vista de la fotografía"
                  className="inline-flex items-center gap-1 rounded-lg bg-[#EFECE8] p-1"
                >
                  {(
                    [
                      { id: 'matched', label: 'Foto oficial' },
                      { id: 'compare', label: 'Comparar' },
                      { id: 'original', label: 'Anterior' },
                    ] as const
                  ).map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={heroViewMode === mode.id}
                      onClick={() => setHeroViewMode(mode.id)}
                      className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        heroViewMode === mode.id
                          ? 'bg-white text-[#1A1716] shadow-xs'
                          : 'text-[#635B57] hover:text-[#1A1716]'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>

                {heroViewMode === 'compare' && (
                  <p className="text-xs text-[#635B57] tabular-nums">
                    Desliza el divisor · {Math.round(sliderPosition)}% anterior
                  </p>
                )}
              </div>
            </div>

            {/* Right Column: Contiguous Product & Commercial Panel */}
            <div className="flex flex-col justify-between rounded-xl border border-[#E6E3DF] bg-white p-6 sm:p-8 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#635B57] tabular-nums">
                  <span>
                    {activeCake.index} / 05 · {activeCake.labelColor} · {activeCake.weight}
                  </span>
                  <span className="font-semibold text-[#1A1716]">
                    Precio al público: {formatCOP(SUGGESTED_RETAIL_PRICE)} COP
                  </span>
                </div>

                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#1A1716] sm:text-3xl">
                  {activeCake.name}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#4A433F] sm:text-[15px]">
                  {activeCake.description}
                </p>

                <p className="mt-2.5 text-sm leading-relaxed text-[#524B47]">
                  <span className="font-semibold text-[#1A1716]">Ideal para:</span>{' '}
                  {activeCake.idealFor}
                </p>

                {/* Clean hairline-separated official price summary */}
                <dl className="mt-5 divide-y divide-[#EFECE8] border-y border-[#EFECE8] text-sm">
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-[#635B57]">Plan Mayorista (B2B)</dt>
                    <dd className="font-semibold text-[#7C1D5F] tabular-nums whitespace-nowrap">
                      Desde {formatCOP(minWholesalePrice)} COP / ud
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-[#635B57]">Embajadores (Compra Directa)</dt>
                    <dd className="font-semibold text-[#1A1716] tabular-nums whitespace-nowrap">
                      Desde {formatCOP(minAmbassadorPrice)} COP / ud
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-[#635B57]">Código Referidos (desde 5 uds)</dt>
                    <dd className="font-medium text-[#1A1716] tabular-nums whitespace-nowrap">
                      Desde $3.500 COP / ud (-$200 a -$500)
                    </dd>
                  </div>
                </dl>

                {/* 5-Flavor Thumbnail Switcher */}
                <div className="mt-5">
                  <p className="text-xs font-medium text-[#635B57]">
                    Seleccionar sabor del catálogo
                  </p>
                  <div className="mt-2.5 grid grid-cols-5 gap-2.5">
                    {CAKE_FLAVORS.map((cake) => {
                      const isActive = cake.id === activeCake.id;
                      return (
                        <button
                          key={cake.id}
                          type="button"
                          onClick={() => setSelectedId(cake.id)}
                          aria-label={`Ver ${cake.name}`}
                          aria-pressed={isActive}
                          className={`group flex flex-col items-center gap-1.5 rounded-lg p-1 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#7C1D5F] ${
                            isActive
                              ? 'bg-[#7C1D5F]/8 ring-2 ring-[#7C1D5F]'
                              : 'hover:bg-[#F4F3F1]'
                          }`}
                        >
                          <div className="aspect-square w-full overflow-hidden rounded-md bg-[#EAE5DF]">
                            <img
                              src={cake.matchedSrc}
                              alt={cake.shortName}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                            />
                          </div>
                          <span
                            className={`w-full truncate text-center text-[11px] font-medium ${
                              isActive ? 'text-[#7C1D5F]' : 'text-[#524B47]'
                            }`}
                          >
                            {cake.shortName}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Action Row */}
              <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleDownloadSingle(activeCake)}
                  disabled={downloadingId === activeCake.id}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#7C1D5F] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#64154B] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C1D5F]"
                >
                  {downloadedId === activeCake.id ? (
                    <>
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Foto descargada</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {downloadingId === activeCake.id
                          ? 'Guardando…'
                          : 'Descargar foto oficial'}
                      </span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(selectedIndex >= 0 ? selectedIndex : 0)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#DCD8D3] bg-white px-4 py-2.5 text-sm font-medium text-[#1A1716] whitespace-nowrap transition-colors hover:bg-[#F4F3F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C1D5F]"
                >
                  <Expand className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Ampliar</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Full 5-Flavor Product Gallery (Sección 1: Catálogo para Clientes) */}
        <section
          id="galeria"
          className="border-t border-[#E6E3DF] bg-[#F4F3F1]/60 py-14 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium text-[#635B57] tabular-nums">
                  Sección 1 · Consumo directo · Precio al público: $4.000 COP por unidad (70 g aprox.)
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#1A1716] sm:text-3xl">
                  Catálogo para clientes
                </h2>
              </div>

              {/* Global Before/After Toggle */}
              <div
                role="tablist"
                aria-label="Cambiar versión de toda la galería"
                className="inline-flex self-start rounded-lg bg-[#E8E5E0] p-1 sm:self-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={galleryMode === 'matched'}
                  onClick={() => setGalleryMode('matched')}
                  className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    galleryMode === 'matched'
                      ? 'bg-white text-[#1A1716] shadow-xs'
                      : 'text-[#635B57] hover:text-[#1A1716]'
                  }`}
                >
                  Fotos oficiales
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={galleryMode === 'original'}
                  onClick={() => setGalleryMode('original')}
                  className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    galleryMode === 'original'
                      ? 'bg-white text-[#1A1716] shadow-xs'
                      : 'text-[#635B57] hover:text-[#1A1716]'
                  }`}
                >
                  Anteriores
                </button>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {CAKE_FLAVORS.map((cake, idx) => {
                const imgSrc =
                  galleryMode === 'matched' ? cake.matchedSrc : cake.originalSrc;
                const imgKey = `${cake.id}-${galleryMode}`;
                const hasError = brokenImages[imgKey];

                return (
                  <article
                    key={cake.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#E6E3DF] bg-white transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Ampliar ${cake.name}`}
                      className="relative aspect-square w-full overflow-hidden bg-[#EAE5DF] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#7C1D5F]"
                    >
                      {hasError ? (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-[#635B57]">
                          <ImageOff className="h-7 w-7 opacity-60" aria-hidden="true" />
                          <span className="text-xs font-medium">{cake.name}</span>
                        </div>
                      ) : (
                        <img
                          src={imgSrc}
                          alt={
                            galleryMode === 'matched'
                              ? `${cake.name} fotografía oficial`
                              : `${cake.name} fotografía anterior`
                          }
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [imgKey]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      )}
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-xs text-[#635B57] tabular-nums">
                          {cake.index} · {cake.labelColor} · {formatCOP(cake.retailPrice)} COP
                        </p>
                        <h3 className="mt-1 font-display text-lg font-semibold text-[#1A1716]">
                          {cake.name}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#524B47]">
                          {cake.description}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[#635B57]">
                          <span className="font-medium text-[#1A1716]">Ideal para:</span>{' '}
                          {cake.idealFor}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center gap-2.5 border-t border-[#EFECE8] pt-4">
                        <button
                          type="button"
                          onClick={() => handleInspectInHero(cake.id)}
                          className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#DCD8D3] bg-white px-3 py-2 text-xs font-medium text-[#1A1716] whitespace-nowrap transition-colors hover:bg-[#F4F3F1] focus-visible:outline-2 focus-visible:outline-[#7C1D5F]"
                        >
                          <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Comparar</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownloadSingle(cake)}
                          disabled={downloadingId === cake.id}
                          className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#1A1716] px-3 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-[#332E2C] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-[#7C1D5F]"
                        >
                          {downloadedId === cake.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>Guardada</span>
                            </>
                          ) : (
                            <>
                              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>Descargar</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="mt-8 text-xs leading-relaxed text-[#524B47]">
              <span className="font-semibold text-[#1A1716]">
                Recomendaciones de conservación:
              </span>{' '}
              {BRAND_INFO.conservation}
            </p>
          </div>
        </section>

        {/* Nutritional Label, Ingredients & Relevant Data */}
        <NutritionSection />

        {/* Sections 2 & 3 from PDF: Plan Mayorista B2B & Programa de Embajadores de Marca */}
        <SalesPlanSection />
      </main>

      {/* Quiet Commercial Contact Footer */}
      <footer className="border-t border-[#E6E3DF] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="text-sm text-[#635B57]">
            <span className="font-display font-semibold text-[#1A1716]">
              {BRAND_INFO.name}
            </span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>Instagram: {BRAND_INFO.instagram}</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>{BRAND_INFO.city}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadStandaloneHtml}
              disabled={isDownloadingHtml}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#7C1D5F] px-4 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-[#64154B] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-[#7C1D5F]"
            >
              {htmlDownloadDone ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>HTML descargado</span>
                </>
              ) : (
                <>
                  <FileCode2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Descargar página HTML</span>
                </>
              )}
            </button>
            <a
              href="/Rubi_GitHub_Pages.zip"
              download="Rubi_GitHub_Pages.zip"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DCD8D3] bg-[#FAFAFA] px-4 py-2 text-xs font-medium text-[#1A1716] whitespace-nowrap transition-colors hover:bg-[#F4F3F1] focus-visible:outline-2 focus-visible:outline-[#7C1D5F]"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Descargar ZIP para GitHub</span>
            </a>
            <a
              href={PORTFOLIO_PDF_SRC}
              download="Portafolio_Comercial_2026_Rubi_Pasteles_y_Cupcakes.pdf"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DCD8D3] bg-[#FAFAFA] px-4 py-2 text-xs font-medium text-[#1A1716] whitespace-nowrap transition-colors hover:bg-[#F4F3F1] focus-visible:outline-2 focus-visible:outline-[#7C1D5F]"
            >
              <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Descargar Portafolio PDF</span>
            </a>
            <button
              type="button"
              onClick={handleDownloadAll}
              disabled={isDownloadingAll}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#1A1716] px-4 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-[#332E2C] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-[#7C1D5F]"
            >
              {downloadAllDone ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>5 fotos guardadas</span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {isDownloadingAll
                      ? 'Descargando colección…'
                      : 'Descargar las 5 fotos (JPG)'}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      <LightboxModal
        cakes={CAKE_FLAVORS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
        onDownload={handleDownloadSingle}
      />
    </div>
  );
}
