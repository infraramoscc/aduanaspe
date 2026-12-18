import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/layout';
import { FaqJsonLd } from '@/components/seo/FaqJsonLd';
import { JsonLd } from '@/components/seo/JsonLd';
import { WhatsAppLink } from '@/components/tracking';
import { generateBreadcrumbSchema, generateServiceSchema } from '@/lib/schema';
import { WHATSAPP_CASE_TEMPLATE } from '@/lib/whatsapp';

const serviceUrl = 'https://aduanaspe.com/servicios/agenciamiento-aduanas/';

export const metadata: Metadata = {
    title: 'Despacho Aduanero en Perú | Coordinación y seguimiento | AduanasPE',
    description: 'Coordinamos tu despacho aduanero con una agencia de aduanas autorizada por SUNAT: revisión previa de documentos, seguimiento por WhatsApp y coordinación del retiro.',
    alternates: { canonical: serviceUrl },
    robots: { index: true, follow: true },
};

// Textos de la página. AduanasPE no es agencia de aduanas: coordina el despacho con una agencia autorizada.

const serviceFacts = [
    { label: 'Para quién', value: 'Importadores y exportadores de todo el Perú' },
    { label: 'Quién presenta la declaración', value: 'Una agencia de aduanas autorizada por SUNAT' },
    { label: 'Tu contacto', value: 'Un ejecutivo de AduanasPE durante toda la operación' },
    { label: 'Atención', value: '100% virtual · Respuesta en menos de 1 hora en horario de atención' },
] as const;

const roles = [
    {
        who: 'AduanasPE',
        tag: 'Tu contacto',
        items: ['Revisa tus documentos antes del despacho', 'Coordina con la agencia, el almacén y el transporte', 'Te informa cada avance y qué necesitas hacer'],
    },
    {
        who: 'Agencia de aduanas autorizada',
        tag: 'Ante SUNAT',
        items: ['Presenta la declaración aduanera (DAM)', 'Atiende el control que asigne SUNAT', 'Responde como agente ante la autoridad'],
    },
    {
        who: 'Tú',
        tag: 'Importador o exportador',
        items: ['Envías los documentos de tu operación', 'Pagas los tributos directamente a SUNAT', 'Apruebas el alcance antes de empezar'],
    },
] as const;

const included = [
    'Revisión previa de factura, lista de empaque y documento de transporte',
    'Orientación sobre partida arancelaria y permisos que podría necesitar tu producto',
    'Estimado de tributos para que sepas cuánto pagarás antes de la llegada',
    'Coordinación con la agencia de aduanas, el almacén y el transporte',
    'Avisos por WhatsApp en cada etapa del despacho',
    'Coordinación del retiro de la carga',
] as const;

const notIncluded = [
    'Tributos y tasas de SUNAT: los pagas tú directamente',
    'Flete internacional, almacén y transporte local: se cotizan aparte si los necesitas',
    'Trámite de permisos sectoriales: te orientamos y, si hace falta, lo cotizamos aparte',
] as const;

const situations = [
    {
        title: 'Estoy planificando',
        description: 'Quiero saber qué documentos y permisos necesitaré antes de embarcar.',
        message: 'Estoy planificando una operación y quiero revisar los requisitos del despacho aduanero.',
    },
    {
        title: 'Mi carga está en tránsito',
        description: 'Ya tengo factura y documento de transporte. Quiero preparar el despacho.',
        message: 'Mi carga está en tránsito y quiero preparar el despacho aduanero.',
    },
    {
        title: 'Mi carga ya llegó',
        description: 'Está en el almacén y necesito avanzar con el despacho y el retiro.',
        message: 'Mi carga ya llegó y necesito avanzar con el despacho aduanero.',
    },
    {
        title: 'Tengo una observación de SUNAT',
        description: 'Recibí una notificación o un requerimiento y necesito saber qué hacer.',
        message: 'Tengo una observación de SUNAT en mi despacho y quiero revisar cómo atenderla.',
    },
] as const;

