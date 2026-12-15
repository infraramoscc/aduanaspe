export const IMPORT_COST_SIMULATOR_SLUG = 'simulador-costos-importacion';
export const IMPORT_COST_SIMULATOR_PATH = `/herramientas/${IMPORT_COST_SIMULATOR_SLUG}/`;

export type ToolCategorySlug = 'costos-tributos' | 'logistica-tarifarios' | 'normativa-cumplimiento';

export interface ToolCategory {
    slug: ToolCategorySlug;
    label: string;
    eyebrow: string;
    description: string;
    accent: 'indigo' | 'cyan' | 'coral';
}

export interface ToolPreview {
    slug: string;
    title: string;
    summary: string;
    category: ToolCategorySlug;
    tradeFlow: 'Importación' | 'Exportación' | 'Mixto';
    idealFor: string;
    whenToUse: string;
    icon: 'taxes' | 'simulation' | 'freight' | 'tariff' | 'classification' | 'documents';
    statusLabel: 'Disponible' | 'En preparación';
    badge?: string;
    featured?: boolean;
    outputs: string[];
    relatedLabel: string;
    relatedHref: string;
    searchTerms: string[];
}

export const toolCategories: ToolCategory[] = [
    {
        slug: 'costos-tributos',
        label: 'Costos y tributos',
        eyebrow: 'Calcular antes de importar',
        description: 'Estimaciones referenciales para validar rentabilidad, tributos y costos totales antes de mover tu carga.',
        accent: 'indigo',
    },
    {
        slug: 'logistica-tarifarios',
        label: 'Logística y tarifarios',
        eyebrow: 'Comparar antes de coordinar',
        description: 'Tarifarios y cotizadores pensados para estimar fletes, almacenaje y coordinación operativa en Perú.',
        accent: 'cyan',
    },
    {
        slug: 'normativa-cumplimiento',
        label: 'Normativa y cumplimiento',
        eyebrow: 'Validar antes de declarar',
        description: 'Buscadores y validadores enfocados en clasificación, requisitos documentarios y control operativo.',
        accent: 'coral',
    },
];

