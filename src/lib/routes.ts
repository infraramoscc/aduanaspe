export const ROUTES = {
    home: '/',
    quienesSomos: '/quienes-somos',
    servicios: {
        index: '/servicios',
        agenciamientoAduanas: '/servicios/agenciamiento-aduanas',
        agenciaCargaInternacional: '/servicios/agencia-de-carga-internacional',
        transporteDeCarga: '/servicios/transporte-de-carga',
        resguardoAduanero: '/servicios/resguardo-aduanero',
        consultoriaAduanera: '/servicios/consultoria-aduanera',
        ajusteValorAduanero: '/servicios/ajuste-de-valor-aduanero',
        multasAduanerasSunat: '/servicios/multas-aduaneras-sunat',
    },
    comercioExterior: {
        index: '/comercio-exterior',
        importacion: '/comercio-exterior/importacion',
        exportacion: '/comercio-exterior/exportacion',
        regimenesAduaneros: '/comercio-exterior/regimenes-aduaneros',
        documentosAduaneros: '/comercio-exterior/documentos-aduaneros',
        acuerdosComerciales: '/comercio-exterior/acuerdos-comerciales',
        importarDesdeChina: '/comercio-exterior/importacion/importar-desde-china',
        importaPuertaAPuerta: '/comercio-exterior/importacion/importa-puerta-a-puerta',
        courierVsCarga: '/comercio-exterior/importacion/courier-vs-carga',
        importarJuguetesUtilesEscritorio: '/comercio-exterior/importacion/importar-juguetes-utiles-escritorio',
    },
    contacto: '/contacto',
    evaluar: '/evaluar',
    blog: '/blog',
    blogPost: (slug: string) => `/blog/${slug}`,
    tools: '/herramientas',
    lp: (slug: string) => `/lp/${slug}`,
} as const;

export const IMPORT_FROM_CHINA_GUIDE = {
    label: 'Importar de China a Perú',
    href: `${ROUTES.blogPost('importar-de-china-a-peru')}/`,
    description: 'Guía de costos, requisitos y simulador de flete.',
} as const;

export const NAV_ITEMS = [
    { label: 'Inicio', href: ROUTES.home },
    { label: 'Quiénes somos', href: ROUTES.quienesSomos },
    { label: 'Servicios', href: ROUTES.servicios.index },
    { label: 'Comercio Exterior', href: ROUTES.comercioExterior.index },
    { label: 'Contacto', href: ROUTES.contacto },
] as const;

