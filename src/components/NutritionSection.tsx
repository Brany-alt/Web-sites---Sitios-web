import { useEffect, useState } from 'react';
import { Check, Download, Expand, ImageOff, X } from 'lucide-react';
import { BRAND_INFO, NUTRITION_LABEL_SRC } from '../data/cakes';
import { downloadImageFile } from '../utils/downloadImage';

type ServingView = 'portion' | 'full' | 'per100';

interface NutritionMetric {
  label: string;
  portion: string;
  full: string;
  per100: string;
  isSubItem?: boolean;
}

const NUTRITION_METRICS: NutritionMetric[] = [
  { label: 'Calorías', portion: '110 kcal', full: '220 kcal', per100: '315 kcal' },
  { label: 'Grasa Total', portion: '4,5 g', full: '9,0 g', per100: '12,8 g' },
  { label: 'Grasa Saturada', portion: '0,7 g', full: '1,4 g', per100: '2,1 g', isSubItem: true },
  { label: 'Grasa Trans', portion: '0 mg', full: '0 mg', per100: '0 mg', isSubItem: true },
  { label: 'Carbohidratos Totales', portion: '15,9 g', full: '31,8 g', per100: '45,5 g' },
  { label: 'Fibra Dietaria', portion: '0,5 g', full: '1,0 g', per100: '1,5 g', isSubItem: true },
  { label: 'Azúcares Totales', portion: '8,3 g', full: '16,6 g', per100: '23,8 g', isSubItem: true },
  { label: 'Azúcares Añadidos', portion: '7,5 g', full: '15,0 g', per100: '21,4 g', isSubItem: true },
  { label: 'Proteína', portion: '1,6 g', full: '3,2 g', per100: '4,7 g' },
  { label: 'Sodio', portion: '104 mg', full: '208 mg', per100: '298 mg' },
];

const INGREDIENTS_TEXT =
  'Harina de trigo fortificada (gluten), azúcar blanca, pulpa de banano (o fruta según sabor: zanahoria, naranja, coco, uvas pasas, etc.), huevos, mantequilla, agua, polvo de hornear, bicarbonato de sodio, nueces (o frutos secos según sabor), sal y canela.';

