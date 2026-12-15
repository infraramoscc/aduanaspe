'use client';

import { type FormEvent, type ReactNode, useRef, useState } from 'react';
import { Button, Card, CardContent } from '@/components/ui';
import { cn } from '@/lib/utils';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

interface FormBaseProps {
    children?: ReactNode;
    steps?: { label: string; content: ReactNode }[];
    onSubmit: (data: FormData) => Promise<void>;
    successMessage?: string;
    errorMessage?: string;
    className?: string;
    submitLabel?: string;
}

function FormBase({
    children,
    steps,
    onSubmit,
    successMessage = '¡Mensaje enviado correctamente! Nos pondremos en contacto contigo pronto.',
    errorMessage = 'Hubo un error al enviar el formulario. Por favor, intenta nuevamente.',
    className,
    submitLabel = 'Enviar solicitud',
}: FormBaseProps) {
    const [status, setStatus] = useState<FormStatus>('idle');

    const [step, setStep] = useState(0);
    const heading = useRef<HTMLHeadingElement>(null);
    const lastStep = !steps || step === steps.length - 1;

    function goToStep(index: number) {
        setStatus('idle');
        setStep(index);
        requestAnimationFrame(() => {
            heading.current?.focus({ preventScroll: true });
            heading.current?.scrollIntoView({ block: 'nearest' });
        });
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (steps) {
            const invalid = e.currentTarget.querySelector<HTMLInputElement>('[data-step]:not([hidden]) :is(input, select, textarea):invalid');
            if (invalid) {
                invalid.reportValidity();
                return;
            }
            if (!lastStep) {
                goToStep(step + 1);
                return;
            }
        }
        setStatus('loading');

        try {
            const formData = new FormData(e.currentTarget);
            await onSubmit(formData);
            setStatus('success');
        } catch {
            setStatus('error');
        }
    };

    if (status === 'success') {
        return (
            <Card className={cn('max-w-xl mx-auto', className)}>
                <CardContent className="p-8 text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                        <svg
                            className="h-8 w-8 text-emerald-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                            />
                        </svg>
                    </div>
                    <h3 className="mb-2 text-xl font-semibold text-slate-900">¡Enviado!</h3>
                    <p role="status" className="text-slate-600">{successMessage}</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className={cn('max-w-xl mx-auto', className)}>
            <CardContent className={steps ? 'p-5 md:p-8' : 'p-6 md:p-8'}>
                <form onSubmit={handleSubmit} noValidate={!!steps} className="space-y-5" data-clarity-mask="True">
                    {steps && (
                        <>
                            <h2 ref={heading} tabIndex={-1} aria-live="polite" className="scroll-mt-36 text-xl font-bold text-slate-950 outline-none">
                                <span className="mb-1 block text-sm font-semibold text-indigo-800">Paso {step + 1} de {steps.length}</span>
                                {steps[step].label}
                            </h2>
                            <div aria-hidden="true" className="flex gap-2">
                                {steps.map((item, index) => (
                                    <span key={item.label} className={cn('h-1.5 flex-1 rounded-full', index <= step ? 'bg-indigo-800' : 'bg-slate-200')} />
                                ))}
                            </div>
                            {steps.map((item, index) => (
                                <div key={item.label} data-step={index} hidden={index !== step} className="space-y-4">
                                    {item.content}
                                </div>
                            ))}
                        </>
                    )}
                    {children}

                    {status === 'error' && (
                        <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            {errorMessage}
                        </div>
                    )}

                    {steps && step > 0 && (
                        <button type="button" disabled={status === 'loading'} onClick={() => goToStep(step - 1)} className="min-h-11 font-semibold text-indigo-800 underline underline-offset-4">
                            Volver al paso anterior
                        </button>
                    )}
                    <Button
                        type="submit"
                        disabled={status === 'loading'}
                        variant="primary"
                        size="lg"
                        className="w-full"
                    >
                        {status === 'loading' ? (
                            <span className="inline-flex items-center gap-2">
                                <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                    />
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                    />
                                </svg>
                                Enviando...
                            </span>
                        ) : (
                            lastStep ? submitLabel : 'Continuar'
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}

export { FormBase, type FormBaseProps };
