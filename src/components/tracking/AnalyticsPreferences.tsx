'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import {
    clarityId, getAnalyticsPreference, setAnalyticsPreference, subscribeToAnalyticsPreference,
} from './analyticsConsent';
import { startAnalyticsVendors, stopAnalyticsVendors } from './analyticsVendors';
import { capturePostHogPage, revokePostHog } from './posthog';

const getServerPreference = () => undefined;

type Decision = 'accepted' | 'rejected';

function ConsentQuestion({ save }: { save: (value: Decision) => void }) {
    return (
        <>
            <p className="text-sm leading-5 text-slate-700">
                {clarityId
                    ? '¿Nos permites medir visitas y clics y grabar la navegación para mejorar el sitio?'
                    : '¿Nos permites medir visitas y clics para mejorar el sitio?'}
                {' Puedes cambiarlo en el pie de página.'}
            </p>
            <div className="flex shrink-0 flex-wrap gap-2">
                <button type="button" onClick={() => save('accepted')} className="min-h-11 rounded-lg border border-slate-500 px-4 text-sm font-semibold hover:bg-slate-100">
                    Aceptar
                </button>
                <button type="button" onClick={() => save('rejected')} className="min-h-11 rounded-lg border border-slate-500 px-4 text-sm font-semibold hover:bg-slate-100">
                    Rechazar
                </button>
            </div>
        </>
    );
}

// These pages render the first-visit prompt in the content flow, after their primary actions.
const inlinePaths = ['/', '/servicios', '/evaluar'];

export function InlineAnalyticsPrompt() {
    const preference = useSyncExternalStore(subscribeToAnalyticsPreference, getAnalyticsPreference, getServerPreference);
    if (preference !== null) return null;

    return (
        <aside aria-label="Preferencias de analítica" className="analytics-inline border-y border-slate-200 bg-slate-50 text-slate-900">
            <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <ConsentQuestion save={setAnalyticsPreference} />
            </div>
        </aside>
    );
}

export function AnalyticsPreferences() {
    const preference = useSyncExternalStore(subscribeToAnalyticsPreference, getAnalyticsPreference, getServerPreference);
    const pathname = usePathname();
    const [editing, setEditing] = useState(false);
    const preferencesButton = useRef<HTMLButtonElement>(null);
    const wasAccepted = useRef(false);

    useEffect(() => {
        if (preference === 'accepted') startAnalyticsVendors();
        else if (wasAccepted.current || preference === 'rejected') {
            revokePostHog();
            stopAnalyticsVendors();
        }
        wasAccepted.current = preference === 'accepted';
    }, [preference]);

    useEffect(() => {
        if (preference === 'accepted' && pathname) capturePostHogPage(pathname);
    }, [preference, pathname]);

    if (preference === undefined) return null;

    function save(value: 'accepted' | 'rejected') {
        setAnalyticsPreference(value);
        if (editing) preferencesButton.current?.focus();
        setEditing(false);
    }

    const inline = inlinePaths.includes(pathname.replace(/\/$/, '') || '/');
    const showPanel = editing || (preference === null && !inline);

    return (
        <div className="bg-slate-950 px-4 py-3 text-center text-slate-300">
            <button
                ref={preferencesButton}
                type="button"
                aria-expanded={showPanel}
                onClick={() => setEditing(true)}
                className="min-h-11 rounded-lg px-3 text-sm underline underline-offset-4 hover:text-white"
            >
                Preferencias de analítica
            </button>
            {showPanel && (
                <section
                    aria-label="Preferencias de analítica"
                    className="analytics-panel fixed inset-x-0 bottom-0 z-[60] max-h-[45dvh] overflow-auto border border-slate-200 bg-white px-4 pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))] text-left text-slate-900 shadow-xl sm:inset-x-auto sm:right-4 sm:bottom-4 sm:w-[22rem] sm:rounded-2xl"
                >
                    <h2 className="sr-only">Preferencias de analítica</h2>
                    {clarityId && preference === 'accepted' && (
                        <p className="mt-2 text-sm text-slate-700">
                            Si retiras el permiso, la página se recargará para detener la grabación.
                        </p>
                    )}
                    <div className="flex flex-col gap-3">
                        <ConsentQuestion save={save} />
                        {editing && (
                            <button type="button" onClick={() => { setEditing(false); preferencesButton.current?.focus(); }} className="min-h-11 px-3 text-sm underline">
                                Cerrar
                            </button>
                        )}
                    </div>
                </section>
            )}
        </div>
    );
}
