'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { WhatsAppLink } from '@/components/tracking';
import { SERVICE_TO_MESSAGE_KEY } from '@/lib/whatsapp';
import { cn } from '@/lib/utils';

/** Distancia de scroll a partir de la cual aparece el botón en el inicio (el hero ya tiene su propio botón). */
const HOME_REVEAL_SCROLL = 480;

function getMessageKey(pathname: string): string {
    const serviceSlug = pathname.match(/^\/servicios\/([^/]+)/)?.[1];
    return (serviceSlug && SERVICE_TO_MESSAGE_KEY[serviceSlug]) || 'asesoria_gratis';
}

/**
 * Botón de WhatsApp fijo en todas las páginas del sitio.
 * En móvil muestra icono + texto corto; en escritorio añade el tiempo de respuesta.
 */
function FloatingWhatsApp() {
    const pathname = usePathname() || '/';
    const isHome = pathname === '/';
    const [scrolledPastHero, setScrolledPastHero] = useState(false);
    const revealed = !isHome || scrolledPastHero;

    useEffect(() => {
        if (!isHome) return;
        const onScroll = () => setScrolledPastHero(window.scrollY > HOME_REVEAL_SCROLL);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [isHome]);

    return (
        <div
            className={cn(
                'fixed bottom-4 right-4 z-40 transition-[opacity,transform] duration-300 md:bottom-6 md:right-6',
                revealed ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
            )}
            aria-hidden={!revealed}
        >
            <WhatsAppLink
                route={`floating${pathname === '/' ? '-home' : pathname.replace(/\//g, '-')}`}
                messageKey={getMessageKey(pathname)}
                variant="button"
                tabIndex={revealed ? undefined : -1}
                className="min-h-14 rounded-full px-5 py-3 text-base shadow-[0_14px_34px_rgba(8,122,85,0.38)]"
            >
                <span className="flex flex-col items-start leading-tight">
                    <span className="font-bold">WhatsApp</span>
                    <span className="hidden text-xs font-medium text-emerald-50 md:block">Menos de 1 h en horario de atención</span>
                </span>
            </WhatsAppLink>
        </div>
    );
}

export { FloatingWhatsApp };
