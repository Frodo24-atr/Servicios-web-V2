import {
  CalculatorAddonOption,
  CalculatorPreviewKey,
  CalculatorPreviewMeta,
  CalculatorTierConfig,
  Language,
  WebTierId,
} from '../types';

export function getCalculatorTiers(lang: Language): Record<WebTierId, CalculatorTierConfig> {
  if (lang === 'en') {
    return {
      basic: {
        id: 'basic',
        name: 'Basic Web (One-Page)',
        shortName: 'One-Page',
        description: 'Focused single-page commercial website to present services and capture inquiries.',
        basePriceUsd: 390,
        standardTimeline: '5–7 business days (est.)',
        expressTimeline: '3–5 business days (est.)',
        expressPriceUsd: 120,
      },
      multipage: {
        id: 'multipage',
        name: 'Corporate Multi-Page Web',
        shortName: 'Corporate',
        description: 'Multi-section institutional website built for service clarity and organic search.',
        basePriceUsd: 890,
        standardTimeline: '12–18 business days (est.)',
        expressTimeline: '7–10 business days (est.)',
        expressPriceUsd: 240,
      },
      ecommerce: {
        id: 'ecommerce',
        name: 'Custom E-Commerce',
        shortName: 'E-Commerce',
        description: 'Custom online store with product catalog, cart, checkout, and payment integration.',
        basePriceUsd: 1490,
        standardTimeline: '3–4 weeks (est.)',
        expressTimeline: '2–3 weeks (est.)',
        expressPriceUsd: 350,
      },
    };
  }

  return {
    basic: {
      id: 'basic',
      name: 'Web Básica (Una Página)',
      shortName: 'One-Page',
      description: 'Sitio comercial directo en una sola página para presentar tu propuesta y captar consultas.',
      basePriceUsd: 390,
      standardTimeline: '5–7 días hábiles (est.)',
      expressTimeline: '3–5 días hábiles (est.)',
      expressPriceUsd: 120,
    },
    multipage: {
      id: 'multipage',
      name: 'Web Multi-Página Corporativa',
      shortName: 'Corporativa',
      description: 'Sitio institucional con múltiples vistas para detallar servicios y fortalecer tu posicionamiento.',
      basePriceUsd: 890,
      standardTimeline: '12–18 días hábiles (est.)',
      expressTimeline: '7–10 días hábiles (est.)',
      expressPriceUsd: 240,
    },
    ecommerce: {
      id: 'ecommerce',
      name: 'E-Commerce Personalizado',
      shortName: 'E-Commerce',
      description: 'Tienda online a medida con catálogo autogestionable, carrito y pasarelas de pago.',
      basePriceUsd: 1490,
      standardTimeline: '3–4 semanas (est.)',
      expressTimeline: '2–3 semanas (est.)',
      expressPriceUsd: 350,
    },
  };
}