export function NutritionSection() {
  const [servingView, setServingView] = useState<ServingView>('portion');
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!isZoomOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsZoomOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isZoomOpen]);

  const handleDownloadLabel = async () => {
    try {
      setIsDownloading(true);
      await downloadImageFile(
        NUTRITION_LABEL_SRC,
        'Rubi_Informacion_Nutricional_70g.jpg',
      );
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 2400);
    } catch {
      const link = document.createElement('a');
      link.href = NUTRITION_LABEL_SRC;
      link.download = 'Rubi_Informacion_Nutricional_70g.jpg';
      link.click();
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section
      id="nutricion"
      className="mx-auto max-w-6xl border-t border-[#E6E3DF] px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#635B57] tabular-nums">
            Etiqueta nutricional · Tamaño de porción: 1/2 unidad (35 g) · Porciones por envase: 2
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#1A1716] sm:text-3xl text-balance">
            Información nutricional e ingredientes
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#524B47] sm:text-[15px]">
            Transparencia total en cada empaque individual sellado de 70 g (aprox.), elaborado sin
            conservantes artificiales y con 0 mg de grasa trans.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsZoomOpen(true)}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DCD8D3] bg-white px-4 py-2 text-xs font-medium text-[#1A1716] whitespace-nowrap transition-colors hover:bg-[#F4F3F1] focus-visible:outline-2 focus-visible:outline-[#7C1D5F]"
          >
            <Expand className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Ampliar etiqueta</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadLabel}
            disabled={isDownloading}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#1A1716] px-4 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-[#332E2C] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-[#7C1D5F]"
          >
            {downloaded ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Etiqueta guardada</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{isDownloading ? 'Guardando…' : 'Descargar etiqueta'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Official Nutritional Label Image Showcase */}
      <div className="mt-8 overflow-hidden rounded-xl border border-[#E6E3DF] bg-white p-3 sm:p-5">
        <button
          type="button"
          onClick={() => setIsZoomOpen(true)}
          aria-label="Ampliar etiqueta de información nutricional"
          className="group block w-full overflow-hidden rounded-lg bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C1D5F]"
        >
          {imgError ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-2 rounded-lg bg-[#F4F3F1] p-8 text-[#635B57]">
              <ImageOff className="h-7 w-7 opacity-60" aria-hidden="true" />
              <p className="text-sm font-medium">Etiqueta de Información Nutricional</p>
            </div>
          ) : (
            <img
              src={NUTRITION_LABEL_SRC}
              alt="Etiqueta oficial de Información Nutricional e Ingredientes de Rubi Pasteles y Cupcakes"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="mx-auto w-full max-w-5xl rounded-lg object-contain transition-transform duration-200 group-hover:scale-[1.005]"
            />
          )}
        </button>
      </div>

      {/* Structured Complementary Details: Serving Reference + Ingredients, Allergens & Relevant Data */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Interactive Serving Lookup */}
        <div className="flex flex-col justify-between rounded-xl border border-[#E6E3DF] bg-white p-6 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#1A1716]">
                  Valores por porción
                </h3>
                <p className="text-xs text-[#635B57]">
                  Consulta rápida según tu porción de consumo
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Seleccionar referencia nutricional"
                className="inline-flex rounded-lg bg-[#EFECE8] p-1"
              >
                {(
                  [
                    { id: 'portion', label: 'Porción (35 g)' },
                    { id: 'full', label: 'Envase (70 g)' },
                    { id: 'per100', label: '100 g' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={servingView === tab.id}
                    onClick={() => setServingView(tab.id)}
                    className={`min-h-8 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                      servingView === tab.id
                        ? 'bg-white text-[#1A1716] shadow-xs'
                        : 'text-[#635B57] hover:text-[#1A1716]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <dl className="mt-5 divide-y divide-[#EFECE8] border-y border-[#EFECE8] text-sm">
              {NUTRITION_METRICS.map((metric) => {
                const value =
                  servingView === 'portion'
                    ? metric.portion
                    : servingView === 'full'
                      ? metric.full
                      : metric.per100;
                return (
                  <div
                    key={metric.label}
                    className="flex items-center justify-between gap-4 py-2.5"
                  >
                    <dt
                      className={
                        metric.isSubItem
                          ? 'pl-4 text-[#635B57]'
                          : 'font-semibold text-[#1A1716]'
                      }
                    >
                      {metric.label}
                    </dt>
                    <dd
                      className={`tabular-nums whitespace-nowrap ${
                        metric.isSubItem
                          ? 'text-[#524B47]'
                          : 'font-semibold text-[#1A1716]'
                      }`}
                    >
                      {value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>

          <p className="mt-4 text-xs text-[#635B57] tabular-nums">
            Tamaño de porción: 1/2 unidad (35 g) · Porciones por envase: 2 (peso neto aprox. 70 g).
          </p>
        </div>

        {/* Right: Ingredients, Allergens & Relevant Product Data */}
        <div className="flex flex-col justify-between gap-6 rounded-xl border border-[#E6E3DF] bg-[#F4F3F1] p-6 lg:col-span-6">
          <div className="space-y-5">
            <div>
              <p className="text-xs font-medium text-[#635B57]">Composición base</p>
              <h3 className="mt-1 font-display text-lg font-semibold text-[#1A1716]">
                Ingredientes
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A433F]">{INGREDIENTS_TEXT}</p>
            </div>

            {/* Allergen Statement matching the official label */}
            <div className="rounded-lg border border-[#E9D8A6] bg-[#FEF8E7] p-4 text-sm text-[#1A1716]">
              <p className="font-semibold">CONTIENE: Trigo (gluten), huevo, nueces.</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4A433F]">
                Elaborado en planta donde se procesan frutos secos (nueces, almendras) y frutas.
              </p>
            </div>

            {/* Additional Relevant Product Info */}
            <div>
              <p className="text-xs font-medium text-[#635B57]">Otros datos relevantes</p>
              <dl className="mt-2 divide-y divide-[#E6E3DF] border-y border-[#E6E3DF] text-sm">
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[#635B57]">Conservantes artificiales</dt>
                  <dd className="font-medium text-[#1A1716] text-right">
                    Libre de conservantes artificiales
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[#635B57]">Grasa trans</dt>
                  <dd className="font-medium text-[#1A1716] tabular-nums">0 mg por porción</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[#635B57]">Presentación</dt>
                  <dd className="font-medium text-[#1A1716] tabular-nums text-right">
                    Empaque individual sellado · 70 g aprox.
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 py-2.5">
                  <dt className="shrink-0 text-[#635B57]">Conservación</dt>
                  <dd className="text-right text-xs leading-relaxed text-[#4A433F]">
                    {BRAND_INFO.conservation}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <p className="text-xs text-[#635B57]">
            {BRAND_INFO.name} · {BRAND_INFO.instagram} · {BRAND_INFO.city}
          </p>
        </div>
      </div>

      {/* Lightbox Zoom for Official Label */}
      {isZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Etiqueta oficial de información nutricional"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141110]/90 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E6E3DF] px-5 py-4">
              <div>
                <p className="text-xs text-[#635B57]">
                  Porción 35 g (1/2 unidad) · 2 porciones por envase
                </p>
                <h3 className="font-display text-lg font-semibold text-[#1A1716]">
                  Etiqueta de Información Nutricional
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleDownloadLabel}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#7C1D5F] px-4 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-[#64154B]"
                >
                  <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Descargar</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(false)}
                  aria-label="Cerrar etiqueta"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6E3DF] bg-white text-[#1A1716] transition-colors hover:bg-[#F4F3F1]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="overflow-auto bg-white p-4 sm:p-6">
              <img
                src={NUTRITION_LABEL_SRC}
                alt="Etiqueta de información nutricional ampliada"
                referrerPolicy="no-referrer"
                className="mx-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
