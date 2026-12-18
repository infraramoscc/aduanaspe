import { SiteIcon } from '@/components/ui/SiteIcon';
import type { Metadata } from 'next';
import { Container } from '@/components/layout';
import { Hero, TrustBar } from '@/components/sections';
import { ContactoForm } from '@/components/forms';
import { TrackedLink, WhatsAppLink, GA4_EVENTS } from '@/components/tracking';
import { FaqJsonLd } from '@/components/seo/FaqJsonLd';
import { trustProof } from '@/content/trustProof';

const showPending = process.env.NODE_ENV !== 'production';

export const metadata: Metadata = {
    title: 'Contacto y Cotizaciones | AduanasPE',
    description: 'Escríbenos por WhatsApp o déjanos tus datos para cotizar servicios de aduanas, carga internacional y comercio exterior en Perú.',
    alternates: {
        canonical: 'https://aduanaspe.com/contacto/',
    },
    robots: {
        index: true,
        follow: true,
    },
};

// Información de contacto
const contactInfo = {
    whatsapp: '+51 944 785 974',
    location: 'Callao, Perú',
    workMode: 'Atención 100% remota – Clientes de todo el Perú',
};

// Horarios (hora de Perú). Cada fila es un tramo distinto para que no se superpongan.
const schedules = [
    { days: 'Lunes a viernes', hours: '8:00 am – 6:00 pm', scope: 'Atención general y cotizaciones' },
    { days: 'Lunes a viernes', hours: '6:00 pm – 10:00 pm', scope: 'Solo cotizaciones' },
    { days: 'Sábados', hours: '8:00 am – 12:00 pm', scope: 'Cotizaciones' },
    { days: 'Domingos y feriados', hours: 'Sin atención', scope: 'Retomamos tu consulta el siguiente día hábil' },
];

const channels = [
    {
        id: 'whatsapp',
        title: 'WhatsApp',
        response: 'Respuesta en menos de 1 hora',
        when: ['Tienes una duda puntual o quieres orientación rápida', 'Tu carga ya está en camino o el caso es urgente', 'Quieres hacer seguimiento a una operación en curso'],
    },
    {
        id: 'formulario',
        title: 'Formulario (respuesta por correo)',
        response: 'Respuesta en hasta 24 horas hábiles',
        when: ['Quieres describir tu caso con detalle', 'Prefieres recibir la respuesta por escrito', 'Necesitas compartirla con tu equipo o proveedor'],
    },
] as const;

const faqs = [
    { question: '¿Cuánto demoran en responder?', answer: 'Por WhatsApp respondemos en menos de 1 hora durante el horario de atención. Por correo, el plazo de respuesta es de hasta 24 horas hábiles.' },
    { question: '¿Atienden los fines de semana?', answer: 'Los sábados atendemos cotizaciones de 8:00 am a 12:00 pm. Domingos y feriados no laboramos.' },
    { question: '¿Atienden a clientes de provincia?', answer: 'Sí, atendemos clientes de todo el Perú. Trabajamos 100% remoto.' },
    { question: '¿La asesoría tiene costo?', answer: 'No, la asesoría sin costo no tiene compromiso. Si luego tu caso requiere gestión especializada o un análisis más complejo, te presentamos la opción adecuada.' },
];

