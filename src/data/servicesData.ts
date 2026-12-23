import { Language, ServiceAreaItem, WebFormatComparisonRow } from '../types';

export function getServiceAreas(lang: Language): ServiceAreaItem[] {
  if (lang === 'en') {
    return [
      {
        id: 'web',
        index: '01',
        shortTitle: 'Web & E-commerce',
        title: 'Web Development & E-commerce',
        summary:
          'Custom websites built for clarity, fast mobile performance, search visibility, and direct client inquiries without rigid templates.',
        problemSolved:
          'Businesses relying exclusively on social media, dealing with slow mobile sites, or losing inquiries because services and contact paths are unclear.',
        benefits: [
          'Owned digital presence structured around your real commercial offer.',
          'Responsive mobile-first design with technical SEO foundations.',
          'Direct WhatsApp, inquiry forms, and scalable code ownership.',
          'Maintainable structure ready to expand with new modules over time.',
        ],
        examples: [
          'Commercial landing pages',
          'Corporate & multi-page websites',
          'Online stores & custom e-commerce',
          'Digital product catalogs',
          'Professional portals',
          'WhatsApp & lead capture integrations',
          'Optimization & ongoing maintenance',
        ],
        ctaLabel: 'Consult on Web Development',
        hasCalculator: true,
        engagementModel: 'Custom project · Reference estimate available in calculator',
      },
      {
        id: 'systems',
        index: '02',
        shortTitle: 'Systems & Apps',
        title: 'Custom Systems & Web Applications',
        summary:
          'Tailored web software to centralize operations, clients, inventory, and bookings when spreadsheets and generic tools start slowing the team down.',
        problemSolved:
          'Scattered data across disconnected files, manual stock or scheduling mistakes, and lack of clear operational visibility.',
        benefits: [
          'Centralized web access from desktop and mobile with role-based permissions.',
          'Workflows adapted to how your business actually operates.',
          'Reduced manual re-entry and clearer traceability across records.',
          'Modular architecture prepared to grow with new internal features.',
        ],
        examples: [
          'Custom management systems',
          'Administrative dashboards & control panels',
          'Inventory & warehouse tracking',
          'Client management & lightweight CRMs',
          'Booking & appointment platforms',
          'Internal company web tools',
        ],
        ctaLabel: 'Request Technical Diagnosis',
        hasCalculator: false,
        engagementModel: 'Custom software · Scoped & quoted after technical discovery',
      },
      {
        id: 'automation',
        index: '03',
        shortTitle: 'Automation & AI',
        title: 'Automation & Applied Artificial Intelligence',
        summary:
          'Practical workflow automations, platform integrations, and AI-assisted flows designed to cut repetitive administrative and commercial tasks.',
        problemSolved:
          'Teams spending hours copying data between forms, spreadsheets, and messaging tools, or responding manually to the same initial questions.',
        benefits: [
          'Less repetitive manual work across administrative and sales workflows.',
          'Faster, more consistent initial responses and inquiry routing.',
          'Cleaner synchronization between existing tools and databases.',
          'Honest feasibility assessment before building any AI component.',
        ],
        examples: [
          'Administrative & commercial task automation',
          'Integrations between forms, CRM, and spreadsheets',
          'Automated inquiry intake & routing',
          'AI assistants grounded in business documentation',
          'Document & data extraction pipelines',
          'Smart notification & follow-up workflows',
        ],
        ctaLabel: 'Evaluate Automatable Processes',
        hasCalculator: false,
        engagementModel: 'Custom implementation · Evaluated by process & tool stack',
      },
      {
        id: 'digitalization',
        index: '04',
        shortTitle: 'Digitalization',
        title: 'Business Digitalization & Process Optimization',
        summary:
          'Structured transition from paper, loose emails, and manual trackers into orderly digital circuits with clear history, alerts, and control.',
        problemSolved:
          'Missed renewals or expirations, untracked maintenance requests, lost documents, and purchasing processes without centralized records.',
        benefits: [
          'Clear operational visibility for owners and managers.',
          'Early alerts for expirations, renewals, and scheduled tasks.',
          'Auditable history of documents, incidents, and supplier requests.',
          'Gradual implementation designed so teams actually adopt it.',
        ],
        examples: [
          'Operational process digitalization',
          'Document control & expiration alerts',
          'Preventive & corrective maintenance logs',
          'Incident & internal ticket tracking',
          'Purchasing & supplier coordination',
          'Internal workflow streamlining',
        ],
        ctaLabel: 'Schedule Operational Diagnosis',
        hasCalculator: false,
        engagementModel: 'Consultative implementation · Planned in manageable stages',
      },
    ];
  }

  return [
    {
      id: 'web',
      index: '01',
      shortTitle: 'Web y E-commerce',
      title: 'Desarrollo Web y E-commerce',
      summary:
        'Sitios web a medida diseñados para presentar tu oferta con claridad, funcionar con fluidez en celulares, facilitar el posicionamiento en Google y generar consultas o ventas.',
      problemSolved:
        'Negocios que dependen solo de redes sociales, tienen webs desactualizadas o lentas en móvil, o pierden oportunidades por falta de una estructura comercial clara.',
      benefits: [
        'Presencia digital propia y profesional, sin depender de algoritmos externos.',
        'Diseño adaptable a móviles, tablets y escritorio con base técnica para SEO.',
        'Integración directa con formularios, WhatsApp y herramientas de medición.',
        'Código limpio y arquitectura preparada para escalar con nuevas funciones.',
      ],
      examples: [
        'Landing pages comerciales',
        'Sitios institucionales y multi-página',
        'Tiendas online a medida',
        'Catálogos digitales autogestionables',
        'Portales profesionales',
        'Integraciones con WhatsApp y consultas',
        'Optimización y mantenimiento web',
      ],
      ctaLabel: 'Consultar por Desarrollo Web',
      hasCalculator: true,
      engagementModel: 'Servicio a medida · Estimación orientativa disponible en el cotizador',
    },
    {
      id: 'systems',
      index: '02',
      shortTitle: 'Sistemas y Apps',
      title: 'Sistemas y Aplicaciones Personalizadas',
      summary:
        'Software web a medida para centralizar la operación diaria de tu empresa cuando las planillas de cálculo o las plataformas genéricas ya no acompañan tu ritmo de trabajo.',
      problemSolved:
        'Datos dispersos en archivos sueltos, errores manuales de stock o agenda y falta de control trazable sobre clientes, pedidos o tareas del equipo.',
      benefits: [
        'Acceso centralizado desde navegador con usuarios y permisos por rol.',
        'Flujos adaptados a la lógica real de tu negocio, no al revés.',
        'Menor carga manual y trazabilidad clara sobre cada registro.',
        'Arquitectura modular lista para incorporar nuevos módulos a futuro.',
      ],
      examples: [
        'Sistemas de gestión interna a medida',
        'Paneles administrativos y reportes',
        'Control de inventario y stock',
        'CRM y gestión de clientes',
        'Sistemas de turnos y reservas',
        'Plataformas web internas para equipos',
      ],
      ctaLabel: 'Solicitar diagnóstico técnico',
      hasCalculator: false,
      engagementModel: 'Desarrollo a medida · Se presupuesta según alcance y relevamiento',
    },
    {
      id: 'automation',
      index: '03',
      shortTitle: 'Automatización e IA',
      title: 'Automatización e Inteligencia Artificial',
      summary:
        'Flujos automatizados, integraciones entre plataformas y herramientas con IA aplicada para reducir tareas repetitivas administrativas y comerciales.',
      problemSolved:
        'Horas perdidas copiando información entre formularios, planillas, CRM y chats, o demoras por responder manualmente consultas repetitivas.',
      benefits: [
        'Ahorro real de tiempo operativo en tareas administrativas y comerciales.',
        'Derivación ordenada y respuestas iniciales más ágiles para tus consultas.',
        'Sincronización confiable entre las herramientas que tu equipo ya utiliza.',
        'Evaluación honesta de factibilidad antes de implementar cualquier asistente IA.',
      ],
      examples: [
        'Automatización administrativa y comercial',
        'Integraciones entre formularios, CRM y planillas',
        'Clasificación y respuesta inicial de consultas',
        'Asistentes con IA basados en documentación propia',
        'Procesamiento y estructuración de datos',
        'Flujos inteligentes de avisos y seguimiento',
      ],
      ctaLabel: 'Evaluar procesos automatizables',
      hasCalculator: false,
      engagementModel: 'Implementación a medida · Definida según procesos y herramientas actuales',
    },
    {
      id: 'digitalization',
      index: '04',
      shortTitle: 'Digitalización',
      title: 'Digitalización y Optimización Empresarial',
      summary:
        'Pasaje ordenado de procesos en papel, correos dispersos o planillas manuales a circuitos digitales claros, medibles y fáciles de usar para el equipo.',
      problemSolved:
        'Vencimientos olvidados, documentación difícil de rastrear, mantenimientos sin historial y compras o incidencias gestionadas de manera informal.',
      benefits: [
        'Visibilidad concreta del estado operativo para dirección y responsables.',
        'Alertas preventivas de vencimientos, renovaciones y tareas críticas.',
        'Historial centralizado y auditable de documentos, incidencias y proveedores.',
        'Implementación progresiva pensada para que el equipo la adopte sin fricción.',
      ],
      examples: [
        'Digitalización de procesos operativos',
        'Control documental y alertas de vencimientos',
        'Gestión de mantenimientos preventivos y correctivos',
        'Seguimiento de incidencias internas',
        'Control de renovaciones y contratos',
        'Circuitos de compras y proveedores',
      ],
      ctaLabel: 'Agendar diagnóstico operativo',
      hasCalculator: false,
      engagementModel: 'Implementación consultiva · Planificada por etapas alcanzables',
    },
  ];
}