export const toolPreviews: ToolPreview[] = [
    {
        slug: 'calculadora-tributos-importacion',
        title: 'Calculadora de tributos e impuestos',
        summary: 'Proyecta Ad Valorem, IGV e IPM con un flujo pensado para operaciones de importación en Perú.',
        category: 'costos-tributos',
        tradeFlow: 'Importación',
        idealFor: 'Importadores que necesitan validar margen antes de comprar o nacionalizar.',
        whenToUse: 'Cuando quieres estimar tributos antes de cerrar una orden o revisar una liquidación.',
        icon: 'taxes',
        statusLabel: 'En preparación',
        badge: 'Alta demanda',
        featured: true,
        outputs: ['Tributos referenciales', 'Base imponible estimada', 'Resumen para evaluar margen'],
        relatedLabel: 'Ver consultoría aduanera',
        relatedHref: '/servicios/consultoria-aduanera',
        searchTerms: ['igv', 'ipm', 'ad valorem', 'impuestos', 'tributos', 'liquidacion'],
    },
    {
        slug: IMPORT_COST_SIMULATOR_SLUG,
        title: 'Simulador de costos de importación',
        summary: 'Estima el flete y los gastos logísticos para importar desde China a Perú por vía marítima FCL, LCL o aérea. Consulta el desglose con IGV en USD.',
        category: 'costos-tributos',
        tradeFlow: 'Importación',
        idealFor: 'Importadores que comparan proveedores, volúmenes o escenarios de rentabilidad.',
        whenToUse: 'Antes de cotizar formalmente, para aterrizar el costo total por operación.',
        icon: 'simulation',
        statusLabel: 'Disponible',
        featured: true,
        outputs: ['Flete y cargos en origen y destino', 'Gastos afectos y no afectos al IGV', 'Costo logístico total en USD'],
        relatedLabel: 'Ver guía de importación',
        relatedHref: '/comercio-exterior/importacion',
        searchTerms: ['costo importacion', 'margen', 'simulador', 'gastos locales', 'rentabilidad'],
    },
    {
        slug: 'cotizador-fletes-maritimos',
        title: 'Cotizador de fletes marítimos',
        summary: 'Ayuda a comparar rangos de flete para carga FCL o LCL antes de pedir una cotización formal.',
        category: 'logistica-tarifarios',
        tradeFlow: 'Mixto',
        idealFor: 'Importadores y exportadores que necesitan una referencia inicial de flete marítimo.',
        whenToUse: 'Cuando evalúas rutas, volumen o modalidad antes de pasar a una cotización comercial.',
        icon: 'freight',
        statusLabel: 'En preparación',
        badge: 'Ruta clave',
        featured: true,
        outputs: ['Rango de flete', 'Variables críticas', 'Siguiente paso comercial'],
        relatedLabel: 'Ver agencia de carga',
        relatedHref: '/servicios/agencia-de-carga-internacional',
        searchTerms: ['flete', 'maritimo', 'lcl', 'fcl', 'contenedor', 'naviera'],
    },
    {
        slug: 'tarifario-depositos-temporales',
        title: 'Tarifario de depósitos temporales',
        summary: 'Consolida precios referenciales de almacenaje y servicios logísticos para decisiones más informadas.',
        category: 'logistica-tarifarios',
        tradeFlow: 'Mixto',
        idealFor: 'Operadores, importadores y exportadores que necesitan estimar costos de almacenaje y retiro.',
        whenToUse: 'Cuando tu carga pasa por depósito temporal y quieres prever cargos frecuentes.',
        icon: 'tariff',
        statusLabel: 'En preparación',
        outputs: ['Tarifas referenciales', 'Cargos frecuentes', 'Variables que alteran el costo'],
        relatedLabel: 'Ver transporte de carga',
        relatedHref: '/servicios/transporte-de-carga',
        searchTerms: ['deposito temporal', 'almacenaje', 'tarifario', 'costos logisticos', 'puerto'],
    },
    {
        slug: 'buscador-partidas-arancelarias',
        title: 'Buscador de partidas arancelarias',
        summary: 'Un apoyo inicial para aproximar la subpartida nacional correcta y revisar si el producto exige validación adicional.',
        category: 'normativa-cumplimiento',
        tradeFlow: 'Mixto',
        idealFor: 'Importadores y exportadores que necesitan una primera aproximación de clasificación.',
        whenToUse: 'Antes de cotizar, declarar o validar si un producto exige permisos o tratamiento especial.',
        icon: 'classification',
        statusLabel: 'En preparación',
        badge: 'Herramienta estrella',
        featured: true,
        outputs: ['Coincidencias probables', 'Alertas normativas', 'Siguientes validaciones sugeridas'],
        relatedLabel: 'Ver documentos aduaneros',
        relatedHref: '/comercio-exterior/documentos-aduaneros',
        searchTerms: ['partida', 'subpartida', 'hs code', 'arancel', 'clasificacion', 'aduanas'],
    },
    {
        slug: 'validador-documentos-aduaneros',
        title: 'Validador de documentos aduaneros',
        summary: 'Checklist inteligente para revisar que tu set documental tenga coherencia antes del despacho.',
        category: 'normativa-cumplimiento',
        tradeFlow: 'Mixto',
        idealFor: 'Importadores y exportadores que quieren revisar coherencia documental antes del despacho.',
        whenToUse: 'Cuando ya tienes factura, packing list o documentos de transporte y quieres detectar vacíos.',
        icon: 'documents',
        statusLabel: 'En preparación',
        outputs: ['Checklist de consistencia', 'Hallazgos comunes', 'Escalamiento a revisión humana'],
        relatedLabel: 'Ver agenciamiento de aduanas',
        relatedHref: '/servicios/agenciamiento-aduanas',
        searchTerms: ['factura', 'packing list', 'documentos', 'bl', 'awb', 'revision documental'],
    },
];

export function getToolBySlug(slug: string) {
    return toolPreviews.find((tool) => tool.slug === slug);
}

export function getToolsByCategory(category: ToolCategorySlug) {
    return toolPreviews.filter((tool) => tool.category === category);
}

export function getToolCategory(slug: ToolCategorySlug) {
    return toolCategories.find((category) => category.slug === slug);
}