export function getCalculatorAddons(lang: Language): CalculatorAddonOption[] {
  if (lang === 'en') {
    return [
      {
        id: 'cms',
        name: 'Content Management Panel (CMS)',
        description: 'Update texts, images, and sections without touching source code.',
        priceUsd: 180,
        applicableTiers: ['basic'],
      },
      {
        id: 'seo_pro',
        name: 'Technical SEO & Keyword Structure',
        description: 'Structured metadata, semantic hierarchy, and search engine setup.',
        priceUsd: 150,
        applicableTiers: ['basic', 'multipage', 'ecommerce'],
      },
      {
        id: 'multilingual',
        name: 'Bilingual Support (ES / EN)',
        description: 'Complete dual-language navigation and localized metadata.',
        priceUsd: 190,
        applicableTiers: ['basic', 'multipage', 'ecommerce'],
      },
      {
        id: 'crm_sync',
        name: 'CRM / Google Sheets Lead Sync',
        description: 'Route contact submissions automatically into your spreadsheet or CRM.',
        priceUsd: 120,
        applicableTiers: ['basic', 'multipage', 'ecommerce'],
      },
      {
        id: 'booking',
        name: 'Online Booking & Appointments',
        description: 'Interactive scheduling flow for clients to request dates and times.',
        priceUsd: 140,
        applicableTiers: ['basic', 'multipage'],
      },
      {
        id: 'extra_gateway',
        name: 'Multi-Currency Gateway (Stripe + Local)',
        description: 'Combine local payment methods with international USD/EUR checkout.',
        priceUsd: 130,
        applicableTiers: ['ecommerce'],
      },
    ];
  }

  return [
    {
      id: 'cms',
      name: 'Panel Autogestionable (CMS)',
      description: 'Editá textos, imágenes y novedades sin tocar código.',
      priceUsd: 180,
      applicableTiers: ['basic'],
    },
    {
      id: 'seo_pro',
      name: 'SEO Técnico y Estructura de Contenidos',
      description: 'Metadatos avanzados, arquitectura semántica y configuración para buscadores.',
      priceUsd: 150,
      applicableTiers: ['basic', 'multipage', 'ecommerce'],
    },
    {
      id: 'multilingual',
      name: 'Soporte Multi-idioma (ES / EN)',
      description: 'Sitio bilingüe con selector de idioma y metadatos localizados.',
      priceUsd: 190,
      applicableTiers: ['basic', 'multipage', 'ecommerce'],
    },
    {
      id: 'crm_sync',
      name: 'Sincronización con CRM / Planillas',
      description: 'Derivación automática de consultas hacia Google Sheets o tu CRM.',
      priceUsd: 120,
      applicableTiers: ['basic', 'multipage', 'ecommerce'],
    },
    {
      id: 'booking',
      name: 'Sistema de Turnos / Reservas',
      description: 'Agenda interactiva para que tus clientes soliciten día y horario.',
      priceUsd: 140,
      applicableTiers: ['basic', 'multipage'],
    },
    {
      id: 'extra_gateway',
      name: 'Pasarela Internacional (Stripe + Local)',
      description: 'Cobros en moneda local combinados con pagos del exterior.',
      priceUsd: 130,
      applicableTiers: ['ecommerce'],
    },
  ];
}

/**
 * Metadatos de previsualización bajo demanda (sin precarga masiva al montar la página).
 * Las imágenes se cargan con loading="lazy" únicamente cuando el usuario despliega un ejemplo.
 */
