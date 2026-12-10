export interface CakeFlavor {
  id: string;
  index: string;
  name: string;
  shortName: string;
  labelColor: string;
  weight: string;
  retailPrice: number;
  originalSrc: string;
  matchedSrc: string;
  downloadName: string;
  description: string;
  idealFor: string;
}

export interface WholesaleTier {
  id: string;
  rangeLabel: string;
  minUnits: number;
  maxUnits: number | null;
  unitPrice: number;
  profitPerUnit: number;
  marginLabel: string;
  maxRangeInvestmentLabel: string;
  maxRangeNetProfitLabel: string;
}

export interface AmbassadorDirectTier {
  id: string;
  volumeLabel: string;
  minUnits: number;
  maxUnits: number | null;
  discountPerUnit: number;
  finalPrice: number;
  marginLabel: string;
}

export const SUGGESTED_RETAIL_PRICE = 4000;

export const PORTFOLIO_PDF_SRC =
  '/assets/aistudio/Portafolio_Comercial_2026_-_Rubi_Pasteles_y_Cupcakes_-_Documentos_de_Google_e12bfc85.pdf';

export const NUTRITION_LABEL_SRC =
  '/assets/aistudio/Gemini_Generated_Image_h9e5i0h9e5i0h9e5_8ac2dfd9.jpeg';

export const BRAND_INFO = {
  name: 'Rubi Pasteles y Cupcakes',
  line: 'Línea de Snacks Artesanales',
  tagline: 'Productos artesanales con el toque casero.',
  intro:
    'Snacks horneados artesanalmente en presentación individual sellada de 70 g (aprox.), sin conservantes artificiales. Diseñados para acompañarte en cualquier momento del día: entre clases en la universidad, antes o después de entrenar en el gimnasio, en pausas activas de oficina o como opción práctica y deliciosa para loncheras escolares.',
  conservation:
    'Mantener preferiblemente refrigerado y consumir en el menor tiempo posible después de destapar, garantizando así su frescura artesanal sin conservantes.',
  instagram: '@rubipastelesycupcakes',
  city: 'Cali, Colombia',
};

