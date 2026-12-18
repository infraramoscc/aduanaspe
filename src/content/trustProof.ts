/**
 * Pruebas de confianza para el inicio y la página de contacto.
 *
 * IMPORTANTE: todos los datos de este archivo deben ser reales y verificables.
 * No completar con ejemplos ni cifras estimadas. Mientras un campo esté vacío,
 * su bloque no se muestra en producción; en desarrollo aparece como "Pendiente".
 */

export type TrustStat = { value: string; label: string };
export type TrustTestimonial = { quote: string; name: string; role: string; company?: string };
export type TrustClientLogo = { name: string; src: string; width: number; height: number };

export type TrustProofContent = {
    /** Número de registro como agente de aduanas (SUNAT). Pendiente de Ramos. */
    customsAgentNumber: string | null;
    /** Dirección física de la oficina (calle, número, distrito). Pendiente de Ramos. */
    officeAddress: string | null;
    /** Cifras reales: años de operación, despachos realizados, clientes atendidos, etc. */
    stats: TrustStat[];
    /** Testimonios reales con permiso del cliente. */
    testimonials: TrustTestimonial[];
    /** Logos de clientes con autorización de uso (archivos en /public). */
    clientLogos: TrustClientLogo[];
};

export const trustProof: TrustProofContent = {
    customsAgentNumber: null,
    officeAddress: null,
    stats: [],
    testimonials: [],
    clientLogos: [],
};

export const hasCredentials = Boolean(trustProof.customsAgentNumber || trustProof.officeAddress);
export const hasAnyTrustProof =
    hasCredentials ||
    trustProof.stats.length > 0 ||
    trustProof.testimonials.length > 0 ||
    trustProof.clientLogos.length > 0;