const steps = [
    { title: 'Nos escribes', description: 'Por WhatsApp, con lo que tengas de tu operación. Te decimos qué falta.' },
    { title: 'Revisamos y cotizamos', description: 'Revisamos documentos, partida y permisos. Te enviamos el alcance y el costo por escrito.' },
    { title: 'Se presenta la declaración', description: 'La agencia autorizada presenta la DAM y atiende el control. Te avisamos el canal asignado y qué sigue.' },
    { title: 'Retiras tu carga', description: 'Coordinamos con el almacén y el transporte, y te confirmamos el cierre de la operación.' },
] as const;

const documents = [
    { name: 'Factura comercial', note: 'Emitida por tu proveedor' },
    { name: 'Lista de empaque', note: 'Bultos, pesos y medidas' },
    { name: 'Documento de transporte', note: 'Conocimiento de embarque (BL) o guía aérea' },
    { name: 'Permisos o certificados', note: 'Solo si tu producto los requiere' },
    { name: 'Certificado de origen', note: 'Si quieres aplicar un acuerdo comercial' },
    { name: 'Póliza de seguro', note: 'Si contrataste seguro de la carga' },
] as const;

const faqs = [
    {
        question: '¿AduanasPE es una agencia de aduanas?',
        answer: 'No. Somos tu equipo de coordinación. La declaración aduanera la presenta una agencia de aduanas autorizada por SUNAT. Nosotros revisamos tu caso antes, coordinamos a todos los involucrados y te mantenemos informado, para que tengas un solo contacto.',
    },
    {
        question: '¿Qué documentos necesito para iniciar el despacho?',
        answer: 'Para empezar solemos pedir la factura comercial, la lista de empaque y el documento de transporte. Según el producto, también pueden hacer falta permisos o certificados. Si no los tienes todos, escríbenos igual y revisamos qué falta.',
    },
    {
        question: '¿Cuánto tiempo demora el despacho?',
        answer: 'Depende de la documentación, los permisos, el almacén y el canal de control que asigne SUNAT. Al revisar tu caso te indicamos qué podría afectar el plazo.',
    },
    {
        question: '¿Cómo me entero de cómo va mi carga?',
        answer: 'Tu ejecutivo te escribe por WhatsApp en cada etapa y te avisa si se necesita un documento, un pago o una decisión de tu parte.',
    },
    {
        question: '¿Qué pasa si SUNAT hace una observación?',
        answer: 'Revisamos con la agencia qué observó SUNAT y qué sustento existe. Luego te explicamos el escenario y coordinamos la respuesta según el alcance acordado.',
    },
    {
        question: '¿Cómo se cotiza el servicio?',
        answer: 'Según el tipo de carga, el régimen, el valor de la mercancía y el estado de tus documentos. Con esos datos te enviamos por escrito qué incluye el servicio y cuánto cuesta.',
    },
] as const;

const relatedServices = [
    { href: '/servicios/agencia-de-carga-internacional', label: 'Carga internacional' },
    { href: '/servicios/transporte-de-carga', label: 'Transporte de carga' },
    { href: '/servicios/consultoria-aduanera', label: 'Consultoría aduanera' },
    { href: '/servicios/resguardo-aduanero', label: 'Resguardo aduanero' },
] as const;

const despachoMessage = `Quisiera cotizar el despacho aduanero de mi operación.${WHATSAPP_CASE_TEMPLATE}`;

const eyebrow = 'text-sm font-extrabold uppercase tracking-[0.14em] text-[var(--home-brand)]';
const h2 = 'mt-3 text-balance text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] text-[var(--home-ink)] md:text-4xl';
const lead = 'mt-4 max-w-[62ch] text-lg leading-8 text-[var(--home-muted)]';