export const CAKE_FLAVORS: CakeFlavor[] = [
  {
    id: 'banano-nueces',
    index: '01',
    name: 'Torta de Banano con Nueces',
    shortName: 'Banano y nueces',
    labelColor: 'Etiqueta Amarillo Suave',
    weight: '70 g aprox.',
    retailPrice: SUGGESTED_RETAIL_PRICE,
    originalSrc: '/assets/aistudio/Banana_Walnut_Cake_Packaging_Promo_6dfed67a.png',
    matchedSrc: '/src/assets/images/torta_banano_natural_1796865992962.jpg',
    downloadName: 'Rubi_Torta_de_Banano_con_Nueces.jpg',
    description:
      'Naturalmente dulce gracias al banano maduro, equilibrada con el toque crujiente de las nueces.',
    idealFor:
      'Pre-entreno en el gimnasio, jornadas de estudio prolongadas o energía limpia a media mañana.',
  },
  {
    id: 'zanahoria',
    index: '02',
    name: 'Torta de Zanahoria',
    shortName: 'Zanahoria',
    labelColor: 'Etiqueta Naranja Vibrante',
    weight: '70 g aprox.',
    retailPrice: SUGGESTED_RETAIL_PRICE,
    originalSrc: '/assets/aistudio/Carrot_Cake_Packaging_with_Fresh_Carrots_fa5ec0a4.png',
    matchedSrc: '/src/assets/images/torta_zanahoria_1796862760800.jpg',
    downloadName: 'Rubi_Torta_de_Zanahoria.jpg',
    description:
      'Textura esponjosa elaborada con zanahoria fresca rallada y notas suaves de especias caseras, sin sabores artificiales.',
    idealFor:
      'Loncheras escolares, refrigerios de oficina y quienes buscan un dulce ligero y reconfortante.',
  },
  {
    id: 'naranja-amapola',
    index: '03',
    name: 'Torta de Naranja con Amapola',
    shortName: 'Naranja y amapola',
    labelColor: 'Etiqueta Amarillo Cítrico',
    weight: '70 g aprox.',
    retailPrice: SUGGESTED_RETAIL_PRICE,
    originalSrc: '/assets/aistudio/Torta_de_Naranja_con_Amapola_a0ff6e3c.png',
    matchedSrc: '/src/assets/images/torta_naranja_amapola_v2_1796862797492.jpg',
    downloadName: 'Rubi_Torta_de_Naranja_con_Amapola.jpg',
    description:
      'Frescura cítrica natural con jugo y ralladura de naranja real, contrastada con la textura sutil de las semillas de amapola.',
    idealFor:
      'Despertar el paladar en la mañana, acompañar un café de especialidad o refrescar la tarde en la universidad.',
  },
  {
    id: 'coco',
    index: '04',
    name: 'Torta de Coco',
    shortName: 'Coco',
    labelColor: 'Etiqueta Tierra / Café Natural',
    weight: '70 g aprox.',
    retailPrice: SUGGESTED_RETAIL_PRICE,
    originalSrc: '/assets/aistudio/Coconut_Cake_Packaging_with_Rustic_Details_f1c1e21e.png',
    matchedSrc: '/src/assets/images/torta_coco_1796862761639.jpg',
    downloadName: 'Rubi_Torta_de_Coco.jpg',
    description:
      'Aroma envolvente y textura jugosa con coco rallado natural en cada bocado, evocando la repostería tradicional hecha en casa.',
    idealFor:
      'Amantes de los sabores clásicos, pausas de café en el trabajo o un antojo dulce sin excesos procesados.',
  },
  {
    id: 'negra-envinada',
    index: '05',
    name: 'Torta Negra Envinada',
    shortName: 'Negra envinada',
    labelColor: 'Etiqueta Magenta Intenso',
    weight: '70 g aprox.',
    retailPrice: SUGGESTED_RETAIL_PRICE,
    originalSrc: '/assets/aistudio/Torta_Negra_Envinada_con_Uvas_e3ae136e.png',
    matchedSrc: '/src/assets/images/torta_negra_envinada_1796862766260.jpg',
    downloadName: 'Rubi_Torta_Negra_Envinada.jpg',
    description:
      'Receta tradicional de carácter profundo, húmeda y aromática, macerada artesanalmente para un sabor intenso y sofisticado.',
    idealFor:
      'Tardes de café, reuniones laborales, celebraciones espontáneas o un gusto especial después del almuerzo.',
  },
];

export const WHOLESALE_INTRO =
  'Diseñado para cafeterías de especialidad, tiendas universitarias, gimnasios, cafeterías escolares, minimarkets y puntos saludables de alta rotación.';

export const WHOLESALE_FINANCIAL_NOTE =
  'Los porcentajes de ganancia están calculados sobre el precio sugerido de venta al público ($4.000 COP). En el tramo de 200 unidades en adelante se toma como base el volumen inicial de 200 unidades, donde la utilidad iguala el 100% del capital invertido.';

export const WHOLESALE_TIERS: WholesaleTier[] = [
  {
    id: 'rango-20-59',
    rangeLabel: '20 a 59 unidades',
    minUnits: 20,
    maxUnits: 59,
    unitPrice: 3500,
    profitPerUnit: 500,
    marginLabel: '12,5%',
    maxRangeInvestmentLabel: '$206.500 (59 uds)',
    maxRangeNetProfitLabel: '$29.500',
  },
  {
    id: 'rango-60-119',
    rangeLabel: '60 a 119 unidades',
    minUnits: 60,
    maxUnits: 119,
    unitPrice: 3000,
    profitPerUnit: 1000,
    marginLabel: '25,0%',
    maxRangeInvestmentLabel: '$357.000 (119 uds)',
    maxRangeNetProfitLabel: '$119.000',
  },
  {
    id: 'rango-120-199',
    rangeLabel: '120 a 199 unidades',
    minUnits: 120,
    maxUnits: 199,
    unitPrice: 2500,
    profitPerUnit: 1500,
    marginLabel: '37,5%',
    maxRangeInvestmentLabel: '$497.500 (199 uds)',
    maxRangeNetProfitLabel: '$298.500',
  },
  {
    id: 'rango-200-plus',
    rangeLabel: '200 unidades en adelante',
    minUnits: 200,
    maxUnits: null,
    unitPrice: 2000,
    profitPerUnit: 2000,
    marginLabel: '50,0%',
    maxRangeInvestmentLabel: '$400.000 (200 uds)',
    maxRangeNetProfitLabel: '$400.000',
  },
];

