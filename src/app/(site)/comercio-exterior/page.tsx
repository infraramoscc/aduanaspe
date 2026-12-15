import type { Metadata } from 'next';
import Link from 'next/link';
import { Hero, HubCards, CTASection, EditorialMedia, SplitFeature } from '@/components/sections';
import { JsonLd } from '@/components/seo/JsonLd';
import { IMPORT_COST_SIMULATOR_PATH } from '@/content/tools';
import { comercioExteriorCategories } from '@/content/comercioExterior';
import { ROUTES } from '@/lib/routes';
import { Container } from '@/components/layout';
import { generateBreadcrumbSchema } from '@/lib/schema';
import { mainPageImages } from '@/content/mainPageImages';

export const metadata: Metadata = {
    title: 'Recursos de Comercio Exterior | AduanasPE',
    description: 'Domina la importación y exportación en Perú con guías prácticas, herramientas y recursos sobre regímenes aduaneros y documentación.',
    alternates: {
        canonical: 'https://aduanaspe.com/comercio-exterior/',
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function ComercioExteriorPage() {
    const breadcrumbJsonLd = generateBreadcrumbSchema([
        { name: 'Inicio', url: 'https://aduanaspe.com/' },
        { name: 'Comercio Exterior', url: 'https://aduanaspe.com/comercio-exterior/' },
    ]);

    return (
        <>
            <JsonLd json={breadcrumbJsonLd} />
            <Hero
                badge="Comercio Exterior"
                title="Recursos para importar y exportar con más criterio"
                highlightedWord="más criterio"
                subtitle="Guías prácticas, conceptos clave y herramientas para entender tu operación antes de tomar decisiones."
                size="compact"
                showStats={false}
                showFloatingCards={false}
                editorialImage={mainPageImages.trade.hero}
                centered={false}
            >
                <Link href={ROUTES.comercioExterior.importacion} className="inline-flex min-h-12 items-center rounded-full bg-indigo-800 px-5 font-bold text-white hover:bg-indigo-900">Quiero importar</Link>
                <Link href={ROUTES.comercioExterior.exportacion} className="inline-flex min-h-12 items-center rounded-full border border-indigo-300 bg-white px-5 font-bold text-indigo-900 hover:bg-indigo-50">Quiero exportar</Link>
                <Link href={ROUTES.comercioExterior.documentosAduaneros} className="inline-flex min-h-12 items-center font-semibold text-indigo-900 underline underline-offset-4">Revisar documentos</Link>
            </Hero>

            <HubCards
                badge="Explora"
                title="Guías de comercio exterior"
                items={comercioExteriorCategories}
                basePath="/comercio-exterior"
                columns={2}
            />

            <SplitFeature
                title="Primero entiende tu operación"
                description="Origen, producto, valor, permisos y modalidad de transporte cambian las decisiones. Nuestras guías te ayudan a ordenar esas variables antes de cotizar."
                imageSide="right"
                image={<EditorialMedia image={mainPageImages.trade.middle} />}
            />

            <SplitFeature
                title="Convierte información en una decisión práctica"
                description="Usa calculadoras, comparativas y guías como punto de partida; cuando el caso lo requiera, revisamos contigo los datos concretos de la operación."
                imageSide="left"
                image={<EditorialMedia image={mainPageImages.trade.lower} aspect="compact" />}
            />

            <section className="bg-indigo-50 py-12">
                <Container>
                    <h2 className="text-3xl font-bold text-slate-950">¿Cuánto cuesta importar desde China?</h2>
                    <p className="mt-3 text-slate-700">Estima el flete y los gastos logísticos hasta Perú por vía marítima o aérea.</p>
                    <Link href={IMPORT_COST_SIMULATOR_PATH} className="mt-5 inline-flex min-h-12 items-center rounded-full bg-indigo-800 px-6 font-bold text-white hover:bg-indigo-900">Simular costos de importación</Link>
                </Container>
            </section>

            <CTASection
                title="¿Necesitas ayuda personalizada?"
                subtitle="La teoría ayuda, pero revisar tu caso concreto acelera mucho más. Solicita un diagnóstico inicial de tu operación."
            >
                <Link href={ROUTES.contacto} className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-bold text-indigo-900 ring-1 ring-indigo-200">Solicitar orientación</Link>
            </CTASection>
        </>
    );
}
