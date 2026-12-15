import { mainPageImages } from './mainPageImages';

export const serviceGroups = [
    { id: 'aduanas', title: 'Aduanas', icon: 'customs' as const, description: 'Despacho, revisión documentaria y protección de la carga durante el traslado.', tone: 'indigo' as const, slugs: ['agenciamiento-aduanas', 'resguardo-aduanero'], image: mainPageImages.services.middle },
    { id: 'logistica', title: 'Carga y transporte', icon: 'cargo' as const, description: 'Coordinación internacional y traslado nacional desde origen hasta tu almacén.', tone: 'cyan' as const, slugs: ['agencia-de-carga-internacional', 'transporte-de-carga'], image: mainPageImages.services.lower },
    { id: 'consultoria', title: 'Consultoría e incidencias', icon: 'advice' as const, description: 'Prevención de riesgos y respuesta técnica frente a observaciones de SUNAT.', tone: 'emerald' as const, slugs: ['consultoria-aduanera', 'ajuste-de-valor-aduanero', 'multas-aduaneras-sunat'], image: mainPageImages.trade.middle },
] as const;