function Check({ className = 'text-emerald-600' }: { className?: string }) {
    return <svg aria-hidden="true" viewBox="0 0 20 20" className={`mt-0.5 h-5 w-5 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m5 10.5 3.2 3.2L15 7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function Minus() {
    return <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5.5 10h9" strokeLinecap="round" /></svg>;
}

export default function AgenciamientoAduanasPage() {
    const serviceJsonLd = generateServiceSchema({
        name: 'Coordinación de despacho aduanero en Perú',
        description: 'Coordinación del despacho aduanero de importación y exportación con una agencia de aduanas autorizada, con revisión documental previa y seguimiento de la operación.',
        url: serviceUrl,
    });
    const breadcrumbJsonLd = generateBreadcrumbSchema([
        { name: 'Inicio', url: 'https://aduanaspe.com/' },
        { name: 'Servicios', url: 'https://aduanaspe.com/servicios/' },
        { name: 'Despacho aduanero', url: serviceUrl },
    ]);

    return (
        <>
            <JsonLd json={serviceJsonLd} />
            <JsonLd json={breadcrumbJsonLd} />
            <FaqJsonLd faqs={[...faqs]} />

            {/* 1. Portada */}
            <section aria-labelledby="despacho-title" className="border-b border-[var(--home-border-soft)] bg-[var(--home-surface)]">
                <Container size="xl" className="grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-16 lg:py-20">
                    <div>
                        <p className={eyebrow}>Despacho aduanero · Importación y exportación</p>
                        <h1 id="despacho-title" className="mt-4 text-balance text-[clamp(2.25rem,4.6vw,3.75rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-[var(--home-ink)]">
                            Tu despacho aduanero, coordinado y explicado paso a paso
                        </h1>
                        <p className="mt-5 max-w-[56ch] text-lg leading-8 text-[var(--home-muted)]">
                            Revisamos tus documentos antes de que llegue la carga, coordinamos el despacho con una agencia de aduanas autorizada por SUNAT y te avisamos por WhatsApp en cada etapa.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <WhatsAppLink route="agenciamiento-aduanas-hero" messageKey="aduanas" customMessageBody={despachoMessage} variant="button" className="min-h-14 justify-center px-8 text-lg">
                                Cotizar mi despacho por WhatsApp
                            </WhatsAppLink>
                            <a href="#como-trabajamos" className="inline-flex min-h-12 items-center justify-center px-2 font-bold text-[var(--home-brand)] underline underline-offset-4 hover:text-[var(--home-brand-hover)]">
                                Ver cómo trabajamos
                            </a>
                        </div>
                        <p className="mt-3 text-sm text-[var(--home-muted)]">Sin costo para revisar tu caso. Respondemos en menos de 1 hora en horario de atención.</p>
                    </div>

                    <aside aria-label="Resumen del servicio" className="rounded-[1.75rem] border border-[var(--home-border-soft)] bg-white p-6 shadow-[0_24px_50px_-34px_rgba(23,32,51,0.45)] sm:p-8">
                        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--home-muted)]">Ficha del servicio</p>
                        <dl className="mt-5 divide-y divide-[var(--home-border-soft)]">
                            {serviceFacts.map((fact) => (
                                <div key={fact.label} className="py-4 first:pt-0 last:pb-0">
                                    <dt className="text-sm font-semibold text-[var(--home-muted)]">{fact.label}</dt>
                                    <dd className="mt-1 font-bold leading-6 text-[var(--home-ink)]">{fact.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </aside>
                </Container>
            </section>

            {/* 2. Cómo trabajamos: quién hace qué */}
            <section id="como-trabajamos" aria-labelledby="roles-title" className="scroll-mt-24 bg-white py-16 md:py-20">
                <Container size="xl">
                    <p className={eyebrow}>Cómo trabajamos</p>
                    <h2 id="roles-title" className={h2}>Quién hace qué en tu despacho</h2>
                    <p className={lead}>En un despacho intervienen varias partes. Te lo explicamos claro desde el inicio para que sepas a quién corresponde cada cosa.</p>
                    <div className="mt-10 grid gap-5 md:grid-cols-3">
                        {roles.map((role, index) => (
                            <article key={role.who} className={index === 0 ? 'rounded-2xl border-2 border-[var(--home-brand)] bg-[var(--home-brand-soft)]/40 p-6' : 'rounded-2xl border border-[var(--home-border-soft)] bg-[var(--home-surface)] p-6'}>
                                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--home-brand)]">{role.tag}</p>
                                <h3 className="mt-2 text-xl font-extrabold text-[var(--home-ink)]">{role.who}</h3>
                                <ul className="mt-4 space-y-3">
                                    {role.items.map((item) => <li key={item} className="flex gap-2.5 leading-6 text-[var(--home-ink)]"><Check className="text-[var(--home-brand)]" />{item}</li>)}
                                </ul>
                            </article>
                        ))}
                    </div>

                    <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
                        <div>
                            <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-[var(--home-ink)]">Qué incluye</h3>
                            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                                {included.map((item) => <li key={item} className="flex gap-2.5 rounded-xl bg-[var(--home-surface)] p-4 leading-6 text-[var(--home-ink)]"><Check />{item}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-[var(--home-ink)]">Qué no incluye</h3>
                            <ul className="mt-5 space-y-3">
                                {notIncluded.map((item) => <li key={item} className="flex gap-2.5 rounded-xl border border-dashed border-[var(--home-border)] p-4 leading-6 text-[var(--home-muted)]"><Minus />{item}</li>)}
                            </ul>
                        </div>
                    </div>
                </Container>
            </section>

            {/* 3. Tu situación */}
            <section aria-labelledby="situacion-title" className="border-y border-[var(--home-border-soft)] bg-[#F5F3EA] py-16 md:py-20">
                <Container size="xl">
                    <p className={eyebrow}>Empieza por tu situación</p>
                    <h2 id="situacion-title" className={h2}>¿En qué etapa está tu carga?</h2>
                    <p className={lead}>Elige la tuya y te abrimos WhatsApp con el mensaje listo para enviar.</p>
                    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {situations.map((situation) => (
                            <article key={situation.title} className="flex flex-col rounded-2xl border border-[var(--home-border-soft)] bg-white p-6 shadow-sm">
                                <h3 className="text-lg font-extrabold leading-tight text-[var(--home-ink)]">{situation.title}</h3>
                                <p className="mt-2 flex-1 text-sm leading-6 text-[var(--home-muted)]">{situation.description}</p>
                                <WhatsAppLink route="agenciamiento-aduanas-situacion" messageKey="aduanas" customMessageBody={`${situation.message}${WHATSAPP_CASE_TEMPLATE}`} variant="link" className="mt-5 font-bold">
                                    Escribir por WhatsApp
                                </WhatsAppLink>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>

            {/* 4. Proceso */}
            <section aria-labelledby="proceso-title" className="bg-white py-16 md:py-20">
                <Container size="xl">
                    <p className={eyebrow}>Proceso</p>
                    <h2 id="proceso-title" className={h2}>Tu despacho en 4 pasos</h2>
                    <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {steps.map((step, index) => (
                            <li key={step.title} className="relative border-t-2 border-[var(--home-brand)] pt-5">
                                <span className="text-sm font-black text-[var(--home-brand)]">{String(index + 1).padStart(2, '0')}</span>
                                <h3 className="mt-2 text-lg font-extrabold text-[var(--home-ink)]">{step.title}</h3>
                                <p className="mt-2 leading-7 text-[var(--home-muted)]">{step.description}</p>
                            </li>
                        ))}
                    </ol>
                </Container>
            </section>

            {/* 5. Documentos */}
            <section aria-labelledby="documentos-title" className="border-y border-[var(--home-border-soft)] bg-[var(--home-surface)] py-16 md:py-20">
                <Container size="xl" className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
                    <div>
                        <p className={eyebrow}>Documentos</p>
                        <h2 id="documentos-title" className={h2}>Lo que te pediremos</h2>
                        <p className={lead}>No necesitas tenerlo todo para escribirnos. Revisamos lo que tengas y te decimos qué falta.</p>
                    </div>
                    <ul className="grid gap-3 sm:grid-cols-2">
                        {documents.map((doc) => (
                            <li key={doc.name} className="flex gap-3 rounded-xl border border-[var(--home-border-soft)] bg-white p-4">
                                <Check className="text-[var(--home-brand)]" />
                                <span><strong className="block text-[var(--home-ink)]">{doc.name}</strong><span className="text-sm text-[var(--home-muted)]">{doc.note}</span></span>
                            </li>
                        ))}
                    </ul>
                </Container>
            </section>

            {/* 6. Preguntas frecuentes */}
            <section aria-labelledby="preguntas-title" className="bg-white py-16 md:py-20">
                <Container size="lg">
                    <div className="mx-auto max-w-4xl">
                        <h2 id="preguntas-title" className="text-center text-3xl font-extrabold tracking-[-0.03em] text-[var(--home-ink)] md:text-4xl">Preguntas frecuentes</h2>
                        <div className="mt-10 divide-y divide-[var(--home-border)] border-y border-[var(--home-border)]">
                            {faqs.map((faq) => (
                                <details key={faq.question} className="group py-5">
                                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-5 text-lg font-extrabold text-[var(--home-ink)] [&::-webkit-details-marker]:hidden">
                                        {faq.question}
                                        <span aria-hidden="true" className="text-2xl font-medium text-[var(--home-brand)] transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
                                    </summary>
                                    <p className="max-w-3xl pb-2 pr-12 pt-3 leading-7 text-[var(--home-muted)]">{faq.answer}</p>
                                </details>
                            ))}
                        </div>
                        <p className="mt-6 text-center text-sm text-[var(--home-muted)]">
                            ¿Quieres entender mejor el proceso? Lee{' '}
                            <Link href="/blog/agente-de-aduanas-vs-agencia-de-carga" className="font-bold text-[var(--home-brand)] underline underline-offset-4">agente de aduanas vs. agencia de carga</Link>
                            {' '}o{' '}
                            <Link href="/blog/como-importar-por-primera-vez-en-peru" className="font-bold text-[var(--home-brand)] underline underline-offset-4">cómo importar por primera vez</Link>.
                        </p>
                    </div>
                </Container>
            </section>

            {/* 7. Cierre */}
            <section aria-labelledby="despacho-cierre-title" className="bg-gradient-to-br from-[var(--brand-panel)] to-[var(--brand-deep)] py-16 text-white md:py-20">
                <Container size="lg" className="text-center">
                    <h2 id="despacho-cierre-title" className="text-balance text-3xl font-extrabold tracking-[-0.03em] md:text-5xl">Cuéntanos de tu carga y te decimos el siguiente paso</h2>
                    <p className="mx-auto mt-5 max-w-[56ch] text-lg leading-8 text-slate-300">Revisar tu caso no tiene costo. Antes de empezar recibes por escrito el alcance y el precio.</p>
                    <div className="mt-8 flex justify-center">
                        <WhatsAppLink route="agenciamiento-aduanas-cierre" messageKey="aduanas" customMessageBody={despachoMessage} variant="button" className="min-h-14 justify-center px-8 text-lg">
                            Cotizar mi despacho por WhatsApp
                        </WhatsAppLink>
                    </div>
                    <nav aria-label="Servicios relacionados" className="mt-10 border-t border-white/15 pt-6 text-sm text-slate-300">
                        <span>¿Necesitas algo más? </span>
                        {relatedServices.map((service, index) => (
                            <span key={service.href}>
                                {index > 0 && <span aria-hidden="true"> · </span>}
                                <Link href={service.href} className="font-semibold text-white underline-offset-4 hover:underline">{service.label}</Link>
                            </span>
                        ))}
                    </nav>
                </Container>
            </section>
        </>
    );
}