export const AMBASSADOR_INTRO =
  'Emprende sin inventario, sin bodega y sin logística de transporte. Dirigido a estudiantes universitarios, entrenadores, creadores de contenido y líderes de comunidad que desean generar ingresos propios apropiándose de la identidad de Rubi Pasteles y Cupcakes. El embajador conecta con su comunidad, recomienda los snacks en sus círculos (facultades, gimnasios, oficinas o eventos) y hace publicidad en su nicho de mercado.';

export interface AmbassadorReferralTier {
  id: string;
  rangeLabel: string;
  minUnits: number;
  maxUnits: number | null;
  discountPerUnit: number;
  finalClientPrice: number;
  discountPctLabel: string;
}

export const AMBASSADOR_REFERRAL_INFO = {
  title: 'Modalidad A: Venta por Referidos con Código Personalizado',
  subtitle:
    'Descuento escalonado aplicable al cliente final según el volumen del pedido con código de embajador (mínimo 5 unidades):',
};

export const AMBASSADOR_REFERRAL_TIERS: AmbassadorReferralTier[] = [
  {
    id: 'ref-5-59',
    rangeLabel: '5 a 59 unidades',
    minUnits: 5,
    maxUnits: 59,
    discountPerUnit: 200,
    finalClientPrice: 3800,
    discountPctLabel: '5,0%',
  },
  {
    id: 'ref-60-120',
    rangeLabel: '60 a 120 unidades',
    minUnits: 60,
    maxUnits: 120,
    discountPerUnit: 300,
    finalClientPrice: 3700,
    discountPctLabel: '7,5%',
  },
  {
    id: 'ref-121-200',
    rangeLabel: '121 a 200 unidades',
    minUnits: 121,
    maxUnits: 200,
    discountPerUnit: 400,
    finalClientPrice: 3600,
    discountPctLabel: '10,0%',
  },
  {
    id: 'ref-201-plus',
    rangeLabel: '201 unidades en adelante',
    minUnits: 201,
    maxUnits: null,
    discountPerUnit: 500,
    finalClientPrice: 3500,
    discountPctLabel: '12,5%',
  },
];

export const AMBASSADOR_DIRECT_INTRO =
  'Tarifas preferenciales escalonadas para consumo propio o redistribución en torneos, ferias universitarias, integraciones o eventos:';

export const AMBASSADOR_DIRECT_TIERS: AmbassadorDirectTier[] = [
  {
    id: 'amb-20',
    volumeLabel: 'Desde 20 unidades',
    minUnits: 20,
    maxUnits: 59,
    discountPerUnit: 400,
    finalPrice: 3600,
    marginLabel: '10,0%',
  },
  {
    id: 'amb-60',
    volumeLabel: 'Desde 60 unidades',
    minUnits: 60,
    maxUnits: 119,
    discountPerUnit: 500,
    finalPrice: 3500,
    marginLabel: '12,5%',
  },
  {
    id: 'amb-120',
    volumeLabel: 'Desde 120 unidades',
    minUnits: 120,
    maxUnits: 199,
    discountPerUnit: 600,
    finalPrice: 3400,
    marginLabel: '15,0%',
  },
  {
    id: 'amb-200',
    volumeLabel: 'Desde 200 unidades',
    minUnits: 200,
    maxUnits: null,
    discountPerUnit: 800,
    finalPrice: 3200,
    marginLabel: '20,0%',
  },
];

export function formatCOP(amount: number): string {
  return `$${new Intl.NumberFormat('es-CO', {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}
