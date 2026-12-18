import { Container } from '@/components/layout';
import { WhatsAppLink } from '@/components/tracking';

const steps = [
    { title: 'Escribes tu caso', description: 'Con tus palabras. No necesitas saber el nombre técnico del servicio ni tener todos los documentos.' },
    { title: 'Te responde un ejecutivo', description: 'En menos de 1 hora en horario de atención. Si falta algún dato, te lo pedimos.' },
    { title: 'Recibes el siguiente paso', description: 'Qué servicio corresponde, qué falta para cotizar y quién se encarga de cada parte.' },
] as const;

const checklist = ['Qué mercancía es', 'Origen y destino', 'Peso o volumen aproximado', 'En qué etapa estás'] as const;

const exampleMessage = 'Hola, quiero importar 300 kg de repuestos desde China. Ya tengo proforma del proveedor y necesito saber qué servicio me conviene.';

/**
 * Sección que explica qué pasa al escribir por WhatsApp y reduce la duda antes del primer mensaje.
 * Solo usa información verificable del servicio (tiempos y proceso); el mensaje de ejemplo está marcado como ejemplo.
 */
export function WhatsAppStart() {
    return (
        <section aria-labelledby="whatsapp-inicio-titulo" className="border-b border-[var(--home-border-soft)] bg-white py-16 md:py-20">
            <Container size="xl">
                <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
                    <div>
                        <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-[var(--home-brand)]">Cómo empieza</p>
                        <h2 id="whatsapp-inicio-titulo" className="mt-3 text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-[var(--home-ink)] md:text-5xl">Un mensaje de WhatsApp es suficiente para empezar</h2>
                        <ol className="mt-8 space-y-6">
                            {steps.map((step, index) => (
                                <li key={step.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4">
                                    <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-sm font-black text-emerald-700 ring-1 ring-inset ring-emerald-200">{index + 1}</span>
                                    <div>
                                        <p className="text-lg font-extrabold text-[var(--home-ink)]">{step.title}</p>
                                        <p className="mt-1 leading-7 text-[var(--home-muted)]">{step.description}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <WhatsAppLink route="home-como-empieza" messageKey="asesoria_gratis" variant="button" className="min-h-14 justify-center px-8">Escribir mi caso por WhatsApp</WhatsAppLink>
                            <p className="text-sm font-semibold text-[var(--home-muted)]">Sin costo y sin compromiso</p>
                        </div>
                    </div>

                    <div className="rounded-[1.75rem] border border-[var(--home-border-soft)] bg-[#F5F3EA] p-6 sm:p-8">
                        <p className="text-sm font-extrabold text-[var(--home-ink)]">Ten a mano, si lo sabes:</p>
                        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                            {checklist.map((item) => (
                                <li key={item} className="flex items-center gap-2 text-[var(--home-ink)]"><span aria-hidden="true" className="font-bold text-emerald-600">✓</span>{item}</li>
                            ))}
                        </ul>
                        <p className="mt-3 text-sm text-[var(--home-muted)]">Si te falta algo, escríbenos igual. Te ayudamos a completarlo.</p>
                        <figure className="mt-7">
                            <figcaption className="text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--home-muted)]">Ejemplo de mensaje</figcaption>
                            <div className="mt-3 ml-auto max-w-[22rem] rounded-2xl rounded-tr-sm bg-[#DCF8C6] px-4 py-3 text-[15px] leading-6 text-[#10271e] shadow-sm">{exampleMessage}</div>
                        </figure>
                    </div>
                </div>
            </Container>
        </section>
    );
}
