import { InlineAnalyticsPrompt } from '@/components/tracking/AnalyticsPreferences';
import type { Metadata } from 'next';
import { Container } from '@/components/layout';
import { PrecotizacionForm } from '@/components/forms';
import { WhatsAppLink, TrackedLink, GA4_EVENTS } from '@/components/tracking';

export const metadata: Metadata = {
    title: 'Evaluar Operación | AduanasPE',
    description: 'Envíanos los datos básicos de tu operación logística o aduanera. Confirmaremos viabilidad y alcance sin costo antes de cotizar.',
    alternates: {
        canonical: 'https://aduanaspe.com/evaluar/',
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default async function EvaluarPage({ searchParams }: {
    searchParams: Promise<{ etapa?: string; consulta?: string }>;
}) {
    const { etapa, consulta } = await searchParams;
    const stage = etapa === 'proveedor_listo' ? etapa : undefined;
    return (
        <section className="bg-[var(--home-canvas)]">
            <Container size="lg" className="py-7 sm:py-12">
                <div className="grid items-start gap-6 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
                    <div className="lg:pt-8">
                        <p className="text-sm font-bold text-indigo-800">Evaluación inicial sin costo</p>
                        <h1 className="mt-2 text-3xl leading-tight font-extrabold tracking-tight text-slate-950 sm:text-5xl">Evaluemos tu operación</h1>
                        <p className="mt-3 max-w-lg leading-6 text-slate-700">Te indicamos qué servicio necesitas y qué falta para cotizar. Recibirás una respuesta por correo en un máximo de 24 horas hábiles.</p>
                    </div>
                    <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
                        <PrecotizacionForm
                            key={`${stage}-${consulta}`}
                            variant="home"
                            serviceName="evaluar-page"
                            operationStage={stage}
                            consultation={consulta}
                        />
                    </div>
                    <div className="border-t border-slate-300 pt-6">
                        <h2 className="text-xl font-bold text-slate-950">¿Necesitas atención urgente?</h2>
                        <p className="mt-2 text-slate-700">Por WhatsApp respondemos en menos de una hora durante el horario de atención.</p>
                        <div className="mt-4 flex flex-wrap items-center gap-4">
                            <WhatsAppLink route="evaluar-urgente" messageKey="asesoria_gratis">Hablar por WhatsApp</WhatsAppLink>
                            <TrackedLink href="/contacto" eventName={GA4_EVENTS.NAV_CLICK} eventParams={{ location: 'evaluar_footer', label: 'Contacto general' }} className="inline-flex min-h-11 items-center font-semibold text-indigo-800 underline underline-offset-4">
                                Contacto y horarios
                            </TrackedLink>
                        </div>
                    </div>
                </div>
            </Container>
            <InlineAnalyticsPrompt />
        </section>
    );
}