export function getCalculatorPreviews(
  lang: Language,
  expressTimeline: string
): Record<CalculatorPreviewKey, CalculatorPreviewMeta> {
  if (lang === 'en') {
    return {
      basic: {
        key: 'basic',
        title: 'One-Page Commercial Architecture',
        summary:
          'Single-scroll structure built for consultants, local businesses, and service launches needing clear offer presentation and fast contact.',
        highlights: [
          'Value proposition, services, FAQ, and direct contact in one flow',
          'Responsive mobile-first layout and SSL deployment guidance',
          'Clean codebase ready to expand later',
        ],
        image: '/images/calc-basic.webp',
        imageAlt: 'Reference visual for a one-page commercial website',
      },
      multipage: {
        key: 'multipage',
        title: 'Corporate Multi-Page Architecture',
        summary:
          'Dedicated pages for company profile, individual services, case studies, and structured lead capture.',
        highlights: [
          'Clear navigation for multi-service businesses and SMEs',
          'Dedicated URLs for cleaner SEO organization',
          'Scalable foundation for future content or modules',
        ],
        image: '/images/calc-multipage.webp',
        imageAlt: 'Reference visual for a corporate multi-page website',
      },
      ecommerce: {
        key: 'ecommerce',
        title: 'Custom E-Commerce Architecture',
        summary:
          'Owned online store with organized product catalog, variant filters, cart, and configured payment/shipping rules.',
        highlights: [
          'Catalog & order administration tailored to your inventory',
          'Checkout flow optimized for mobile buyers',
          'Integrations planned according to your local market',
        ],
        image: '/images/calc-ecommerce.webp',
        imageAlt: 'Reference visual for a custom e-commerce storefront',
      },
      cms: {
        key: 'cms',
        title: 'Content Management Panel (CMS)',
        summary: 'Intuitive editing interface to update texts, photos, and announcements independently.',
        highlights: [
          'Structured fields that protect layout consistency',
          'No developer dependency for routine content updates',
        ],
        image: '/images/calc-cms.webp',
        imageAlt: 'Reference preview of a content management panel',
      },
      seo_pro: {
        key: 'seo_pro',
        title: 'Technical SEO & Semantic Setup',
        summary: 'Deep on-page technical organization for clean crawling and search visibility.',
        highlights: [
          'Structured data (Schema.org), heading audit, and sitemap setup',
          'Optimized metadata and social sharing previews',
        ],
        image: '/images/calc-seo.webp',
        imageAlt: 'Reference preview of technical SEO configuration',
      },
      multilingual: {
        key: 'multilingual',
        title: 'Bilingual Architecture (ES / EN)',
        summary: 'Complete translation switcher for companies serving both regional and international clients.',
        highlights: [
          'Translated interface, forms, validation errors, and titles',
          'Consistent language persistence across sessions',
        ],
        image: '/images/calc-multilingual.webp',
        imageAlt: 'Reference preview of bilingual website interface',
      },
      crm_sync: {
        key: 'crm_sync',
        title: 'CRM & Spreadsheet Automation',
        summary: 'Automatically log every new web inquiry in your operational spreadsheet or CRM.',
        highlights: [
          'Eliminates manual copy-paste of contact leads',
          'Structured fields ready for commercial follow-up',
        ],
        image: '/images/calc-crm.webp',
        imageAlt: 'Reference preview of CRM and spreadsheet sync workflow',
      },
      booking: {
        key: 'booking',
        title: 'Online Booking & Scheduling',
        summary: 'Let clients request appointments or discovery calls based on defined availability.',
        highlights: [
          'Reduces back-and-forth messaging to coordinate times',
          'Configurable notifications and booking rules',
        ],
        image: '/images/calc-booking.webp',
        imageAlt: 'Reference preview of online appointment booking flow',
      },
      extra_gateway: {
        key: 'extra_gateway',
        title: 'Multi-Currency Payment Gateway',
        summary: 'Support both local regional payment methods and international card checkout.',
        highlights: [
          'Prepared for companies selling across LatAm and abroad',
          'Clear currency display and checkout validation',
        ],
        image: '/images/calc-gateway.webp',
        imageAlt: 'Reference preview of multi-currency checkout gateway',
      },
      timeline_standard: {
        key: 'timeline_standard',
        title: 'Standard Delivery Schedule',
        summary: 'Our regular structured pace covering discovery, design checkpoints, development, and joint QA.',
        highlights: [
          'Comfortable review windows for client feedback',
          'No priority surcharge applied',
        ],
      },
      timeline_express: {
        key: 'timeline_express',
        title: `Priority Delivery (${expressTimeline})`,
        summary: 'Dedicated sprint allocation when you have a fixed launch date and ready materials.',
        highlights: [
          'Subject to team availability and timely content approval',
          'Same technical quality standards in a compressed schedule',
        ],
      },
    };
  }

  return {
    basic: {
      key: 'basic',
      title: 'Arquitectura Web One-Page',
      summary:
        'Estructura directa en una página para profesionales, lanzamientos o comercios que necesitan presentar servicios con claridad y recibir consultas rápido.',
      highlights: [
        'Propuesta de valor, servicios, preguntas frecuentes y contacto en un solo recorrido',
        'Diseño responsive pensado primero para celular y configuración SSL',
        'Base de código limpia lista para crecer a futuro',
      ],
      image: '/images/calc-basic.webp',
      imageAlt: 'Referencia visual de sitio web One-Page',
    },
    multipage: {
      key: 'multipage',
      title: 'Arquitectura Multi-Página Corporativa',
      summary:
        'Vistas dedicadas por unidad de negocio, servicios, trayectoria y captación de consultas estructuradas.',
      highlights: [
        'Navegación clara para pymes y estudios con múltiples servicios',
        'Estructura ordenada para posicionamiento orgánico en buscadores',
        'Preparada para sumar nuevos módulos o páginas sin rehacer el sitio',
      ],
      image: '/images/calc-multipage.webp',
      imageAlt: 'Referencia visual de sitio corporativo multi-página',
    },
    ecommerce: {
      key: 'ecommerce',
      title: 'Arquitectura E-Commerce a Medida',
      summary:
        'Tienda online propia con catálogo ordenado, variantes, carrito y reglas de cobro/envío según tu operación.',
      highlights: [
        'Panel de productos y pedidos adaptado a tu operativa',
        'Flujo de compra ágil optimizado para teléfonos móviles',
        'Integraciones definidas según mercado local o internacional',
      ],
      image: '/images/calc-ecommerce.webp',
      imageAlt: 'Referencia visual de tienda online personalizada',
    },
    cms: {
      key: 'cms',
      title: 'Panel Autogestionable (CMS)',
      summary: 'Interfaz amigable para modificar textos, fotos y novedades sin depender de código.',
      highlights: [
        'Campos estructurados que cuidan el diseño original',
        'Autonomía para actualizaciones cotidianas de contenido',
      ],
      image: '/images/calc-cms.webp',
      imageAlt: 'Vista previa referencial de panel autogestionable CMS',
    },
    seo_pro: {
      key: 'seo_pro',
      title: 'SEO Técnico y Estructura de Contenidos',
      summary: 'Organización técnica pensada para facilitar rastreo, indexación y claridad en resultados de búsqueda.',
      highlights: [
        'Datos estructurados (Schema.org), jerarquía semántica y sitemap',
        'Metadatos y tarjetas sociales correctamente configuradas',
      ],
      image: '/images/calc-seo.webp',
      imageAlt: 'Vista previa referencial de estructura SEO técnica',
    },
    multilingual: {
      key: 'multilingual',
      title: 'Soporte Bilingüe (ES / EN)',
      summary: 'Experiencia completa en español e inglés para empresas que atienden mercado regional e internacional.',
      highlights: [
        'Interfaz, formularios, mensajes de validación y metadatos traducidos',
        'Persistencia del idioma elegido por el visitante',
      ],
      image: '/images/calc-multilingual.webp',
      imageAlt: 'Vista previa referencial de sitio multi-idioma',
    },
    crm_sync: {
      key: 'crm_sync',
      title: 'Sincronización con CRM / Planillas',
      summary: 'Registro automático de cada consulta web en tu hoja de cálculo o CRM comercial.',
      highlights: [
        'Evita copiar y pegar datos manualmente desde el correo',
        'Deja los contactos listos para seguimiento ordenado',
      ],
      image: '/images/calc-crm.webp',
      imageAlt: 'Vista previa referencial de sincronización con CRM y planillas',
    },
    booking: {
      key: 'booking',
      title: 'Sistema de Turnos / Reservas',
      summary: 'Permite que clientes o prospectos soliciten día y horario según disponibilidad configurada.',
      highlights: [
        'Reduce ida y vuelta manual para coordinar reuniones o citas',
        'Reglas de horarios y notificaciones configurables',
      ],
      image: '/images/calc-booking.webp',
      imageAlt: 'Vista previa referencial de agenda de turnos online',
    },
    extra_gateway: {
      key: 'extra_gateway',
      title: 'Pasarela Internacional (Stripe + Local)',
      summary: 'Combina cobros locales con medios de pago internacionales en USD/EUR.',
      highlights: [
        'Pensado para negocios que venden en Argentina, LatAm y exterior',
        'Validación clara de moneda y flujo de checkout',
      ],
      image: '/images/calc-gateway.webp',
      imageAlt: 'Vista previa referencial de pasarela de pagos internacional',
    },
    timeline_standard: {
      key: 'timeline_standard',
      title: 'Cronograma Estándar',
      summary: 'Ritmo habitual de trabajo con instancias claras de relevamiento, revisión, desarrollo y pruebas.',
      highlights: [
        'Márgenes cómodos para feedback y validación por etapas',
        'Sin recargo adicional por prioridad',
      ],
    },
    timeline_express: {
      key: 'timeline_express',
      title: `Entrega Prioritaria (${expressTimeline})`,
      summary: 'Asignación intensiva cuando tenés una fecha objetivo cercana y el material base ya definido.',
      highlights: [
        'Sujeta a disponibilidad de agenda y validación ágil de contenidos',
        'Mantiene el mismo estándar técnico y de pruebas en menor plazo',
      ],
    },
  };
}
