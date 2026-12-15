import type { Metadata } from 'next';
import { Container } from '@/components/layout';
import { ToolsExplorer } from '@/components/tools';
import { GA4_EVENTS, TrackedLink, WhatsAppLink } from '@/components/tracking';
import { IMPORT_COST_SIMULATOR_PATH } from '@/content/tools';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
    title: 'Herramientas de Comercio Exterior | AduanasPE',
    description: 'Centro de herramientas de AduanasPE para cálculos, cotizadores, tarifarios y validaciones operativas orientadas al mercado peruano.',
    alternates: {
        canonical: 'https://aduanaspe.com/herramientas/',
    },
    robots: {
        index: false,
        follow: false,
        googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
        },
    },
};

const quickLinks = [
    { label: 'Importación', href: ROUTES.comercioExterior.importacion, color: 'text-[#3c3794] bg-[#ecebff] ring-[rgba(60,55,148,0.14)]' },
    { label: 'Simulador', href: IMPORT_COST_SIMULATOR_PATH, color: 'text-[#0b5f82] bg-[rgba(224,249,255,0.96)] ring-[rgba(0,212,255,0.18)]' },
    { label: 'Documentos', href: ROUTES.comercioExterior.documentosAduaneros, color: 'text-[#cf5858] bg-[rgba(255,228,228,0.96)] ring-[rgba(255,107,107,0.18)]' },
];

export default function HerramientasPage() {
    return (
        <>
            <section className="border-b border-[rgba(23,32,51,0.08)] bg-[radial-gradient(circle_at_top,rgba(60,55,148,0.16),transparent_30%),radial-gradient(circle_at_18%_35%,rgba(0,212,255,0.12),transparent_28%),radial-gradient(circle_at_86%_18%,rgba(255,107,107,0.14),transparent_24%),linear-gradient(180deg,#faf8f3_0%,#f8f6f1_100%)]">
                <Container size="xl" className="py-16 md:py-20">
                    <div className="mx-auto max-w-5xl">
                        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
                            <div className="pt-4">
                                <span className="section-badge bg-white/84">Centro de herramientas</span>
                                <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-950 md:text-6xl">
                                    Herramientas de{' '}
                                    <span className="block text-[#3c3794]">comercio exterior</span>
                                </h1>
                                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                                    Calcula los costos de importar desde China a Perú y consulta las guías para preparar tu compra.
                                </p>

                                <div className="mt-8 flex flex-wrap gap-3">
                                    <a
                                        href={IMPORT_COST_SIMULATOR_PATH}
                                        className="inline-flex items-center justify-center rounded-full bg-[#3c3794] px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(60,55,148,0.24)] transition-transform hover:-translate-y-0.5 hover:bg-[#2f2b77]"
                                    >
                                        Simular costos de importación
                                    </a>
                                    <WhatsAppLink
                                        messageKey="asesoria_gratis"
                                        variant="button"
                                        className="bg-[var(--action-whatsapp)] px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(0,245,160,0.18)] hover:bg-[var(--action-whatsapp-hover)]"
                                    >
                                        Hablar con un ejecutivo
                                    </WhatsAppLink>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="service-card service-card-roomy service-pink">
                                    <div className="pointer-events-none absolute -right-8 top-4 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(60,55,148,0.34)_0%,transparent_68%)] blur-2xl" />
                                    <div className="pointer-events-none absolute -left-8 bottom-0 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.22)_0%,transparent_70%)] blur-2xl" />
                                    <p className="relative z-10 text-sm font-semibold uppercase tracking-[0.18em] text-[#3c3794]">Disponible ahora</p>
                                    <h2 className="relative z-10 mt-5 text-2xl font-bold tracking-tight text-slate-950">Simulador de costos de importación</h2>
                                    <p className="relative z-10 mt-4 text-base leading-7 text-slate-600">
                                        Compara el flete marítimo y aéreo y revisa el desglose de gastos e IGV en dólares.
                                    </p>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-3">
                                    {quickLinks.map((item, index) => (
                                        <TrackedLink
                                            key={item.href}
                                            href={item.href}
                                            eventName={GA4_EVENTS.NAV_CLICK}
                                            eventParams={{ location: 'tools_hero_quick_links', label: item.label }}
                                            className="service-card service-card-compact service-blue px-5 py-5"
                                        >
                                            <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ring-1 ${item.color}`}>
                                                0{index + 1}
                                            </span>
                                            <p className="mt-4 text-base font-semibold text-slate-950">{item.label}</p>
                                        </TrackedLink>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            <ToolsExplorer />

            <section className="border-t border-[rgba(23,32,51,0.08)] bg-[#f8f6f1] py-16 md:py-20">
                <Container size="xl">
                    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
                        <div>
                            <span className="section-badge bg-white/84">Antes de cotizar</span>
                            <h2 className="text-2xl font-bold tracking-tight text-slate-950 md:text-4xl">
                                ¿Qué información necesitas?
                            </h2>
                            <p className="mt-5 leading-7 text-slate-600">
                                Ten a mano el origen, el destino, el peso y las medidas de tu carga. Los resultados son referenciales. Para confirmar una tarifa, consulta con el equipo.
                            </p>
                        </div>

                        <div className="service-card service-card-roomy service-coral">
                            <div className="pointer-events-none absolute inset-x-10 bottom-0 h-24 bg-[radial-gradient(circle,rgba(255,107,107,0.24)_0%,transparent_72%)] blur-3xl" />
                            <p className="relative z-10 text-sm font-semibold uppercase tracking-[0.18em] text-[#cf5858]">
                                ¿No encuentras la herramienta que buscas?
                            </p>
                            <p className="relative z-10 mt-4 text-base leading-7 text-slate-600">
                                Cuéntanos qué necesitas calcular o verificar.
                            </p>
                            <div className="relative z-10 mt-6 flex flex-wrap gap-3">
                                <TrackedLink
                                    href={ROUTES.contacto}
                                    eventName={GA4_EVENTS.CLICK_CTA_TO_CONTACTO}
                                    eventParams={{ location: 'tools_bottom_cta' }}
                                    className="inline-flex items-center justify-center rounded-full bg-indigo-800 px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(255,107,107,0.2)] transition-transform hover:-translate-y-0.5 hover:bg-indigo-900"
                                >
                                    Solicitar una herramienta
                                </TrackedLink>
                                <WhatsAppLink
                                    messageKey="asesoria_gratis"
                                    variant="button"
                                    className="bg-[var(--action-whatsapp)] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(0,245,160,0.18)] hover:bg-[var(--action-whatsapp-hover)]"
                                >
                                    Consultarlo por WhatsApp
                                </WhatsAppLink>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
}
