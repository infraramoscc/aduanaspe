import { SiteIcon } from '@/components/ui/SiteIcon';
import { InlineAnalyticsPrompt } from '@/components/tracking/AnalyticsPreferences';
import type { Metadata } from 'next';
import { Hero, CTASection, EditorialMedia, SplitFeature } from '@/components/sections';
import { JsonLd } from '@/components/seo/JsonLd';
import { GA4_EVENTS, TrackedLink, WhatsAppLink } from '@/components/tracking';
import { Container } from '@/components/layout';
import { serviceGroups } from '@/content/serviceGroups';
import { services } from '@/content/services';
import { mainPageImages } from '@/content/mainPageImages';
import { ROUTES } from '@/lib/routes';
import { generateBreadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
    title: 'Servicios de Aduanas y Logística | AduanasPE',
    description: 'Servicios de agenciamiento de aduanas, carga internacional, transporte, resguardo y consultoría para operaciones de comercio exterior en Perú.',
    alternates: {
        canonical: 'https://aduanaspe.com/servicios/',
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function ServiciosPage() {
    const breadcrumbJsonLd = generateBreadcrumbSchema([
        { name: 'Inicio', url: 'https://aduanaspe.com/' },
        { name: 'Servicios', url: 'https://aduanaspe.com/servicios/' },
    ]);

    return (
        <>
            <JsonLd json={breadcrumbJsonLd} />
            <Hero
                badge="Servicios"
                title="Servicios de aduanas y logística"
                highlightedWord="y logística"
                subtitle="Elige el servicio que necesitas o cuéntanos en qué etapa estás. Te orientamos sin costo."
                size="compact"
                showStats={false}
                showFloatingCards={false}
                editorialImage={mainPageImages.services.hero}
                centered={false}
            >
                <WhatsAppLink route="services-hero" messageKey="general" variant="button">
                    Orientarme por WhatsApp
                </WhatsAppLink>
                <TrackedLink
                    href="#servicios-disponibles"
                    eventName={GA4_EVENTS.CLICK_CTA_TO_SERVICIOS}
                    eventParams={{ location: 'services_hero' }}
                    className="inline-flex min-h-14 items-center justify-center rounded-full border border-[var(--home-border)] bg-white px-7 py-3.5 text-lg font-bold text-[var(--home-ink)] transition-colors hover:border-[var(--home-brand)] hover:text-[var(--home-brand)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--home-brand)]"
                >
                    Ver servicios disponibles
                </TrackedLink>
            </Hero>
            <InlineAnalyticsPrompt />

            <section id="servicios-disponibles" aria-label="Servicios disponibles" className="scroll-mt-32 py-8 md:py-12">
                <Container>
                    <div className="grid gap-10 lg:grid-cols-3 lg:gap-6">
                        {serviceGroups.map(group => (
                            <section key={group.id} id={group.id} className="scroll-mt-32 rounded-2xl target:outline-2 target:outline-offset-8 target:outline-indigo-400">
                                <h2 className="mb-5 flex items-center gap-3 text-xl font-bold text-slate-950">
                                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-indigo-100 text-indigo-900">
                                        <SiteIcon name={group.icon} />
                                    </span>
                                    {group.title}
                                </h2>
                                <ul className="space-y-3">
                                    {group.slugs.map(slug => {
                                        const service = services.find(item => item.slug === slug);
                                        if (!service) return null;
                                        return (
                                            <li key={slug}>
                                                <TrackedLink
                                                    href={`/servicios/${slug}`}
                                                    eventName={GA4_EVENTS.SERVICE_SELECTED}
                                                    eventParams={{ location: 'services_hub', label: slug, service_slug: slug }}
                                                    className="group block rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
                                                >
                                                    <h3 className="flex justify-between gap-3 font-bold text-indigo-900">
                                                        {service.title}<span aria-hidden="true">→</span>
                                                    </h3>
                                                    <p className="mt-2 text-sm leading-6 text-slate-600">{service.summary}</p>
                                                </TrackedLink>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </section>
                        ))}
                    </div>
                </Container>
            </section>

            <SplitFeature
                title="Una operación ordenada empieza antes del despacho"
                description="Revisamos la información comercial y aduanera para identificar requisitos, documentos y próximos pasos antes de coordinar la ejecución."
                imageSide="right"
                image={<EditorialMedia image={mainPageImages.services.middle} />}
            />

            <SplitFeature
                title="Del puerto a tu almacén"
                description="Conectamos la coordinación internacional, el despacho y la entrega local para que tengas un punto de contacto y una secuencia operativa clara."
                imageSide="left"
                image={<EditorialMedia image={mainPageImages.services.lower} aspect="compact" />}
            />

            <CTASection
                title="Si aún no tienes claro qué contratar"
                highlightedWord="qué contratar"
                subtitle="Cuéntanos tu carga, origen y objetivo comercial. Te indicamos el servicio correcto sin hacerte pasar por varias áreas."
            >
                <TrackedLink
                    href={ROUTES.contacto}
                    eventName={GA4_EVENTS.CLICK_CTA_TO_CONTACTO}
                    eventParams={{ location: 'services_final_cta' }}
                    className="inline-flex min-h-14 items-center justify-center rounded-full bg-[var(--home-brand)] px-8 py-4 text-lg font-bold text-white shadow-[0_16px_35px_-18px_rgba(60,55,148,0.8)] transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-[var(--home-brand-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--home-brand)]"
                >
                    Recibir orientación
                </TrackedLink>
            </CTASection>
        </>
    );
}
