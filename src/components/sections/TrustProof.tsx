import Image from 'next/image';
import { Container } from '@/components/layout';
import { hasAnyTrustProof, trustProof } from '@/content/trustProof';

const showPending = process.env.NODE_ENV !== 'production';

function PendingSlot({ label, hint }: { label: string; hint: string }) {
    if (!showPending) return null;
    return (
        <div className="flex min-h-28 flex-col justify-center rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50 p-5 text-left">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-amber-700">Pendiente · {label}</p>
            <p className="mt-1 text-sm leading-6 text-amber-900">{hint}</p>
        </div>
    );
}

/**
 * Bloque de pruebas de confianza: cifras, testimonios, logos y credenciales.
 * Lee los datos de src/content/trustProof.ts. Sin datos reales no se muestra en producción.
 */
export function TrustProof() {
    if (!hasAnyTrustProof && !showPending) return null;
    const { stats, testimonials, clientLogos, customsAgentNumber, officeAddress } = trustProof;

    return (
        <section aria-labelledby="respaldo-titulo" className="border-b border-[var(--home-border-soft)] bg-white py-16 md:py-20">
            <Container size="xl">
                <div className="max-w-3xl">
                    <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-[var(--home-brand)]">Respaldo</p>
                    <h2 id="respaldo-titulo" className="mt-3 text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-[var(--home-ink)] md:text-5xl">Quiénes confían en nosotros</h2>
                </div>

                {/* Cifras */}
                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.length > 0
                        ? stats.map((stat) => (
                            <div key={stat.label} className="rounded-2xl border border-[var(--home-border-soft)] bg-[var(--home-canvas)] p-6">
                                <p className="text-4xl font-extrabold tracking-[-0.03em] text-[#3C3794]">{stat.value}</p>
                                <p className="mt-2 text-sm font-semibold leading-5 text-[var(--home-muted)]">{stat.label}</p>
                            </div>
                        ))
                        : <PendingSlot label="Cifras" hint="Años operando, despachos realizados o clientes atendidos (datos reales)." />}
                </div>

                {/* Testimonios */}
                <div className="mt-8 grid gap-5 md:grid-cols-3">
                    {testimonials.length > 0
                        ? testimonials.map((t) => (
                            <figure key={t.name} className="flex flex-col rounded-2xl border border-[var(--home-border-soft)] bg-white p-6 shadow-sm">
                                <blockquote className="flex-1 text-base leading-7 text-[var(--home-ink)]">“{t.quote}”</blockquote>
                                <figcaption className="mt-5 border-t border-[var(--home-border-soft)] pt-4 text-sm">
                                    <strong className="block text-[var(--home-ink)]">{t.name}</strong>
                                    <span className="text-[var(--home-muted)]">{t.role}{t.company ? ` · ${t.company}` : ''}</span>
                                </figcaption>
                            </figure>
                        ))
                        : <PendingSlot label="Testimonios" hint="2 o 3 testimonios reales con nombre, cargo y empresa, con permiso del cliente." />}
                </div>

                {/* Logos */}
                {clientLogos.length > 0 ? (
                    <ul className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6" aria-label="Clientes">
                        {clientLogos.map((logo) => (
                            <li key={logo.name}><Image src={logo.src} alt={logo.name} width={logo.width} height={logo.height} className="h-10 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" /></li>
                        ))}
                    </ul>
                ) : (
                    <div className="mt-8"><PendingSlot label="Logos de clientes" hint="Logos con autorización de uso, en formato SVG o PNG." /></div>
                )}

                {/* Credenciales */}
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    {customsAgentNumber
                        ? <p className="rounded-2xl bg-[#ECEBFF] p-5 text-sm leading-6 text-[var(--home-ink)]"><strong>Agente de aduanas autorizado por SUNAT</strong><br />Registro N.° {customsAgentNumber}</p>
                        : <PendingSlot label="Número de agente de aduanas" hint="Registro oficial ante SUNAT." />}
                    {officeAddress
                        ? <p className="rounded-2xl bg-[#ECEBFF] p-5 text-sm leading-6 text-[var(--home-ink)]"><strong>Oficina</strong><br />{officeAddress}</p>
                        : <PendingSlot label="Dirección" hint="Dirección física de la oficina en Callao." />}
                </div>
            </Container>
        </section>
    );
}