export function getWebFormatComparison(lang: Language): WebFormatComparisonRow[] {
  if (lang === 'en') {
    return [
      {
        feature: 'Ideal scope',
        basic: 'Single-page commercial focus',
        multipage: 'Structured corporate presence',
        ecommerce: 'Online catalog & checkout sales',
      },
      {
        feature: 'Structure',
        basic: '1 main page with clear sections',
        multipage: 'Multiple dedicated pages (services, about, contact)',
        ecommerce: 'Storefront, product cards, cart & checkout',
      },
      {
        feature: 'Content management',
        basic: 'Optional CMS module',
        multipage: 'Editable sections according to scope',
        ecommerce: 'Product, pricing & order catalog panel',
      },
      {
        feature: 'Integrations',
        basic: 'Contact form & WhatsApp',
        multipage: 'Forms, WhatsApp, analytics & optional CRM',
        ecommerce: 'Payment gateways, shipping rules & notifications',
      },
      {
        feature: 'Reference estimate (USD)',
        basic: 'From $390 (indicative)',
        multipage: 'From $890 (indicative)',
        ecommerce: 'From $1,490 (indicative)',
      },
    ];
  }

  return [
    {
      feature: 'Objetivo principal',
      basic: 'Captación directa en una sola página',
      multipage: 'Presencia institucional y posicionamiento por servicio',
      ecommerce: 'Venta online con catálogo y cobro integrado',
    },
    {
      feature: 'Estructura',
      basic: '1 página principal con secciones estratégicas',
      multipage: 'Múltiples secciones/vistas dedicadas',
      ecommerce: 'Catálogo, fichas de producto, carrito y checkout',
    },
    {
      feature: 'Autogestión',
      basic: 'Módulo CMS opcional',
      multipage: 'Contenidos editables según alcance acordado',
      ecommerce: 'Gestión de productos, stock, precios y pedidos',
    },
    {
      feature: 'Integraciones habituales',
      basic: 'Formulario de consulta y WhatsApp directo',
      multipage: 'Formularios, WhatsApp, analítica y CRM opcional',
      ecommerce: 'Pasarelas de pago, envíos y avisos automáticos',
    },
    {
      feature: 'Referencia orientativa (USD)',
      basic: 'Desde $390 (no vinculante)',
      multipage: 'Desde $890 (no vinculante)',
      ecommerce: 'Desde $1.490 (no vinculante)',
    },
  ];
}