export default function ContactoPage() {
    return (
        <>
            <FaqJsonLd faqs={faqs} />
            <Hero
                badge="Contacto"
                title="Cuéntanos qué necesitas resolver"
                highlightedWord="resolver"
                subtitle="¿Tienes una duda o una operación en marcha? Escríbenos por WhatsApp: es nuestro canal principal. Si prefieres dejar tu consulta, también puedes usar el formulario."
                size="compact"
                showStats={false}
                showFloatingCards={false}
                centered={true}
                footer={
                    <TrustBar
                        variant="clean"
                        points={[
                            { title: 'WhatsApp prioritario', description: 'En menos de 1 hora en horario de atención' },
                            { title: 'Atención remota', description: 'Clientes de todo el Perú' },
                            { title: 'Asesoría sin costo', description: 'Sin compromiso' },
                            { title: 'Callao, Perú', description: 'Base operativa' },
                        ]}
                    />
                }
            >
                <WhatsAppLink route="contacto" messageKey="asesoria_gratis" variant="button">
                    Resolver mis dudas por WhatsApp
                </WhatsAppLink>
                <TrackedLink
                    href="#contacto-form"
                    eventName={GA4_EVENTS.CLICK_CTA_TO_CONTACTO}
                    eventParams={{ location: 'contact_hero' }}
                    className="inline-flex items-center justify-center rounded-full border-2 border-slate-200 bg-white px-8 py-4 text-lg font-semibold text-slate-900 transition-all hover:border-[#3C3794] hover:bg-[#ECEBFF] hover:text-[#3C3794]"
                >
                    Escribir por formulario
                </TrackedLink>
            </Hero>

            <section aria-labelledby="canales-titulo" className="py-16">
                <Container id="contacto-info">
                    <h2 id="canales-titulo" className="text-2xl font-bold text-slate-900 md:text-3xl">¿Qué canal te conviene?</h2>
                    <p className="mt-2 max-w-2xl text-slate-600">Los dos llegan al mismo equipo. Elige según lo rápido que necesites la respuesta.</p>
                    <div className="mt-8 grid gap-6 md:grid-cols-2">
                        {channels.map((channel) => {
                            const isWhatsApp = channel.id === 'whatsapp';
                            return (
                                <div key={channel.id} className={isWhatsApp ? 'flex flex-col rounded-2xl border-2 border-emerald-200 bg-emerald-50/60 p-6' : 'flex flex-col rounded-2xl border border-slate-200 bg-white p-6'}>
                                    <div className="flex items-center gap-3">
                                        <SiteIcon name={isWhatsApp ? 'advice' : 'briefcase'} size={28} />
                                        <h3 className="text-xl font-semibold text-slate-900">{channel.title}</h3>
                                    </div>
                                    <p className={isWhatsApp ? 'mt-3 text-sm font-bold text-emerald-800' : 'mt-3 text-sm font-bold text-[#3C3794]'}>{channel.response} <span className="font-medium text-slate-600">en horario de atención</span></p>
                                    <p className="mt-4 text-sm font-semibold text-slate-900">Úsalo si:</p>
                                    <ul className="mt-2 flex-1 space-y-2 text-slate-600">
                                        {channel.when.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className={isWhatsApp ? 'text-emerald-600' : 'text-[#3C3794]'}>✓</span>{item}</li>)}
                                    </ul>
                                    <div className="mt-6">
                                        {isWhatsApp ? (
                                            <div className="flex flex-wrap items-center gap-4">
                                                <WhatsAppLink route="contacto" messageKey="asesoria_gratis" variant="button" className="max-w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700">Abrir WhatsApp</WhatsAppLink>
                                                <span className="text-lg font-bold text-slate-900">{contactInfo.whatsapp}</span>
                                            </div>
                                        ) : (
                                            <TrackedLink href="#contacto-form" eventName={GA4_EVENTS.CLICK_CTA_TO_CONTACTO} eventParams={{ location: 'contact_channels' }} className="inline-flex min-h-11 items-center font-bold text-[#3C3794] underline underline-offset-4">Ir al formulario</TrackedLink>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
                        <div className="min-w-0 space-y-8">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900">Horarios de atención</h2>
                                <p className="mt-2 text-sm text-slate-600">Hora de Perú. Si escribes fuera de horario, retomamos tu consulta en la siguiente jornada.</p>
                                <table className="mt-5 w-full overflow-hidden rounded-2xl border border-slate-200 text-left text-sm">
                                    <thead className="bg-slate-50 text-xs uppercase tracking-[0.08em] text-slate-500">
                                        <tr><th scope="col" className="px-4 py-3 font-semibold">Día</th><th scope="col" className="px-4 py-3 font-semibold">Horario</th><th scope="col" className="px-4 py-3 font-semibold">Qué atendemos</th></tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-200">
                                        {schedules.map((row) => (
                                            <tr key={`${row.days}-${row.hours}`}>
                                                <th scope="row" className="px-4 py-3 font-semibold text-slate-900">{row.days}</th>
                                                <td className="whitespace-nowrap px-4 py-3 text-slate-700">{row.hours}</td>
                                                <td className="px-4 py-3 text-slate-600">{row.scope}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="rounded-2xl border border-slate-200 p-6">
                                <div className="flex items-start gap-4">
                                    <SiteIcon name="pin" size={28} />
                                    <div>
                                        <h3 className="text-lg font-semibold text-slate-900">Ubicación</h3>
                                        <p className="mt-1 font-medium text-slate-900">{trustProof.officeAddress ?? contactInfo.location}</p>
                                        <p className="mt-1 text-slate-600">{contactInfo.workMode}</p>
                                        {trustProof.customsAgentNumber && <p className="mt-3 text-sm text-slate-600">Agente de aduanas autorizado por SUNAT · Registro N.° {trustProof.customsAgentNumber}</p>}
                                        {showPending && (!trustProof.officeAddress || !trustProof.customsAgentNumber) && (
                                            <p className="mt-3 rounded-lg border border-dashed border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">Pendiente: dirección completa y número de agente de aduanas (src/content/trustProof.ts).</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div id="contacto-form" className="scroll-mt-28 min-w-0">
                            <div className="mb-6">
                                <h2 className="mb-2 text-2xl font-bold text-slate-900">Escríbenos y te respondemos por correo</h2>
                                <p className="text-slate-600">Describe tu caso con tus palabras. No necesitas saber qué servicio contratar ni adjuntar documentos para empezar.</p>
                            </div>
                            <ContactoForm title="" />
                        </div>
                    </div>
                </Container>
            </section>

            {/* FAQ rápido */}
            <section className="py-16 bg-slate-50">
                <Container>
                    <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">
                        Preguntas <span className="gradient-text">Frecuentes</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        {faqs.map((faq) => (
                            <div key={faq.question} className="rounded-2xl border border-slate-200 bg-white p-6">
                                <h3 className="mb-2 font-semibold text-slate-900">{faq.question}</h3>
                                <p className="leading-7 text-slate-600">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
        </>
    );
}
