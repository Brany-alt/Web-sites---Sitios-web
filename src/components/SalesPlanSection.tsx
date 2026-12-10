import { useMemo, useState } from 'react';
import { Check, Copy, Minus, Plus } from 'lucide-react';
import {
  AMBASSADOR_DIRECT_INTRO,
  AMBASSADOR_DIRECT_TIERS,
  AMBASSADOR_INTRO,
  AMBASSADOR_REFERRAL_INFO,
  AMBASSADOR_REFERRAL_TIERS,
  CAKE_FLAVORS,
  SUGGESTED_RETAIL_PRICE,
  WHOLESALE_FINANCIAL_NOTE,
  WHOLESALE_INTRO,
  WHOLESALE_TIERS,
  formatCOP,
} from '../data/cakes';

function getWholesaleTier(units: number) {
  if (units >= 200) return WHOLESALE_TIERS[3];
  if (units >= 120) return WHOLESALE_TIERS[2];
  if (units >= 60) return WHOLESALE_TIERS[1];
  return WHOLESALE_TIERS[0];
}

function getAmbassadorDirectTier(units: number) {
  if (units >= 200) return AMBASSADOR_DIRECT_TIERS[3];
  if (units >= 120) return AMBASSADOR_DIRECT_TIERS[2];
  if (units >= 60) return AMBASSADOR_DIRECT_TIERS[1];
  return AMBASSADOR_DIRECT_TIERS[0];
}

function getAmbassadorReferralTier(units: number) {
  if (units >= 201) return AMBASSADOR_REFERRAL_TIERS[3];
  if (units >= 121) return AMBASSADOR_REFERRAL_TIERS[2];
  if (units >= 60) return AMBASSADOR_REFERRAL_TIERS[1];
  return AMBASSADOR_REFERRAL_TIERS[0];
}