export const HEADER_NAV_GROUPS = [
    {
        label: 'Servicios',
        href: ROUTES.servicios.index,
        eyebrow: 'Soluciones operativas',
        description: 'Encuentra el servicio según la etapa de tu operación.',
        columns: [
            {
                title: 'Gestión aduanera',
                links: [
                    {
                        label: 'Agenciamiento de Aduanas',
                        href: ROUTES.servicios.agenciamientoAduanas,
                        description: 'Despacho aduanero, revisión documentaria y seguimiento.',
                    },
                    {
                        label: 'Consultoría Aduanera',
                        href: ROUTES.servicios.consultoriaAduanera,
                        description: 'Clasificación, permisos, TLC y decisiones de riesgo.',
                    },
                    {
                        label: 'Ajuste de Valor Aduanero',
                        href: ROUTES.servicios.ajusteValorAduanero,
                        description: 'Duda razonable, sustento del valor declarado y ajustes SUNAT.',
                    },
                    {
                        label: 'Multas Aduaneras SUNAT',
                        href: ROUTES.servicios.multasAduanerasSunat,
                        description: 'Notificaciones, requerimientos, fiscalización y descargos aduaneros.',
                    },
                    {
                        label: 'Resguardo Aduanero',
                        href: ROUTES.servicios.resguardoAduanero,
                        description: 'Acompañamiento para traslados de mayor exposición.',
                    },
                ],
            },
            {
                title: 'Logística y carga',
                links: [
                    {
                        label: 'Agencia de Carga Internacional',
                        href: ROUTES.servicios.agenciaCargaInternacional,
                        description: 'Flete marítimo o aéreo desde origen hasta destino.',
                    },
                    {
                        label: 'Transporte de Carga',
                        href: ROUTES.servicios.transporteDeCarga,
                        description: 'Retiro y traslado local hasta almacén o punto final.',
                    },
                ],
            },
        ],
        featured: {
            label: 'Primera importación',
            description: 'Si aún no sabes por dónde empezar, te orientamos antes de pagar al proveedor.',
            href: '/oferta/primera-importacion',
        },
    },
    {
        label: 'Importar / Exportar',
        href: ROUTES.comercioExterior.index,
        eyebrow: 'Guías de comercio exterior',
        description: 'Rutas rápidas para resolver dudas frecuentes antes de mover carga.',
        columns: [
            {
                title: 'Importación',
                links: [
                    IMPORT_FROM_CHINA_GUIDE,
                    {
                        label: 'Rutas de importación',
                        href: ROUTES.comercioExterior.importacion,
                        description: 'Guía principal para elegir modalidad y siguiente paso.',
                    },
                    {
                        label: 'Asesoría para importar desde China',
                        href: ROUTES.comercioExterior.importarDesdeChina,
                        description: 'Pasos clave antes de comprar a un proveedor chino.',
                    },
                    {
                        label: 'Importa Puerta a Puerta',
                        href: ROUTES.comercioExterior.importaPuertaAPuerta,
                        description: 'Servicio integral desde origen hasta tu almacén.',
                    },
                    {
                        label: 'Juguetes y útiles de escritorio',
                        href: ROUTES.comercioExterior.importarJuguetesUtilesEscritorio,
                        description: 'Rotulado, permisos, ensayos y revisión sanitaria.',
                    },
                ],
            },
            {
                title: 'Comparar y documentar',
                links: [
                    {
                        label: 'Courier vs Carga',
                        href: ROUTES.comercioExterior.courierVsCarga,
                        description: 'Cuándo conviene usar courier y cuándo elegir carga formal.',
                    },
                    {
                        label: 'Exportación',
                        href: ROUTES.comercioExterior.exportacion,
                        description: 'Conceptos base para preparar una salida al exterior.',
                    },
                    {
                        label: 'Regímenes Aduaneros',
                        href: ROUTES.comercioExterior.regimenesAduaneros,
                        description: 'Opciones aduaneras según finalidad y operación.',
                    },
                    {
                        label: 'Documentos Aduaneros',
                        href: ROUTES.comercioExterior.documentosAduaneros,
                        description: 'Factura, packing list, BL/AWB y consistencia documental.',
                    },
                ],
            },
        ],
        featured: {
            label: 'Calcular antes de comprar',
            description: 'Usa herramientas para estimar tributos, costos y documentos antes de cerrar trato.',
            href: ROUTES.tools,
        },
    },
    {
        label: 'Recursos',
        href: ROUTES.blog,
        eyebrow: 'Aprende y calcula',
        description: 'Contenido y herramientas para decidir con más contexto.',
        columns: [
            {
                title: 'Biblioteca',
                links: [
                    {
                        label: 'Acuerdos comerciales',
                        href: ROUTES.comercioExterior.acuerdosComerciales,
                        description: 'Aprende sobre origen, preferencias y certificados por acuerdo.',
                    },
                    {
                        label: 'Blog AduanasPE',
                        href: ROUTES.blog,
                        description: 'Guías prácticas para importadores y exportadores.',
                    },
                    {
                        label: 'Herramientas',
                        href: ROUTES.tools,
                        description: 'Calculadoras y validadores para preparar operaciones.',
                    },
                ],
            },
            {
                title: 'Herramientas destacadas',
                links: [
                    {
                        label: 'Calculadora de tributos',
                        href: '/herramientas/calculadora-tributos-importacion',
                        description: 'En preparación. Consulta el alcance previsto.',
                    },
                    {
                        label: 'Simulador de costos',
                        href: '/herramientas/simulador-costos-importacion',
                        description: 'Estima costo total antes de importar.',
                    },
                    {
                        label: 'Buscador de partidas',
                        href: '/herramientas/buscador-partidas-arancelarias',
                        description: 'En preparación. Consulta el alcance previsto.',
                    },
                ],
            },
        ],
        featured: IMPORT_FROM_CHINA_GUIDE,
    },
] as const;