export function SalesPlanSection() {
  // Wholesale calculator state (default: balanced 60-unit order across 5 flavors)
  const [quantities, setQuantities] = useState<Record<string, number>>(() => ({
    'banano-nueces': 12,
    zanahoria: 12,
    'naranja-amapola': 12,
    coco: 12,
    'negra-envinada': 12,
  }));
  const [wholesaleCopied, setWholesaleCopied] = useState(false);

  // Ambassador calculator state
  const [ambassadorMode, setAmbassadorMode] = useState<'direct' | 'referral'>('direct');
  const [ambassadorDirectUnits, setAmbassadorDirectUnits] = useState<number>(60);
  const [ambassadorReferralUnits, setAmbassadorReferralUnits] = useState<number>(25);
  const [ambassadorCopied, setAmbassadorCopied] = useState(false);

  // Wholesale calculations strictly using official PVP $4.000 COP and official tiers
  const totalWholesaleUnits = useMemo(
    () => Object.values(quantities).reduce((sum, qty) => sum + qty, 0),
    [quantities],
  );

  const activeWholesaleTier = getWholesaleTier(totalWholesaleUnits);
  const meetsWholesaleMin = totalWholesaleUnits >= WHOLESALE_TIERS[0].minUnits;
  const wholesaleUnitPrice = meetsWholesaleMin
    ? activeWholesaleTier.unitPrice
    : SUGGESTED_RETAIL_PRICE;
  const wholesaleUnitProfit = meetsWholesaleMin ? activeWholesaleTier.profitPerUnit : 0;
  const wholesaleInvestment = totalWholesaleUnits * wholesaleUnitPrice;
  const wholesaleRevenue = totalWholesaleUnits * SUGGESTED_RETAIL_PRICE;
  const wholesaleNetProfit = totalWholesaleUnits * wholesaleUnitProfit;
  const wholesaleMarginLabel = meetsWholesaleMin ? activeWholesaleTier.marginLabel : '0,0%';

  // Ambassador calculations strictly using official Modalidad A & B values
  const activeAmbassadorDirectTier = getAmbassadorDirectTier(ambassadorDirectUnits);
  const directTotalPayment = ambassadorDirectUnits * activeAmbassadorDirectTier.finalPrice;
  const directTotalSavings =
    ambassadorDirectUnits * activeAmbassadorDirectTier.discountPerUnit;

  const activeAmbassadorReferralTier = getAmbassadorReferralTier(ambassadorReferralUnits);
  const referralClientTotal =
    ambassadorReferralUnits * activeAmbassadorReferralTier.finalClientPrice;
  const referralTotalDiscount =
    ambassadorReferralUnits * activeAmbassadorReferralTier.discountPerUnit;

  const updateFlavorQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] ?? 0) + delta),
    }));
  };

  const applyWholesalePreset = (totalTarget: number) => {
    const perFlavor = Math.floor(totalTarget / CAKE_FLAVORS.length);
    const remainder = totalTarget % CAKE_FLAVORS.length;
    const next: Record<string, number> = {};
    CAKE_FLAVORS.forEach((cake, idx) => {
      next[cake.id] = perFlavor + (idx < remainder ? 1 : 0);
    });
    setQuantities(next);
  };

  const copyText = async (text: string, onSuccess: () => void) => {
    try {
      await navigator.clipboard.writeText(text);
      onSuccess();
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      onSuccess();
    }
  };

  const handleCopyWholesaleQuote = () => {
    const lines = CAKE_FLAVORS.filter((c) => (quantities[c.id] ?? 0) > 0).map(
      (c) => `- ${c.name}: ${quantities[c.id]} uds`,
    );
    const summary = [
      'Hola Rubi Pasteles y Cupcakes, quiero cotizar un pedido mayorista (B2B):',
      ...lines,
      `Total: ${totalWholesaleUnits} unidades`,
      `Rango de pedido: ${meetsWholesaleMin ? activeWholesaleTier.rangeLabel : 'Menor a 20 unidades (precio al público)'}`,
      `Precio Mayorista / Unidad: ${formatCOP(wholesaleUnitPrice)} COP`,
      `Inversión total: ${formatCOP(wholesaleInvestment)} COP`,
      `Ganancia neta proyectada (PVP $4.000): ${formatCOP(wholesaleNetProfit)} COP (${wholesaleMarginLabel})`,
    ].join('\n');

    void copyText(summary, () => {
      setWholesaleCopied(true);
      window.setTimeout(() => setWholesaleCopied(false), 2500);
    });
  };

  const handleCopyAmbassadorMessage = () => {
    const summary =
      ambassadorMode === 'direct'
        ? [
            'Hola Rubi Pasteles y Cupcakes, quiero solicitar compra directa como Embajador de Marca (Modalidad B):',
            `Volumen: ${ambassadorDirectUnits} unidades (${activeAmbassadorDirectTier.volumeLabel})`,
            `Precio Final Embajador: ${formatCOP(activeAmbassadorDirectTier.finalPrice)} COP / unidad`,
            `Descuento por unidad: ${formatCOP(activeAmbassadorDirectTier.discountPerUnit)} COP (${activeAmbassadorDirectTier.marginLabel})`,
            `Total a pagar: ${formatCOP(directTotalPayment)} COP`,
            `Ahorro / Margen frente a PVP ($4.000): ${formatCOP(directTotalSavings)} COP`,
          ].join('\n')
        : [
            'Hola Rubi Pasteles y Cupcakes, quiero unirme al Programa de Embajadores de Marca en Modalidad A (Código Personalizado de Referidos):',
            `Volumen del pedido referido: ${ambassadorReferralUnits} unidades (${activeAmbassadorReferralTier.rangeLabel})`,
            `Descuento por unidad: ${formatCOP(activeAmbassadorReferralTier.discountPerUnit)} COP (${activeAmbassadorReferralTier.discountPctLabel})`,
            `Precio final para el cliente: ${formatCOP(activeAmbassadorReferralTier.finalClientPrice)} COP / unidad`,
            `Total pedido cliente: ${formatCOP(referralClientTotal)} COP`,
            `Descuento total aplicado: ${formatCOP(referralTotalDiscount)} COP`,
          ].join('\n');

    void copyText(summary, () => {
      setAmbassadorCopied(true);
      window.setTimeout(() => setAmbassadorCopied(false), 2500);
    });
  };

  return (
    <>
      {/* SECCIÓN 2: PLAN MAYORISTA (PUNTOS DE VENTA B2B) */}
      <section
        id="mayoristas"
        className="mx-auto max-w-6xl border-t border-[#E6E3DF] px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#635B57]">
              Sección 2 · Puntos de venta B2B · Pesos colombianos (COP)
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#1A1716] sm:text-3xl text-balance">
              Plan Mayorista (Puntos de Venta B2B)
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#524B47] sm:text-[15px]">
              {WHOLESALE_INTRO}
            </p>
          </div>
          <p className="text-xs font-medium text-[#1A1716] tabular-nums whitespace-nowrap">
            Precio sugerido de venta al público (PVP): $4.000 COP / unidad
          </p>
        </div>

        {/* Exact Official Wholesale Pricing Table */}
        <div className="mt-8 overflow-x-auto border-y border-[#E6E3DF] bg-white">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#E6E3DF] text-xs font-medium text-[#635B57]">
                <th className="py-3.5 pl-4 pr-4 font-medium">Rango de Pedido</th>
                <th className="px-4 py-3.5 font-medium">Precio Mayorista / Unidad</th>
                <th className="px-4 py-3.5 font-medium">Ganancia / Unidad</th>
                <th className="px-4 py-3.5 font-medium">Margen de Ganancia (%)</th>
                <th className="px-4 py-3.5 font-medium">Inversión Total (Máx. del Rango)</th>
                <th className="py-3.5 pl-4 pr-4 text-right font-medium">
                  Ganancia Neta Total (Máx. del Rango)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE8]">
              {WHOLESALE_TIERS.map((tier) => {
                const isSelected = meetsWholesaleMin && activeWholesaleTier.id === tier.id;
                return (
                  <tr
                    key={tier.id}
                    className={`transition-colors ${
                      isSelected ? 'bg-[#7C1D5F]/[0.04]' : 'hover:bg-[#F4F3F1]/60'
                    }`}
                  >
                    <td className="py-4 pl-4 pr-4 font-semibold text-[#1A1716] whitespace-nowrap">
                      {tier.rangeLabel}
                      {isSelected && (
                        <span className="ml-2 text-xs font-medium text-[#7C1D5F]">
                          · Rango actual
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 font-semibold text-[#7C1D5F] tabular-nums whitespace-nowrap">
                      {formatCOP(tier.unitPrice)}
                    </td>
                    <td className="px-4 py-4 font-medium text-[#1A1716] tabular-nums whitespace-nowrap">
                      {formatCOP(tier.profitPerUnit)}
                    </td>
                    <td className="px-4 py-4 font-medium text-[#1A1716] tabular-nums whitespace-nowrap">
                      {tier.marginLabel}
                    </td>
                    <td className="px-4 py-4 text-[#524B47] tabular-nums whitespace-nowrap">
                      {tier.maxRangeInvestmentLabel}
                    </td>
                    <td className="py-4 pl-4 pr-4 text-right font-semibold text-[#1A1716] tabular-nums whitespace-nowrap">
                      {tier.maxRangeNetProfitLabel}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Exact Official Financial Note */}
        <p className="mt-4 max-w-4xl text-xs leading-relaxed text-[#524B47]">
          <span className="font-semibold text-[#1A1716]">Nota financiera:</span>{' '}
          {WHOLESALE_FINANCIAL_NOTE}
        </p>

        {/* Interactive Wholesale Order Calculator (strictly using official table values) */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Flavor Quantities Builder */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E6E3DF] bg-white p-6 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#1A1716]">
                    Calculadora de pedido mayorista
                  </h3>
                  <p className="text-xs text-[#635B57]">
                    Distribuye tus unidades entre los 5 sabores según las tarifas oficiales
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {[20, 60, 120, 200].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => applyWholesalePreset(preset)}
                      className={`min-h-9 rounded-md border px-3 py-1.5 text-xs font-medium tabular-nums whitespace-nowrap transition-colors ${
                        totalWholesaleUnits === preset
                          ? 'border-[#7C1D5F] bg-[#7C1D5F] text-white'
                          : 'border-[#DCD8D3] bg-[#FAFAFA] text-[#1A1716] hover:bg-[#F4F3F1]'
                      }`}
                    >
                      {preset} uds
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 divide-y divide-[#EFECE8] border-y border-[#EFECE8]">
                {CAKE_FLAVORS.map((cake) => {
                  const qty = quantities[cake.id] ?? 0;
                  return (
                    <div
                      key={cake.id}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <img
                          src={cake.matchedSrc}
                          alt={cake.shortName}
                          referrerPolicy="no-referrer"
                          className="h-10 w-10 shrink-0 rounded-md bg-[#EAE5DF] object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[#1A1716]">
                            {cake.name}
                          </p>
                          <p className="text-xs text-[#635B57] tabular-nums">
                            {cake.labelColor} · Subtotal {formatCOP(qty * wholesaleUnitPrice)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateFlavorQty(cake.id, -5)}
                          aria-label={`Restar 5 unidades de ${cake.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-md border border-[#DCD8D3] bg-white text-[#1A1716] transition-colors hover:bg-[#F4F3F1]"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-10 text-center text-sm font-semibold text-[#1A1716] tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateFlavorQty(cake.id, 5)}
                          aria-label={`Sumar 5 unidades de ${cake.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-md border border-[#DCD8D3] bg-white text-[#1A1716] transition-colors hover:bg-[#F4F3F1]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#635B57]">
              <span>Empaque individual sellado de 70 g (aprox.), sin conservantes artificiales.</span>
              <span className="tabular-nums">Total seleccionado: {totalWholesaleUnits} uds</span>
            </div>
          </div>

          {/* Right: Live Quote & Profitability Summary (official PVP $4.000) */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E6E3DF] bg-[#F4F3F1] p-6 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-[#635B57] tabular-nums">
                Resumen de pedido · {totalWholesaleUnits} unidades
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#1A1716]">
                {meetsWholesaleMin
                  ? activeWholesaleTier.rangeLabel
                  : 'Agrega mínimo 20 unidades'}
              </h3>

              {!meetsWholesaleMin && (
                <p className="mt-2 text-xs leading-relaxed text-[#7C1D5F]">
                  Faltan {WHOLESALE_TIERS[0].minUnits - totalWholesaleUnits} unidades para
                  activar el primer rango mayorista ({formatCOP(WHOLESALE_TIERS[0].unitPrice)}{' '}
                  COP / unidad).
                </p>
              )}

              <dl className="mt-5 divide-y divide-[#E6E3DF] border-y border-[#E6E3DF] text-sm">
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#635B57]">Precio Mayorista / Unidad</dt>
                  <dd className="font-semibold text-[#1A1716] tabular-nums">
                    {formatCOP(wholesaleUnitPrice)} COP
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#635B57]">PVP sugerido / Unidad</dt>
                  <dd className="text-[#1A1716] tabular-nums">
                    {formatCOP(SUGGESTED_RETAIL_PRICE)} COP
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#635B57]">Ganancia / Unidad</dt>
                  <dd className="font-medium text-[#1A1716] tabular-nums">
                    {formatCOP(wholesaleUnitProfit)} COP
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#635B57]">Inversión total</dt>
                  <dd className="font-semibold text-[#1A1716] tabular-nums">
                    {formatCOP(wholesaleInvestment)} COP
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[#635B57]">Venta proyectada (PVP)</dt>
                  <dd className="text-[#1A1716] tabular-nums">
                    {formatCOP(wholesaleRevenue)} COP
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="font-medium text-[#1A1716]">Ganancia neta total</dt>
                  <dd className="text-right tabular-nums">
                    <span className="block font-display text-xl font-semibold text-[#7C1D5F]">
                      {formatCOP(wholesaleNetProfit)} COP
                    </span>
                    <span className="text-xs text-[#635B57]">
                      Margen de ganancia: {wholesaleMarginLabel}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={handleCopyWholesaleQuote}
              disabled={totalWholesaleUnits === 0}
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#7C1D5F] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#64154B] disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C1D5F]"
            >
              {wholesaleCopied ? (
                <>
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Cotización copiada para WhatsApp</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Copiar cotización para WhatsApp</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* SECCIÓN 3: PROGRAMA DE EMBAJADORES DE MARCA */}
      <section
        id="embajadores"
        className="border-t border-[#E6E3DF] bg-[#F4F3F1]/60 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#635B57]">
              Sección 3 · Sin inventario, sin bodega y sin logística de transporte
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#1A1716] sm:text-3xl text-balance">
              Programa de Embajadores de Marca
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#524B47] sm:text-[15px]">
              {AMBASSADOR_INTRO}
            </p>
          </div>

          {/* Modalidad A Official Table (4-tier Referral Code Discount Scale) */}
          <div className="mt-8">
            <p className="text-xs font-medium text-[#7C1D5F]">Modalidad A</p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#1A1716]">
              Venta por Referidos con Código Personalizado
            </h3>
            <p className="mt-1.5 text-sm text-[#524B47]">{AMBASSADOR_REFERRAL_INFO.subtitle}</p>

            <div className="mt-4 overflow-x-auto border-y border-[#E6E3DF] bg-white">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E6E3DF] text-xs font-medium text-[#635B57]">
                    <th className="py-3.5 pl-4 pr-4 font-medium">Rango de Pedido Referido</th>
                    <th className="px-4 py-3.5 font-medium">Descuento por Unidad</th>
                    <th className="px-4 py-3.5 font-medium">Precio Final Cliente</th>
                    <th className="py-3.5 pl-4 pr-4 text-right font-medium">
                      Ahorro frente a PVP ($4.000)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE8]">
                  {AMBASSADOR_REFERRAL_TIERS.map((tier) => {
                    const isSelected =
                      ambassadorMode === 'referral' &&
                      activeAmbassadorReferralTier.id === tier.id;
                    return (
                      <tr
                        key={tier.id}
                        className={`transition-colors ${
                          isSelected ? 'bg-[#7C1D5F]/[0.04]' : 'hover:bg-[#F4F3F1]/60'
                        }`}
                      >
                        <td className="py-4 pl-4 pr-4 font-semibold text-[#1A1716] whitespace-nowrap">
                          {tier.rangeLabel}
                          {isSelected && (
                            <span className="ml-2 text-xs font-medium text-[#7C1D5F]">
                              · Tramo simulado
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-4 font-medium text-[#1A1716] tabular-nums whitespace-nowrap">
                          {formatCOP(tier.discountPerUnit)}
                        </td>
                        <td className="px-4 py-4 font-semibold text-[#7C1D5F] tabular-nums whitespace-nowrap">
                          {formatCOP(tier.finalClientPrice)}
                        </td>
                        <td className="py-4 pl-4 pr-4 text-right font-semibold text-[#1A1716] tabular-nums whitespace-nowrap">
                          {tier.discountPctLabel}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Modalidad B Official Table (Exact from PDF) */}
          <div className="mt-8">
            <p className="text-xs font-medium text-[#7C1D5F]">Modalidad B</p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#1A1716]">
              Compra Directa para Eventos o Redistribución
            </h3>
            <p className="mt-1.5 text-sm text-[#524B47]">{AMBASSADOR_DIRECT_INTRO}</p>

            <div className="mt-4 overflow-x-auto border-y border-[#E6E3DF] bg-white">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E6E3DF] text-xs font-medium text-[#635B57]">
                    <th className="py-3.5 pl-4 pr-4 font-medium">Volumen de Compra Directa</th>
                    <th className="px-4 py-3.5 font-medium">Descuento por Unidad</th>
                    <th className="px-4 py-3.5 font-medium">Precio Final Embajador</th>
                    <th className="py-3.5 pl-4 pr-4 text-right font-medium">
                      Ahorro / Margen frente a PVP ($4.000)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE8]">
                  {AMBASSADOR_DIRECT_TIERS.map((tier) => {
                    const isSelected =
                      ambassadorMode === 'direct' &&
                      activeAmbassadorDirectTier.id === tier.id;
                    return (
                      <tr
                        key={tier.id}
                        className={`transition-colors ${
                          isSelected ? 'bg-[#7C1D5F]/[0.04]' : 'hover:bg-[#F4F3F1]/60'
                        }`}
                      >
                        <td className="py-4 pl-4 pr-4 font-semibold text-[#1A1716] whitespace-nowrap">
                          {tier.volumeLabel}
                          {isSelected && (
                            <span className="ml-2 text-xs font-medium text-[#7C1D5F]">
                              · Tramo simulado
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-4 font-medium text-[#1A1716] tabular-nums whitespace-nowrap">
                          {formatCOP(tier.discountPerUnit)}
                        </td>
                        <td className="px-4 py-4 font-semibold text-[#7C1D5F] tabular-nums whitespace-nowrap">
                          {formatCOP(tier.finalPrice)}
                        </td>
                        <td className="py-4 pl-4 pr-4 text-right font-semibold text-[#1A1716] tabular-nums whitespace-nowrap">
                          {tier.marginLabel}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Ambassador Calculator strictly bound to Modalidad A & B */}
          <div className="mt-8 rounded-xl border border-[#E6E3DF] bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-medium text-[#635B57]">
                  Simulador oficial · PVP $4.000 COP
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#1A1716]">
                  Calcula tu pedido o referido como embajador
                </h3>
              </div>

              <div
                role="tablist"
                aria-label="Seleccionar modalidad de embajador"
                className="inline-flex self-start rounded-lg bg-[#EFECE8] p-1 sm:self-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={ambassadorMode === 'direct'}
                  onClick={() => setAmbassadorMode('direct')}
                  className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    ambassadorMode === 'direct'
                      ? 'bg-white text-[#1A1716] shadow-xs'
                      : 'text-[#635B57] hover:text-[#1A1716]'
                  }`}
                >
                  Modalidad B · Compra directa
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={ambassadorMode === 'referral'}
                  onClick={() => setAmbassadorMode('referral')}
                  className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    ambassadorMode === 'referral'
                      ? 'bg-white text-[#1A1716] shadow-xs'
                      : 'text-[#635B57] hover:text-[#1A1716]'
                  }`}
                >
                  Modalidad A · Código referidos
                </button>
              </div>
            </div>

            {ambassadorMode === 'direct' ? (
              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <label htmlFor="ambassador-direct-units" className="font-medium text-[#1A1716]">
                    Volumen de compra directa
                  </label>
                  <span className="font-semibold text-[#7C1D5F] tabular-nums">
                    {ambassadorDirectUnits} unidades · {activeAmbassadorDirectTier.volumeLabel}
                  </span>
                </div>
                <input
                  id="ambassador-direct-units"
                  type="range"
                  min={20}
                  max={250}
                  step={5}
                  value={ambassadorDirectUnits}
                  onChange={(e) => setAmbassadorDirectUnits(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#7C1D5F]"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[20, 60, 120, 200].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAmbassadorDirectUnits(preset)}
                      className={`min-h-8 rounded-md border px-3 py-1 text-xs font-medium tabular-nums transition-colors ${
                        ambassadorDirectUnits === preset
                          ? 'border-[#7C1D5F] bg-[#7C1D5F] text-white'
                          : 'border-[#DCD8D3] bg-[#FAFAFA] text-[#524B47] hover:text-[#1A1716]'
                      }`}
                    >
                      {preset} uds
                    </button>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#EFECE8] pt-6 sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-[#635B57]">Precio Final Embajador</p>
                    <p className="mt-1 font-display text-2xl font-semibold text-[#1A1716] tabular-nums">
                      {formatCOP(activeAmbassadorDirectTier.finalPrice)}
                    </p>
                    <p className="text-xs text-[#635B57] tabular-nums">
                      Descuento: {formatCOP(activeAmbassadorDirectTier.discountPerUnit)} / ud
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#635B57]">Total a pagar</p>
                    <p className="mt-1 font-display text-2xl font-semibold text-[#1A1716] tabular-nums">
                      {formatCOP(directTotalPayment)}
                    </p>
                    <p className="text-xs text-[#635B57] tabular-nums">
                      {ambassadorDirectUnits} unidades en COP
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#635B57]">Ahorro / Margen frente a PVP</p>
                    <p className="mt-1 font-display text-2xl font-semibold text-[#7C1D5F] tabular-nums">
                      {formatCOP(directTotalSavings)}
                    </p>
                    <p className="text-xs text-[#635B57] tabular-nums">
                      {activeAmbassadorDirectTier.marginLabel} sobre PVP ($4.000)
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <label htmlFor="ambassador-ref-units" className="font-medium text-[#1A1716]">
                    Unidades del pedido referido (desde 5 uds)
                  </label>
                  <span className="font-semibold text-[#7C1D5F] tabular-nums">
                    {ambassadorReferralUnits} unidades · {activeAmbassadorReferralTier.rangeLabel}
                  </span>
                </div>
                <input
                  id="ambassador-ref-units"
                  type="range"
                  min={5}
                  max={250}
                  step={1}
                  value={ambassadorReferralUnits}
                  onChange={(e) => setAmbassadorReferralUnits(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#7C1D5F]"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[5, 60, 121, 201].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAmbassadorReferralUnits(preset)}
                      className={`min-h-8 rounded-md border px-3 py-1 text-xs font-medium tabular-nums transition-colors ${
                        ambassadorReferralUnits === preset
                          ? 'border-[#7C1D5F] bg-[#7C1D5F] text-white'
                          : 'border-[#DCD8D3] bg-[#FAFAFA] text-[#524B47] hover:text-[#1A1716]'
                      }`}
                    >
                      {preset} uds
                    </button>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#EFECE8] pt-6 sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-[#635B57]">Precio cliente referido</p>
                    <p className="mt-1 font-display text-2xl font-semibold text-[#1A1716] tabular-nums">
                      {formatCOP(activeAmbassadorReferralTier.finalClientPrice)}
                    </p>
                    <p className="text-xs text-[#635B57] tabular-nums">
                      Descuento: {formatCOP(activeAmbassadorReferralTier.discountPerUnit)} / ud
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#635B57]">Total pedido cliente</p>
                    <p className="mt-1 font-display text-2xl font-semibold text-[#1A1716] tabular-nums">
                      {formatCOP(referralClientTotal)}
                    </p>
                    <p className="text-xs text-[#635B57] tabular-nums">
                      {ambassadorReferralUnits} unidades en COP
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#635B57]">Descuento total aplicado</p>
                    <p className="mt-1 font-display text-2xl font-semibold text-[#7C1D5F] tabular-nums">
                      {formatCOP(referralTotalDiscount)}
                    </p>
                    <p className="text-xs text-[#635B57] tabular-nums">
                      {activeAmbassadorReferralTier.discountPctLabel} sobre PVP ($4.000)
                    </p>
                  </div>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleCopyAmbassadorMessage}
              className="mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1A1716] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#332E2C] sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C1D5F]"
            >
              {ambassadorCopied ? (
                <>
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Resumen copiado para WhatsApp</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Copiar resumen para WhatsApp</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
