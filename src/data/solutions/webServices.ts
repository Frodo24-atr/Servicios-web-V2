import { SolutionServiceDefinition } from '../../types';

export const WEB_SERVICES: SolutionServiceDefinition[] = [
  {
    id: 'landing-pages',
    number: '01',
    categoryId: 'web',
    slug: { es: 'landing-pages', en: 'landing-pages' },
    icon: 'layout',
    name: { es: 'Landing Pages', en: 'Landing Pages' },
    shortName: { es: 'Landing Pages', en: 'Landing Pages' },
    shortDescription: {
      es: 'Página comercial de una vista pensada para presentar un servicio puntual y captar consultas sin distracciones.',
      en: 'Focused single-page site designed to present a specific offer and turn visitors into inquiries.',
    },
    primaryBenefit: {
      es: 'Claridad inmediata desde el celular para convertir visitas de campañas o redes en contactos reales.',
      en: 'Immediate mobile clarity to turn ad or social traffic into qualified conversations.',
    },
    heroTitle: {
      es: 'Una página directa para explicar tu propuesta y recibir consultas calificadas.',
      en: 'A focused page built to explain your offer clearly and capture qualified inquiries.',
    },
    heroSubtitle: {
      es: 'Ideal para lanzamientos, servicios profesionales, campañas en Google/Meta Ads y negocios locales.',
      en: 'Built for product launches, professional services, ad campaigns, and local businesses.',
    },
    heroDescription: {
      es: 'Cuando enviás tráfico pago o clientes desde Instagram a un perfil desordenado, perdés oportunidades en segundos. Diseñamos una página concisa, rápida y enfocada en una sola acción: que te contacten o pidan presupuesto.',
      en: 'Sending paid traffic or social followers to a cluttered profile costs inquiries in seconds. We build a fast, concise page structured around one clear action: starting a qualified conversation.',
    },
    ctaPrimary: {
      es: 'Solicitar presupuesto para mi landing',
      en: 'Request a landing page quote',
    },
    ctaSecondary: {
      es: 'Estimar en cotizador web',
      en: 'Estimate in web calculator',
    },
    problems: {
      es: [
        'Pagás publicidad en Instagram o Google y la gente abandona antes de entender qué ofrecés.',
        'Tus clientes tienen que escribirte por mensaje privado solo para conocer servicios básicos, ubicación o horarios.',
        'Usás un enlace tipo Linktree genérico que no transmite la seriedad de tu marca ni ordena tu propuesta.',
        'Tu página actual tarda demasiado en abrir desde el celular o tiene botones difíciles de tocar.',
      ],
      en: [
        'You invest in Meta or Google Ads, yet visitors leave before understanding your core offer.',
        'Prospects must DM you just to find basic service details, location, or opening hours.',
        'A generic link-in-bio page fails to convey credibility or structure your value proposition.',
        'Your current page loads slowly on mobile or buries contact buttons.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Desarrollamos una landing page a medida de una sola página con jerarquía comercial clara: propuesta de valor, beneficios, detalle del servicio, respuestas a dudas frecuentes y canales de contacto visibles.',
        en: 'We build a tailored one-page commercial site with clear hierarchy: value proposition, benefits, service details, objection-handling FAQs, and prominent inquiry actions.',
      },
      howItWorks: {
        es: 'El visitante entra desde un anuncio, Google Maps o redes sociales, recorre la información en orden lógico en menos de un minuto y decide contactarte mediante formulario web o WhatsApp directo.',
        en: 'Visitors arrive from ads, Google Maps, or social profiles, scan your offer in logical order in under a minute, and reach out via inquiry form or direct WhatsApp.',
      },
      processesImproved: {
        es: 'Filtra curiosos con información previa clara y reduce el tiempo que dedicás a explicar lo básico por chat uno por uno.',
        en: 'Filters unqualified messages by answering core questions upfront and cuts repetitive chat explanations.',
      },
      businessAdaptation: {
        es: 'Adaptamos el tono visual, los bloques y el formulario a tu rubro: desde consultorios y estudios profesionales hasta servicios técnicos, eventos o lanzamientos.',
        en: 'We tailor copy structure, visual style, and form fields to your sector—from clinics and consulting practices to technical services and launches.',
      },
      clientInputs: {
        es: 'Necesitamos conocer tu oferta concreta, diferencial, datos de contacto, identidad visual (si ya tenés) y fotografías o referencias reales de tu negocio.',
        en: 'You provide your core offer details, differentiators, contact channels, existing brand assets (if any), and real photos or references.',
      },
      limitations: {
        es: 'No reemplaza a un portal corporativo amplio con decenas de secciones SEO ni a una tienda online con carrito de compras. Si tu negocio necesita múltiples líneas de servicio separadas, conviene una Web Corporativa.',
        en: 'It does not replace a broad multi-page SEO corporate portal or a full shopping-cart store. Businesses with multiple distinct lines are better served by a Corporate Website.',
      },
    },
    differentiationNote: {
      es: '¿Landing Page o Web Corporativa? Elegí Landing Page si querés enfocar la atención en una sola oferta, campaña o servicio concreto con salida rápida. Elegí Web Corporativa cuando necesitás múltiples páginas separadas para posicionar distintos servicios en Google.',
      en: 'Landing Page vs. Corporate Website: choose a Landing Page to focus attention on one specific offer or ad campaign with fast turnaround. Choose a Corporate Website when you need separate pages to rank multiple services.',
    },
    features: {
      core: {
        es: [
          'Diseño a medida responsive para celulares, tablets y escritorio',
          'Arquitectura de copy orientada a claridad comercial y conversión',
          'Formulario de contacto validado y botón de WhatsApp directo',
          'Base técnica SEO (metadatos, jerarquía semántica y velocidad optimizada)',
          'Configuración de SSL (HTTPS) y despliegue en producción',
        ],
        en: [
          'Custom responsive layout for mobile, tablet, and desktop',
          'Conversion-oriented messaging hierarchy and clear CTAs',
          'Validated contact form and direct WhatsApp button',
          'Technical SEO baseline (metadata, semantic structure, fast assets)',
          'HTTPS/SSL setup and production deployment',
        ],
      },
      optional: {
        es: [
          'Panel autogestionable (CMS) para actualizar textos y fotos',
          'Versión bilingüe (ES / EN)',
          'Integración de agenda de turnos o reservas simples',
          'Derivación automática de consultas a Google Sheets o CRM',
        ],
        en: [
          'Content management panel (CMS) for self-service text/photo edits',
          'Bilingual version (ES / EN)',
          'Simple appointment or booking scheduler',
          'Automatic lead routing to Google Sheets or CRM',
        ],
      },
      integrations: {
        es: [
          'Google Analytics 4, Meta Pixel o Google Tag Manager',
          'Servicios de envío de formularios o webhooks hacia CRM',
          'Google Maps interactivo y reseñas enlazadas',
        ],
        en: [
          'Google Analytics 4, Meta Pixel, or Google Tag Manager',
          'Form delivery services or CRM webhooks',
          'Embedded Google Maps and linked reviews',
        ],
      },
      externalRequirements: {
        es: [
          'Dominio propio registrado a nombre del cliente (te asesoramos en la compra y DNS)',
          'Cuenta de hosting o plataforma de despliegue acordada',
          'Cuentas activas de campañas publicitarias si se vinculan píxeles de medición',
        ],
        en: [
          'Custom domain registered under your name (we guide purchase and DNS setup)',
          'Agreed hosting or cloud deployment account',
          'Active ad accounts if connecting tracking pixels',
        ],
      },
    },
    demoType: 'landing-pages',
    demoCaption: {
      es: 'Vista previa interactiva de una página de captación con selector de enfoque y simulación local de formulario.',
      en: 'Interactive preview of a lead-capture landing page with offer switcher and local form simulation.',
    },
    useCases: [
      {
        sector: { es: 'Clínicas estéticas, odontológicas y profesionales de la salud', en: 'Aesthetic, dental & healthcare practices' },
        application: {
          es: 'Presentación ordenada de tratamientos destacados, preguntas frecuentes y reserva de consulta directa desde anuncios locales.',
          en: 'Structured overview of flagship treatments, FAQs, and direct appointment inquiries from local ads.',
        },
      },
      {
        sector: { es: 'Servicios técnicos, reformas y oficios especializados', en: 'Home improvement, contractors & technical services' },
        application: {
          es: 'Página liviana que carga al instante en el celular con zona de cobertura, trabajos previos y contacto inmediato.',
          en: 'Lightweight mobile-first page highlighting service coverage, past work, and immediate contact buttons.',
        },
      },
      {
        sector: { es: 'Lanzamiento de cursos, consultorías o servicios B2B puntuales', en: 'Workshops, consulting offers & focused B2B services' },
        application: {
          es: 'Explicación clara del programa o diagnóstico ofrecido con formulario breve para agendar reunión inicial.',
          en: 'Focused offer breakdown with a short qualification form to schedule an intro call.',
        },
      },
    ],
    benefits: {
      es: [
        'Presencia profesional rápida de implementar para empezar a captar consultas en menos tiempo.',
        'Mejor aprovechamiento del presupuesto publicitario al llevar al usuario a un mensaje claro y coherente.',
        'Experiencia fluida desde teléfonos móviles sin zooms incómodos ni menús laberínticos.',
        'Base modular que luego puede ampliarse a un sitio multipágina sin empezar desde cero.',
      ],
      en: [
        'Fast-to-launch professional presence ready to capture inquiries quickly.',
        'Better alignment with ad campaigns by landing visitors on a focused, clear offer.',
        'Smooth mobile reading experience without awkward zooming or confusing menus.',
        'Modular foundation that can expand into a multi-page site later without rebuilding from scratch.',
      ],
    },
    workflow: [
      {
        title: { es: 'Diagnóstico y objetivo comercial', en: 'Discovery & conversion goal' },
        description: { es: 'Definimos el público, la oferta principal y la acción esperada del visitante.', en: 'We align on audience, primary offer, and desired visitor action.' },
      },
      {
        title: { es: 'Estructura y redacción', en: 'Structure & messaging' },
        description: { es: 'Armamos el recorrido de bloques para responder objeciones y destacar valor.', en: 'We map section flow to answer objections and highlight value.' },
      },
      {
        title: { es: 'Diseño UI y desarrollo', en: 'UI design & engineering' },
        description: { es: 'Construimos la página responsive con código limpio e imágenes optimizadas.', en: 'We build the responsive page with clean code and optimized media.' },
      },
      {
        title: { es: 'Pruebas y publicación', en: 'QA & launch' },
        description: { es: 'Verificamos formularios, enlaces, móviles y vinculamos tu dominio.', en: 'We verify forms, links, mobile breakpoints, and connect your domain.' },
      },
    ],
    pricingModel: 'calculator',
    calculatorTier: 'basic',
    investmentNote: {
      es: 'Compatible con el formato Web Básica (Una Página) de nuestro cotizador interactivo. El monto final depende de los módulos opcionales que elijas.',
      en: 'Maps to the Basic Web (One-Page) tier in our interactive estimator. Final pricing depends on any optional modules selected.',
    },
    faq: [
      {
        question: { es: '¿Cuánto demora tener lista una landing page?', en: 'How long does a landing page take to launch?' },
        answer: {
          es: 'El plazo orientativo habitual es de 5 a 7 días hábiles una vez que contamos con la información, textos base y referencias visuales aprobadas.',
          en: 'Typical indicative turnaround is 5–7 business days once key offer information and visual assets are confirmed.',
        },
      },
      {
        question: { es: '¿Sirve para campañas en Google Ads y Meta Ads?', en: 'Is it built for Google Ads and Meta Ads campaigns?' },
        answer: {
          es: 'Sí. Se estructura pensando en velocidad de carga móvil, coherencia de mensaje y eventos medibles para acompañar campañas pagas.',
          en: 'Yes. It is structured around mobile speed, message clarity, and measurable actions for paid campaigns.',
        },
      },
      {
        question: { es: '¿Voy a poder ampliar esta landing a una web completa más adelante?', en: 'Can this landing page expand into a full website later?' },
        answer: {
          es: 'Sí. Al desarrollarla con arquitectura modular en React/TypeScript, podemos sumar nuevas secciones, páginas de servicios o integraciones sin descartar lo hecho.',
          en: 'Yes. Because it is built on a modular React/TypeScript foundation, new pages and integrations can be added later.',
        },
      },
      {
        question: { es: '¿Incluye dominio y hosting dentro del precio base?', en: 'Are domain and hosting included in the base price?' },
        answer: {
          es: 'El dominio siempre se registra a tu nombre para que conserves el 100% de la titularidad. Te guiamos paso a paso y dejamos la configuración técnica lista.',
          en: 'Domains are always registered under your name so you retain full ownership. We guide registration and handle technical DNS setup.',
        },
      },
    ],
    relatedServices: ['web-corporativa', 'rediseno-web', 'automatizacion-procesos', 'mantenimiento-web'],
    finalCtaTitle: {
      es: '¿Querés lanzar una página enfocada en captar consultas reales?',
      en: 'Ready to launch a page focused on capturing real inquiries?',
    },
    finalCtaDescription: {
      es: 'Contanos qué servicio o campaña querés impulsar y te devolvemos una propuesta clara con alcance y plazo.',
      en: 'Tell us which service or campaign you want to promote and we will reply with a clear scope and timeline.',
    },
    finalCtaButton: {
      es: 'Solicitar presupuesto para mi landing',
      en: 'Request a landing page quote',
    },
    seo: {
      title: {
        es: 'Diseño y Desarrollo de Landing Pages a Medida | Vértice Web Studio',
        en: 'Custom Landing Page Design & Development | Vértice Web Studio',
      },
      description: {
        es: 'Creamos landing pages rápidas, claras y adaptables a móvil para campañas publicitarias, servicios profesionales y captación de clientes.',
        en: 'Fast, mobile-ready custom landing pages built for ad campaigns, professional services, and qualified lead capture.',
      },
    },
  },
  {
    id: 'web-corporativa',
    number: '02',
    categoryId: 'web',
    slug: { es: 'web-corporativa', en: 'corporate-websites' },
    icon: 'building',
    name: { es: 'Sitios Web Corporativos', en: 'Corporate Websites' },
    shortName: { es: 'Web Corporativa', en: 'Corporate Websites' },
    shortDescription: {
      es: 'Portal institucional multipágina para presentar empresa, múltiples servicios, casos y posicionamiento orgánico.',
      en: 'Multi-page institutional website presenting company capabilities, distinct services, and organic SEO.',
    },
    primaryBenefit: {
      es: 'Proyectá solidez institucional y posicioná cada línea de negocio con su propia página y estructura clara.',
      en: 'Project institutional credibility and give each service line its own structured, searchable page.',
    },
    heroTitle: {
      es: 'Un sitio corporativo a la altura de la trayectoria y solidez de tu empresa.',
      en: 'A corporate website built to match the credibility and scope of your business.',
    },
    heroSubtitle: {
      es: 'Arquitectura multipágina diseñada para empresas B2B, estudios, constructoras, clínicas e industrias.',
      en: 'Multi-page architecture designed for B2B companies, firms, clinics, contractors, and industrial suppliers.',
    },
    heroDescription: {
      es: 'Cuando una empresa ofrece varias líneas de servicio o compite por presupuestos relevantes, una sola página se queda corta. Construimos un portal institucional organizado, veloz y preparado para crecer en Google.',
      en: 'When your company offers multiple service lines or competes for meaningful contracts, a single page is not enough. We engineer structured, fast corporate portals ready to scale organically.',
    },
    ctaPrimary: {
      es: 'Solicitar presupuesto para web corporativa',
      en: 'Request a corporate website quote',
    },
    ctaSecondary: {
      es: 'Estimar en cotizador web',
      en: 'Estimate in web calculator',
    },
    problems: {
      es: [
        'Tu empresa hace trabajos de alto nivel pero su sitio actual luce anticuado o no transmite confianza frente a competidores.',
        'Tenés varios servicios distintos mezclados en una sola página sin espacio para explicar cada uno con claridad.',
        'Cuando un cliente busca tu especialidad en Google, no aparece ninguna página específica que responda a su necesidad.',
        'Tu equipo comercial no tiene enlaces claros para enviar por correo o WhatsApp al presentar una propuesta.',
      ],
      en: [
        'Your company delivers serious work, yet your current website feels dated compared to competitors.',
        'Multiple distinct services are crammed onto one page without room to explain scope clearly.',
        'Prospects searching Google for your specialties find no dedicated pages addressing their needs.',
        'Your sales team lacks clean, dedicated pages to attach when sending commercial proposals.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Desarrollamos un sitio web multipágina estructurado con Inicio, Nosotros, páginas de Servicios diferenciadas, Portfolio/Casos, Preguntas Frecuentes y Contacto integrado.',
        en: 'We build a structured multi-page site covering Home, About, individual Service pages, Portfolio/Cases, FAQs, and integrated Contact.',
      },
      howItWorks: {
        es: 'Cada área de negocio dispone de su propia URL y metadatos SEO, facilitando tanto la búsqueda orgánica como el envío directo de enlaces específicos a clientes potenciales.',
        en: 'Each service line gets its own clean URL and SEO metadata, supporting both organic search visibility and direct link sharing during sales outreach.',
      },
      processesImproved: {
        es: 'Acelera la instancia comercial previa a la reunión: el prospecto llega informado sobre cómo trabajás y qué soluciones ofrecés.',
        en: 'Improves pre-meeting sales readiness: prospects arrive informed about your capabilities and working process.',
      },
      businessAdaptation: {
        es: 'Definimos el mapa del sitio según tu estructura comercial real, sumando catálogo técnico, descarga de brochures, formularios segmentados o soporte bilingüe si operás en el exterior.',
        en: 'We tailor the sitemap to your actual business lines, adding technical catalogs, brochure downloads, segmented forms, or bilingual views for export markets.',
      },
      clientInputs: {
        es: 'Información de tus servicios, trayectoria, material gráfico real (fotos del equipo, obras, instalaciones o productos) y definición de los canales comerciales.',
        en: 'Service details, company background, real photography (team, projects, facilities, or products), and preferred contact channels.',
      },
      limitations: {
        es: 'Un sitio corporativo está orientado a comunicar, posicionar y captar contactos; si necesitás venta online con carrito y stock automatizado, corresponde combinarlo con una solución de E-commerce.',
        en: 'A corporate portal focuses on credibility, organic discovery, and lead capture; online checkout with automated inventory belongs in an E-commerce build.',
      },
    },
    differentiationNote: {
      es: '¿Web Corporativa o E-commerce? Elegí Web Corporativa cuando tus ventas se cierran por presupuesto, reunión o licitación. Elegí E-commerce cuando el cliente paga productos directamente online con carrito y envío.',
      en: 'Corporate Website vs. E-commerce: choose Corporate when sales close via quotes, meetings, or tenders; choose E-commerce when customers purchase products directly online.',
    },
    features: {
      core: {
        es: [
          'Mapa de navegación multipágina a medida (Inicio, Empresa, Servicios, Casos, Contacto)',
          'Arquitectura SEO técnica por página (títulos, descripciones, encabezados y Schema.org)',
          'Diseño responsive cuidado para escritorio, tablet y celular',
          'Formularios de consulta segmentados por área o servicio',
          'Despliegue optimizado con SSL, carga veloz y código mantenible',
        ],
        en: [
          'Custom multi-page navigation (Home, Company, Services, Work, Contact)',
          'Per-page technical SEO (titles, descriptions, heading hierarchy, Schema.org)',
          'Refined responsive UI across desktop, tablet, and mobile',
          'Inquiry forms segmented by service line',
          'Fast production deployment with SSL and clean maintainable code',
        ],
      },
      optional: {
        es: [
          'Panel autogestionable (CMS) para cargar novedades, casos o vacantes',
          'Soporte multi-idioma completo (ES / EN)',
          'Catálogo técnico filtrable sin pasarela de pago',
          'Sincronización automática de consultas con CRM o Google Sheets',
        ],
        en: [
          'Content Management System (CMS) for news, case studies, or job posts',
          'Full bilingual support (ES / EN)',
          'Filterable technical catalog without online checkout',
          'Automatic lead syncing into CRM or Google Sheets',
        ],
      },
      integrations: {
        es: [
          'Google Search Console y analítica web',
          'CRM comerciales, planillas de seguimiento o correo transaccional',
          'Agenda de reuniones online',
        ],
        en: [
          'Google Search Console and web analytics',
          'Commercial CRMs, tracking spreadsheets, or transactional email',
          'Online meeting schedulers',
        ],
      },
      externalRequirements: {
        es: [
          'Dominio institucional y cuentas de correo corporativo',
          'Material institucional verídico (textos base, logotipos, fotografías)',
        ],
        en: [
          'Corporate domain and professional email addresses',
          'Authentic company material (brand assets, core info, real photos)',
        ],
      },
    },
    demoType: 'web-corporativa',
    demoCaption: {
      es: 'Simulador interactivo de navegación multipágina institucional con vistas de Inicio, Servicios, Casos y Contacto.',
      en: 'Interactive multi-page corporate portal preview toggling between Home, Services, Cases, and Contact.',
    },
    useCases: [
      {
        sector: { es: 'Estudios jurídicos, contables, de arquitectura e ingeniería', en: 'Legal, accounting, architecture & engineering firms' },
        application: {
          es: 'Presentación clara de especialidades, equipo profesional, trayectoria y formulario de consulta segmentado.',
          en: 'Clear presentation of practice areas, senior partners, track record, and segmented inquiry forms.',
        },
      },
      {
        sector: { es: 'Constructores, distribuidoras y proveedores industriales B2B', en: 'Contractors, distributors & B2B industrial suppliers' },
        application: {
          es: 'Páginas por unidad de negocio, especificaciones técnicas y solicitudes de cotización ordenadas.',
          en: 'Dedicated business-unit pages, technical specs, and structured RFQ submission.',
        },
      },
      {
        sector: { es: 'Clínicas médicas y centros multidisciplinarios', en: 'Multi-specialty medical clinics' },
        application: {
          es: 'Detalle de especialidades, profesionales, cobertura médica y acceso rápido a turnos.',
          en: 'Directory of specialties, medical staff, coverage details, and quick booking access.',
        },
      },
    ],
    benefits: {
      es: [
        'Imagen institucional coherente que respalda presupuestos y licitaciones frente a clientes exigentes.',
        'Mejor base para posicionarse en Google al separar cada servicio en su propia URL.',
        'Herramienta comercial concreta que tu equipo puede compartir en presentaciones y reuniones.',
        'Propiedad del desarrollo sin depender de licencias cerradas ni plantillas sobrecargadas.',
      ],
      en: [
        'Cohesive institutional image supporting higher-value commercial proposals.',
        'Stronger organic search foundation by separating each service into its own URL.',
        'Practical sales asset your team can share before and after client meetings.',
        'Full code ownership without locked templates or bloated third-party themes.',
      ],
    },
    workflow: [
      {
        title: { es: 'Relevamiento institucional y mapa del sitio', en: 'Discovery & sitemap architecture' },
        description: { es: 'Definimos cuántas páginas necesita la empresa y qué objetivo cumple cada una.', en: 'We define required pages and the commercial role of each section.' },
      },
      {
        title: { es: 'Arquitectura de contenidos y UI', en: 'Content structure & UI design' },
        description: { es: 'Alineamos diseño visual con identidad de marca y redactamos mensajes claros.', en: 'We align visual identity and craft clear, jargon-free messaging.' },
      },
      {
        title: { es: 'Desarrollo multipágina y SEO técnico', en: 'Multi-page build & technical SEO' },
        description: { es: 'Programamos vistas, formularios segmentados, metadatos y rendimiento.', en: 'We engineer views, segmented forms, metadata, and performance.' },
      },
      {
        title: { es: 'QA integral y puesta en producción', en: 'Full QA & launch' },
        description: { es: 'Validamos en escritorio y celulares antes de publicar en tu dominio.', en: 'We validate desktop and mobile breakpoints before going live.' },
      },
    ],
    pricingModel: 'calculator',
    calculatorTier: 'multipage',
    investmentNote: {
      es: 'Compatible con el formato Web Multi-Página Corporativa de nuestro cotizador orientativo. Si el portal incluye áreas privadas o integraciones complejas, se cotiza tras relevamiento.',
      en: 'Maps to Corporate Multi-Page Web in our estimator. Portals with private dashboards or complex integrations are quoted after discovery.',
    },
    faq: [
      {
        question: { es: '¿Cuántas páginas incluye un sitio corporativo?', en: 'How many pages are included in a corporate website?' },
        answer: {
          es: 'El formato estándar contempla entre 4 y 6 vistas principales (por ejemplo Inicio, Nosotros, Servicios, Casos y Contacto), y puede escalarse según la cantidad de áreas de tu negocio.',
          en: 'A standard corporate build covers 4–6 main views (Home, About, Services, Work, Contact) and scales cleanly as needed.',
        },
      },
      {
        question: { es: '¿Puedo actualizar textos, proyectos o noticias sin saber programar?', en: 'Can my team edit text, projects, or news without coding?' },
        answer: {
          es: 'Sí, incorporando un panel autogestionable (CMS) adaptado a las secciones que necesites modificar con frecuencia.',
          en: 'Yes—by adding a tailored CMS connected to the sections your team updates regularly.',
        },
      },
      {
        question: { es: '¿El sitio corporativo puede estar en español e inglés?', en: 'Can the corporate site support both Spanish and English?' },
        answer: {
          es: 'Sí. Podemos construirlo bilingüe con rutas y metadatos propios para empresas que atienden clientes internacionales.',
          en: 'Yes. We build bilingual architectures with localized routes and metadata for international clients.',
        },
      },
      {
        question: { es: '¿Qué pasa si ya tengo una web vieja y no quiero perder posicionamiento?', en: 'What if we already have an older website and want to preserve SEO?' },
        answer: {
          es: 'Auditamos tus URLs actuales y configuramos redirecciones 301 para migrar al sitio nuevo sin romper enlaces existentes.',
          en: 'We audit existing URLs and configure 301 redirects so traffic transitions cleanly to the new structure.',
        },
      },
    ],
    relatedServices: ['landing-pages', 'rediseno-web', 'crm', 'mantenimiento-web'],
    finalCtaTitle: {
      es: '¿Necesitás un portal institucional que respalde el crecimiento de tu empresa?',
      en: 'Need an institutional website that supports your company’s next stage?',
    },
    finalCtaDescription: {
      es: 'Revisamos tu estructura actual y armamos un mapa de sitio claro con presupuesto y plazos por escrito.',
      en: 'We review your current presence and propose a clear sitemap with transparent scope and timeline.',
    },
    finalCtaButton: {
      es: 'Solicitar presupuesto para web corporativa',
      en: 'Request a corporate website quote',
    },
    seo: {
      title: {
        es: 'Desarrollo de Sitios Web Corporativos a Medida | Vértice Web Studio',
        en: 'Custom Corporate Website Development | Vértice Web Studio',
      },
      description: {
        es: 'Diseñamos sitios web corporativos multipágina rápidos, profesionales y preparados para posicionamiento orgánico B2B y B2C.',
        en: 'Fast, structured multi-page corporate websites engineered for institutional credibility and organic search growth.',
      },
    },
  },
  {
    id: 'ecommerce',
    number: '03',
    categoryId: 'web',
    slug: { es: 'ecommerce', en: 'ecommerce' },
    icon: 'shopping-bag',
    name: { es: 'Tiendas Online y E-commerce', en: 'Online Stores & E-commerce' },
    shortName: { es: 'E-commerce', en: 'E-commerce' },
    shortDescription: {
      es: 'Tienda online propia con catálogo, variantes, carrito, cobros integrados y gestión ordenada de pedidos.',
      en: 'Custom online store with product catalog, variants, cart, payment checkout, and order tracking.',
    },
    primaryBenefit: {
      es: 'Vendé todo el día desde tu propio canal sin depender únicamente de marketplaces ni pedidos manuales por chat.',
      en: 'Sell around the clock through your own branded channel without relying solely on marketplaces or manual chats.',
    },
    heroTitle: {
      es: 'Tu tienda online, preparada para vender con claridad y control.',
      en: 'Your online store, engineered for smooth buying and operational control.',
    },
    heroSubtitle: {
      es: 'Catálogo ágil, experiencia de compra simple desde el celular y cobros integrados.',
      en: 'Fast catalog browsing, mobile-first checkout, and integrated payment gateways.',
    },
    heroDescription: {
      es: 'Si hoy pasás precios por WhatsApp, confirmás stock a mano o pagás comisiones altas en plataformas cerradas, desarrollamos una tienda online adaptada a tus productos, reglas de venta y logística.',
      en: 'If you still quote prices over chat, check stock manually, or face rigid marketplace constraints, we build an online store tailored to your catalog, pricing rules, and fulfillment workflow.',
    },
    ctaPrimary: {
      es: 'Quiero crear mi tienda online',
      en: 'Build my online store',
    },
    ctaSecondary: {
      es: 'Estimar en cotizador web',
      en: 'Estimate in web calculator',
    },
    problems: {
      es: [
        'Los clientes preguntan precios, talles o disponibilidad uno por uno por Instagram y se enfrían antes de pagar.',
        'Tu tienda actual es lenta en el celular o tiene un proceso de compra confuso que genera abandonos.',
        'Necesitás reglas específicas (venta mayorista/minorista, variantes técnicas, combos o cotización por volumen) que una plantilla básica no resuelve bien.',
        'Los pedidos no quedan ordenados con el stock o la logística y generan errores de entrega.',
      ],
      en: [
        'Shoppers message one by one asking for prices, sizes, or stock and drop off before paying.',
        'Your current store feels sluggish on mobile or has a confusing checkout that causes abandonment.',
        'Your business needs custom rules (B2B/wholesale tiers, technical variants, bundles) rigid templates struggle to support.',
        'Orders are disconnected from stock and fulfillment, creating avoidable errors.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Desarrollamos una tienda online personalizada con catálogo navegable, filtros por categoría o atributo, fichas de producto claras, carrito de compras y checkout conectado a tu pasarela de pago.',
        en: 'We build a custom online store with structured catalog filters, clear product pages, shopping cart, and checkout connected to your payment provider.',
      },
      howItWorks: {
        es: 'El comprador explora el catálogo, elige variantes, calcula entrega o retiro y abona online. Vos recibís el pedido ordenado para preparar el despacho desde un panel claro.',
        en: 'Shoppers browse products, pick variants, select shipping or pickup, and pay online. You receive clean, structured orders ready for fulfillment.',
      },
      processesImproved: {
        es: 'Reduce la atención manual repetitiva en ventas estándar y centraliza pedidos, comprobantes y datos del comprador.',
        en: 'Cuts repetitive manual order handling and centralizes orders, receipts, and customer records.',
      },
      businessAdaptation: {
        es: 'Adaptamos la arquitectura a comercios minoristas, marcas propias, fabricantes que venden directo o distribuidores con listas mayoristas.',
        en: 'We adapt architecture for retail brands, direct-to-consumer manufacturers, or wholesale distributors with custom pricing tiers.',
      },
      clientInputs: {
        es: 'Listado de productos con precios, variantes, fotos limpias, políticas de envíos/cambios y cuentas verificadas en las pasarelas de pago elegidas.',
        en: 'Product catalog with prices, variants, clean photography, shipping/return policies, and verified payment gateway accounts.',
      },
      limitations: {
        es: 'La aprobación comercial de pasarelas de pago, tarifas logísticas y facturación electrónica depende de las cuentas externas del negocio. Evaluamos cada integración antes de presupuestar.',
        en: 'Payment gateway merchant approval, carrier rates, and fiscal invoicing depend on third-party accounts owned by your business. Every integration is scoped upfront.',
      },
    },
    differentiationNote: {
      es: '¿E-commerce o Catálogo Corporativo? Elegí E-commerce cuando el cliente cierra la compra y paga online. Si vendés productos complejos a medida donde el precio depende de planos o medidas, conviene un catálogo con solicitud de presupuesto.',
      en: 'E-commerce vs. Quote Catalog: choose E-commerce when shoppers pay online immediately; for custom-priced or engineered goods, a quote-request catalog is often more effective.',
    },
    features: {
      core: {
        es: [
          'Catálogo con categorías, buscador y filtros por atributos o variantes',
          'Fichas de producto optimizadas para lectura y compra desde el celular',
          'Carrito interactivo y proceso de checkout simplificado',
          'Integración con pasarela de pago principal (ej. Mercado Pago o Stripe según región)',
          'Panel para gestionar productos, precios, stock y estado de pedidos',
        ],
        en: [
          'Catalog with categories, search, and attribute/variant filters',
          'Mobile-optimized product detail pages',
          'Interactive cart and streamlined checkout flow',
          'Primary payment gateway integration (e.g., Mercado Pago or Stripe by region)',
          'Admin panel to manage products, pricing, inventory, and order status',
        ],
      },
      optional: {
        es: [
          'Doble pasarela o cobro multi-moneda (local + internacional)',
          'Listas de precios mayoristas o acceso para distribuidores',
          'Cupones de descuento, ventas por combos o recuperación de carrito',
          'Cálculo integrado de costos de envío por código postal',
        ],
        en: [
          'Dual gateway or multi-currency checkout (local + international)',
          'Wholesale price lists or B2B buyer login',
          'Discount coupons, product bundles, or cart recovery',
          'Postal-code shipping calculation',
        ],
      },
      integrations: {
        es: [
          'Pasarelas de pago (Mercado Pago, Stripe, transferencia bancaria con comprobante)',
          'Operadores logísticos o cálculo de retiro en local',
          'Sincronización con sistemas de gestión, stock o CRM',
        ],
        en: [
          'Payment providers (Mercado Pago, Stripe, bank transfer confirmation)',
          'Shipping carriers or in-store pickup rules',
          'Sync with inventory management systems or CRM',
        ],
      },
      externalRequirements: {
        es: [
          'Cuenta comercial verificada en la pasarela de pagos seleccionada',
          'Dominio propio y condiciones comerciales/política de devoluciones definidas',
          'Costos de infraestructura o comisiones propias de cada pasarela externa',
        ],
        en: [
          'Verified merchant account on chosen payment gateways',
          'Custom domain and defined shipping/return policies',
          'External hosting and payment processor transaction fees',
        ],
      },
    },
    demoType: 'ecommerce',
    demoCaption: {
      es: 'Simulador interactivo de catálogo, selección de variantes y carrito de compras (sin cobros reales).',
      en: 'Interactive catalog, variant selector, and shopping cart simulator (local only, no real charges).',
    },
    useCases: [
      {
        sector: { es: 'Indumentaria, calzado, accesorios y marcas propias', en: 'Apparel, footwear, accessories & DTC brands' },
        application: {
          es: 'Tienda visual cuidada con variantes de talle/color, guía de medidas y compra rápida desde Instagram.',
          en: 'Clean branded storefront with size/color variants, fit guides, and fast mobile checkout from social traffic.',
        },
      },
      {
        sector: { es: 'Fabricantes y comercios de equipamiento o artículos del hogar', en: 'Home goods, furniture & equipment retailers' },
        application: {
          es: 'Catálogo con especificaciones técnicas claras, cálculo de retiro/envío y opción de compra o consulta asistida.',
          en: 'Catalog with clear technical specs, delivery options, and hybrid buy-or-inquire flows.',
        },
      },
      {
        sector: { es: 'Distribuidores B2B y venta mayorista', en: 'B2B distributors & wholesale suppliers' },
        application: {
          es: 'Pedidos por bulto o cantidad mínima con historial de compras y confirmación ágil.',
          en: 'Minimum-quantity bulk ordering with repeat order history and clear status tracking.',
        },
      },
    ],
    benefits: {
      es: [
        'Canal de venta disponible las 24 horas con información unificada de precios y stock.',
        'Experiencia de compra clara desde teléfonos móviles sin fricciones innecesarias.',
        'Control directo sobre tus datos de clientes, catálogo y diseño de marca.',
        'Arquitectura preparada para conectar luego con CRM, automatizaciones o gestión de inventario.',
      ],
      en: [
        'Always-on sales channel with unified pricing and product availability.',
        'Frictionless mobile buying experience tailored to your customers.',
        'Full ownership of customer data, brand experience, and catalog structure.',
        'Ready to integrate with CRM, automation workflows, or inventory systems later.',
      ],
    },
    workflow: [
      {
        title: { es: 'Relevamiento comercial y catálogo', en: 'Commercial & catalog discovery' },
        description: { es: 'Analizamos categorías, variantes, medios de pago y logística de entrega.', en: 'We map categories, variants, payment methods, and fulfillment rules.' },
      },
      {
        title: { es: 'Diseño de experiencia de compra', en: 'Storefront & checkout UX' },
        description: { es: 'Prototipamos catálogo, ficha de producto y carrito enfocados en móvil.', en: 'We design catalog, product pages, and mobile-first checkout.' },
      },
      {
        title: { es: 'Desarrollo e integraciones', en: 'Build & payment integration' },
        description: { es: 'Implementamos tienda, panel administrador, pagos y notificaciones.', en: 'We engineer storefront, admin dashboard, payments, and alerts.' },
      },
      {
        title: { es: 'Pruebas de compra y lanzamiento', en: 'Sandbox testing & launch' },
        description: { es: 'Simulamos pedidos completos en entorno de prueba antes de abrir al público.', en: 'We test complete order flows in sandbox mode before going live.' },
      },
    ],
    pricingModel: 'calculator',
    calculatorTier: 'ecommerce',
    investmentNote: {
      es: 'Compatible con el formato E-Commerce Personalizado del cotizador web. Integraciones con ERP o reglas mayoristas complejas se dimensionan aparte tras diagnóstico.',
      en: 'Maps to Custom E-Commerce in the web estimator. ERP integrations or complex wholesale logic are scoped separately.',
    },
    faq: [
      {
        question: { es: '¿Qué pasarelas de pago se pueden integrar?', en: 'Which payment gateways can be integrated?' },
        answer: {
          es: 'Trabajamos habitualmente con Mercado Pago para Argentina/LatAm, Stripe para cobros internacionales, y opciones de transferencia bancaria con envío de comprobante.',
          en: 'We commonly integrate Mercado Pago for Argentina/LatAm, Stripe for international payments, and bank transfer confirmation flows.',
        },
      },
      {
        question: { es: '¿Puedo cargar productos nuevos y cambiar precios yo mismo?', en: 'Can I add products and update prices myself?' },
        answer: {
          es: 'Sí. Incluimos un panel de administración claro para editar catálogo, precios, fotos, stock y estado de pedidos sin tocar código.',
          en: 'Yes. We provide a clean admin interface to update products, pricing, photos, stock, and order statuses without coding.',
        },
      },
      {
        question: { es: '¿Cobran comisión por cada venta realizada en la tienda?', en: 'Do you charge a commission per sale?' },
        answer: {
          es: 'No. Vértice Web Studio no cobra comisiones sobre tus ventas. Solo abonás las comisiones propias de la pasarela de pago que elijas utilizar.',
          en: 'No. Vértice Web Studio charges zero sales commissions. You only pay your chosen payment processor’s standard fees.',
        },
      },
      {
        question: { es: '¿Se puede conectar la tienda con un sistema de stock o facturación?', en: 'Can the store connect to inventory or billing software?' },
        answer: {
          es: 'Sí, siempre que tu sistema actual disponga de API o exportación compatible. Lo evaluamos durante el diagnóstico técnico inicial.',
          en: 'Yes, whenever your existing software provides an API or compatible sync mechanism, evaluated during discovery.',
        },
      },
    ],
    relatedServices: ['automatizacion-procesos', 'integraciones', 'crm', 'mantenimiento-web'],
    finalCtaTitle: {
      es: '¿Querés lanzar o profesionalizar tu canal de ventas online?',
      en: 'Ready to launch or upgrade your online sales channel?',
    },
    finalCtaDescription: {
      es: 'Contanos qué vendés, cómo cobrás hoy y cómo entregás pedidos para proponerte la arquitectura más conveniente.',
      en: 'Tell us what you sell, how you take payments, and how you fulfill orders so we can propose the right architecture.',
    },
    finalCtaButton: {
      es: 'Quiero crear mi tienda online',
      en: 'Build my online store',
    },
    seo: {
      title: {
        es: 'Desarrollo de Tiendas Online y E-commerce a Medida | Vértice Web Studio',
        en: 'Custom E-commerce & Online Store Development | Vértice Web Studio',
      },
      description: {
        es: 'Creamos tiendas online personalizadas con catálogo ágil, carrito móvil, pasarelas de pago y gestión de pedidos sin comisiones por venta.',
        en: 'Custom online stores with fast catalogs, mobile-first checkout, payment gateways, and order management with zero agency sales commissions.',
      },
    },
  },
  {
    id: 'rediseno-web',
    number: '04',
    categoryId: 'web',
    slug: { es: 'rediseno-web', en: 'web-redesign' },
    icon: 'refresh-cw',
    name: { es: 'Rediseño y Optimización Web', en: 'Web Redesign & Optimization' },
    shortName: { es: 'Rediseño Web', en: 'Web Redesign' },
    shortDescription: {
      es: 'Renovación visual, técnica y de conversión para sitios existentes lentos, obsoletos o difíciles de usar en móvil.',
      en: 'Visual, technical, and conversion overhaul for slow, outdated, or mobile-unfriendly existing websites.',
    },
    primaryBenefit: {
      es: 'Transformá una web vieja que frena ventas en un activo veloz, claro y adaptado a estándares actuales.',
      en: 'Turn an outdated site holding back sales into a fast, modern asset built to convert.',
    },
    heroTitle: {
      es: 'Renová tu sitio actual para cargar más rápido y convertir mejor.',
      en: 'Modernize your existing website for faster speed and clearer conversion.',
    },
    heroSubtitle: {
      es: 'Auditoría real, rediseño moderno, optimización móvil y migración cuidada sin perder tu dominio.',
      en: 'Practical audit, modern redesign, mobile optimization, and careful migration preserving your domain.',
    },
    heroDescription: {
      es: 'Tener un sitio lento, roto en el celular o visualmente desactualizado resta confianza incluso si tu servicio es excelente. Auditamos qué está fallando hoy y rediseñamos estructura, interfaz y rendimiento.',
      en: 'A slow, visually outdated, or mobile-broken site erodes trust even when your service is top-notch. We audit what is holding your current site back and overhaul its UI, structure, and performance.',
    },
    ctaPrimary: {
      es: 'Solicitar auditoría y rediseño web',
      en: 'Request a website audit & redesign',
    },
    ctaSecondary: {
      es: 'Ver cómo trabajamos',
      en: 'See our methodology',
    },
    problems: {
      es: [
        'Tu sitio fue hecho hace años y al abrirlo desde un teléfono hay que hacer zoom o los botones se enciman.',
        'Tarda varios segundos en cargar por imágenes pesadas, plugins viejos o plantillas sobrecargadas.',
        'La estética ya no representa el nivel profesional actual de tu empresa ni el valor de lo que vendés.',
        'Recibís visitas pero casi nadie completa el formulario ni entiende rápido cómo contactarte.',
      ],
      en: [
        'Your website was built years ago and requires pinching or shows broken buttons on smartphones.',
        'Pages take several seconds to load due to uncompressed images, outdated plugins, or bloated themes.',
        'The visual look no longer reflects your company’s current professionalism or pricing.',
        'Visitors arrive, yet very few complete your form or quickly spot how to contact you.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Partimos de un diagnóstico concreto de tu sitio actual (velocidad, experiencia móvil, estructura comercial y SEO técnico) y ejecutamos un rediseño integral o una reconstrucción moderna según convenga.',
        en: 'We start with a concrete audit of your live site (speed, mobile UX, commercial structure, technical SEO) and execute either a targeted overhaul or a clean rebuild.',
      },
      howItWorks: {
        es: 'Trabajamos sobre un entorno de prueba paralelo para que tu web actual siga funcionando sin interrupciones hasta el momento exacto del cambio.',
        en: 'We build in a parallel staging environment so your current website stays online without downtime until launch.',
      },
      processesImproved: {
        es: 'Clarifica el recorrido del visitante, mejora los tiempos de respuesta en móvil y ordena la captación de consultas.',
        en: 'Clarifies visitor navigation, improves mobile responsiveness, and streamlines inquiry capture.',
      },
      businessAdaptation: {
        es: 'Respetamos tus activos valiosos (dominio, correos, contenido vigente y URLs posicionadas) eliminando el peso innecesario y las trabas de usabilidad.',
        en: 'We preserve valuable assets (domain, email accounts, active copy, and ranking URLs) while stripping out bloat and UX friction.',
      },
      clientInputs: {
        es: 'URL del sitio actual, acceso al gestor/hosting si se migra contenido y feedback sobre qué servicios priorizás vender hoy.',
        en: 'Current website URL, access to existing assets/hosting if migrating, and clarity on today’s commercial priorities.',
      },
      limitations: {
        es: 'Si el sitio actual corre sobre un código o CMS muy comprometido, recomendamos reconstruir en arquitectura limpia en lugar de parchar código frágil; lo informamos con transparencia en el diagnóstico.',
        en: 'If the legacy codebase is severely brittle, we recommend a clean rebuild over fragile patching—communicated transparently during discovery.',
      },
    },
    differentiationNote: {
      es: '¿Rediseño Web o Mantenimiento Web? El Rediseño Web implica renovar estructura, interfaz, código y experiencia de usuario. El Mantenimiento Web se enfoca en conservar estable, actualizado y seguro un sitio que ya funciona bien.',
      en: 'Web Redesign vs. Maintenance: Redesign reworks layout, UX, messaging, and technical architecture; Maintenance keeps an already solid site updated, secure, and running smoothly.',
    },
    features: {
      core: {
        es: [
          'Diagnóstico inicial de usabilidad móvil, rendimiento y claridad comercial',
          'Nueva interfaz moderna alineada con tu posicionamiento actual',
          'Optimización de imágenes (WebP), tipografía y tiempos de carga',
          'Reorganización de llamados a la acción y formularios de consulta',
          'Mapeo de redirecciones 301 para cuidar enlaces e indexación previa',
        ],
        en: [
          'Initial audit of mobile usability, speed, and commercial clarity',
          'Modernized UI aligned with your current market positioning',
          'Image optimization (WebP), typography cleanup, and load-speed improvements',
          'Reworked calls to action and streamlined inquiry forms',
          '301 redirect mapping to protect existing URLs and search equity',
        ],
      },
      optional: {
        es: [
          'Reescritura comercial de textos y propuesta de valor',
          'Incorporación de cotizador, agenda de turnos o nuevas secciones de servicio',
          'Migración a hosting moderno de mayor velocidad y estabilidad',
        ],
        en: [
          'Commercial copywriting refresh and value-proposition clarity',
          'Addition of quote estimators, booking flows, or new service pages',
          'Migration to faster, cleaner modern hosting infrastructure',
        ],
      },
      integrations: {
        es: [
          'Conservación o actualización de Google Analytics, Search Console y píxeles',
          'Conexión de formularios con correo definitivo, CRM o WhatsApp',
        ],
        en: [
          'Preservation or upgrade of Google Analytics, Search Console, and pixels',
          'Form connection to professional email, CRM, or WhatsApp',
        ],
      },
      externalRequirements: {
        es: [
          'Acceso al panel de DNS para apuntar la nueva versión al dominio existente',
          'Respaldo o acceso a recursos gráficos actuales del negocio',
        ],
        en: [
          'DNS access to switch your existing domain cleanly to the new version',
          'Access to current brand files and photography',
        ],
      },
    },
    demoType: 'rediseno-web',
    demoCaption: {
      es: 'Comparador interactivo ilustrativo de Antes vs. Después en claridad comercial, jerarquía móvil y rendimiento.',
      en: 'Interactive illustrative Before vs. After comparator showing mobile hierarchy, clarity, and load optimization.',
    },
    useCases: [
      {
        sector: { es: 'Pymes consolidadas con sitio institucional de hace 5+ años', en: 'Established SMEs with 5+ year-old websites' },
        application: {
          es: 'Modernización visual y técnica sin perder historia ni contactos, actualizando la propuesta a los servicios vigentes.',
          en: 'Visual and technical modernization aligning the site with current services while keeping existing search equity.',
        },
      },
      {
        sector: { es: 'Negocios con WordPress lento o saturado de plugins', en: 'Businesses struggling with slow, plugin-heavy sites' },
        application: {
          es: 'Migración a arquitectura liviana y estable con menor mantenimiento y carga veloz en celulares.',
          en: 'Transition to a clean, lightweight frontend with faster mobile loading and fewer breakage points.',
        },
      },
      {
        sector: { es: 'Empresas en rebranding o expansión comercial', en: 'Companies undergoing rebranding or market expansion' },
        application: {
          es: 'Actualización de identidad, nuevos rubros y versión bilingüe para captar nuevos mercados.',
          en: 'Brand refresh, expanded service catalog, and bilingual version for new regions.',
        },
      },
    ],
    benefits: {
      es: [
        'Primera impresión profesional acorde a la madurez actual de tu empresa.',
        'Mejor experiencia de navegación en teléfonos móviles, donde ocurre gran parte de las consultas.',
        'Eliminación de errores visuales, enlaces rotos y peso innecesario que frena la carga.',
        'Transición controlada sin interrumpir tus correos corporativos ni tu dominio.',
      ],
      en: [
        'Professional first impression matching your company’s current maturity.',
        'Cleaner smartphone navigation where most local and ad traffic arrives.',
        'Elimination of broken layouts, dead links, and unnecessary asset bloat.',
        'Controlled cutover without disrupting your domain or corporate email.',
      ],
    },
    workflow: [
      {
        title: { es: 'Auditoría de la web actual', en: 'Current site audit' },
        description: { es: 'Detectamos cuellos de botella en diseño, móvil, velocidad y SEO.', en: 'We identify bottlenecks in UX, mobile, speed, and SEO.' },
      },
      {
        title: { es: 'Plan de rediseño y redirecciones', en: 'Redesign & redirect plan' },
        description: { es: 'Definimos qué se conserva, qué se mejora y el mapa de URLs.', en: 'We map what stays, what gets reworked, and 301 redirects.' },
      },
      {
        title: { es: 'Desarrollo en entorno paralelo', en: 'Staging build' },
        description: { es: 'Construimos y revisamos con vos la nueva versión sin bajar la actual.', en: 'We build and review the new site alongside your live site.' },
      },
      {
        title: { es: 'Migración y verificación final', en: 'Cutover & post-launch QA' },
        description: { es: 'Publicamos en tu dominio y validamos formularios, SSL y enlaces.', en: 'We launch on your domain and verify SSL, forms, and links.' },
      },
    ],
    pricingModel: 'custom-diagnosis',
    investmentNote: {
      es: 'El presupuesto depende del tamaño del sitio actual, si conviene optimizar la base existente o reconstruir en limpio, y el volumen de contenido a migrar. Se cotiza tras auditar tu URL.',
      en: 'Budget depends on current site size, whether optimizing or rebuilding cleanly makes more sense, and migration volume. Quoted after auditing your URL.',
    },
    faq: [
      {
        question: { es: '¿Mi sitio actual va a quedar fuera de línea durante el rediseño?', en: 'Will my current site go offline during the redesign?' },
        answer: {
          es: 'No. Desarrollamos y probamos la nueva versión en un entorno temporal paralelo y realizamos el cambio de dominio una vez aprobada.',
          en: 'No. We build and review the new site in a staging environment and switch DNS only after your approval.',
        },
      },
      {
        question: { es: '¿Voy a perder mis correos corporativos al cambiar la web?', en: 'Will my corporate email accounts be affected?' },
        answer: {
          es: 'No. Los registros DNS de correo (MX/SPF/DKIM) son independientes de los registros de la web y se preservan intactos durante el cambio.',
          en: 'No. Email DNS records (MX/SPF/DKIM) are independent of web records and remain untouched during migration.',
        },
      },
      {
        question: { es: '¿Pueden rediseñar solo una parte o conviene rehacer todo?', en: 'Can you redesign just part of the site, or rebuild everything?' },
        answer: {
          es: 'Lo evaluamos honestamente en el diagnóstico inicial: si tu plataforma actual es sana podemos mejorarla; si limita rendimiento o seguridad, te mostramos por qué conviene reconstruirla.',
          en: 'We evaluate that honestly during discovery: if the current stack is healthy we improve it; if it blocks speed or maintainability we explain why a clean rebuild is better.',
        },
      },
      {
        question: { es: '¿Incluye revisión de textos y estructura comercial?', en: 'Does it include messaging and commercial structure review?' },
        answer: {
          es: 'Sí. Un buen rediseño no es solo cambiar colores: ordenamos títulos, propuesta de valor y llamados a la acción para que el visitante entienda rápido.',
          en: 'Yes. Effective redesign is not just cosmetic—we reorganize headings, value propositions, and calls to action for clarity.',
        },
      },
    ],
    relatedServices: ['landing-pages', 'web-corporativa', 'mantenimiento-web', 'ecommerce'],
    finalCtaTitle: {
      es: '¿Querés que auditemos tu sitio actual y te mostremos qué mejorar primero?',
      en: 'Want us to audit your current website and highlight the highest-impact fixes?',
    },
    finalCtaDescription: {
      es: 'Compartinos el enlace de tu web actual y te preparamos un diagnóstico claro con alcance recomendado.',
      en: 'Share your current website URL and we will prepare a practical diagnosis with recommended scope.',
    },
    finalCtaButton: {
      es: 'Solicitar auditoría y rediseño',
      en: 'Request audit & redesign',
    },
    seo: {
      title: {
        es: 'Rediseño y Optimización de Sitios Web | Vértice Web Studio',
        en: 'Website Redesign & Performance Optimization | Vértice Web Studio',
      },
      description: {
        es: 'Auditamos y rediseñamos sitios web lentos o desactualizados para mejorar experiencia móvil, velocidad de carga, SEO técnico y conversión.',
        en: 'We audit and redesign slow or outdated websites to improve mobile UX, loading speed, technical SEO, and lead conversion.',
      },
    },
  },
  {
    id: 'mantenimiento-web',
    number: '05',
    categoryId: 'web',
    slug: { es: 'mantenimiento-web', en: 'web-maintenance' },
    icon: 'shield-check',
    name: { es: 'Mantenimiento y Soporte Web', en: 'Web Maintenance & Support' },
    shortName: { es: 'Mantenimiento Web', en: 'Web Maintenance' },
    shortDescription: {
      es: 'Acompañamiento técnico continuo para actualizaciones, respaldos, monitoreo de disponibilidad y mejoras evolutivas.',
      en: 'Ongoing technical care covering updates, backups, uptime checks, and incremental improvements.',
    },
    primaryBenefit: {
      es: 'Tranquilidad operativa sabiendo que tenés respaldo técnico cuando necesitás cambiar contenido o resolver un imprevisto.',
      en: 'Peace of mind knowing a technical team handles updates, issues, and periodic content changes.',
    },
    heroTitle: {
      es: 'Mantené tu sitio estable, actualizado y listo para acompañar tu negocio.',
      en: 'Keep your website stable, updated, and aligned with your evolving business.',
    },
    heroSubtitle: {
      es: 'Soporte técnico opcional por abono mensual o bolsa de horas, sin ataduras obligatorias.',
      en: 'Optional recurring care or on-demand support hours—never forced upon delivery.',
    },
    heroDescription: {
      es: 'Un sitio web abandonado acumula precios viejos, formularios que dejan de llegar, certificados vencidos o dependencias obsoletas. Ofrecemos mantenimiento técnico y evolutivo adaptado a la frecuencia real de tu negocio.',
      en: 'An unattended website accumulates outdated pricing, silent form failures, or stale dependencies. We provide structured technical maintenance and iterative updates tailored to your real pace.',
    },
    ctaPrimary: {
      es: 'Consultar por soporte y mantenimiento',
      en: 'Inquire about web maintenance',
    },
    ctaSecondary: {
      es: 'Ver preguntas frecuentes',
      en: 'Read FAQs',
    },
    problems: {
      es: [
        'Necesitás cambiar un precio, horario, foto o servicio y no tenés a quién acudir o el desarrollador anterior desapareció.',
        'Un formulario dejó de entregar consultas hace semanas y nadie lo notó.',
        'Dependencias, librerías o certificados requieren actualización periódica y nadie realiza respaldos preventivos.',
        'Querés sumar mejoras chicas todos los meses sin tener que contratar un proyecto grande cada vez.',
      ],
      en: [
        'You need to update pricing, hours, photos, or services and have no reliable technical contact.',
        'A contact form silently stopped delivering leads for weeks without anyone noticing.',
        'Dependencies, libraries, or configurations need periodic updates and preventive backups.',
        'You want steady small improvements each month without scoping a full project every time.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Establecemos un esquema claro de mantenimiento preventivo y evolutivo que cubre controles de disponibilidad, revisión de formularios, actualizaciones de dependencias y cambios de contenido acordados.',
        en: 'We establish a clear preventive and evolutionary care routine covering uptime checks, form tests, dependency updates, and agreed content edits.',
      },
      howItWorks: {
        es: 'Acordamos el alcance y la frecuencia de tareas según tu tipo de sitio (landing, portal corporativo, e-commerce o aplicación) y registrás pedidos por un canal directo y ordenado.',
        en: 'We define scope and cadence based on your site type (landing, corporate, store, or app) with a direct, traceable request channel.',
      },
      processesImproved: {
        es: 'Evita interrupciones evitables, mantiene la información comercial siempre al día y acorta tiempos de respuesta ante cambios del negocio.',
        en: 'Prevents avoidable downtime, keeps commercial information current, and speeds up routine adjustments.',
      },
      businessAdaptation: {
        es: 'Funciona tanto para sitios desarrollados por Vértice Web Studio como para sitios externos (previa auditoría técnica de compatibilidad).',
        en: 'Available for sites built by Vértice Web Studio as well as external websites following an initial technical compatibility check.',
      },
      clientInputs: {
        es: 'Accesos al repositorio/hosting y comunicación oportuna cuando necesites publicar novedades, promociones o cambios comerciales.',
        en: 'Repository/hosting access and timely notice when publishing new offers, updates, or seasonal changes.',
      },
      limitations: {
        es: 'El mantenimiento cubre estabilidad, correcciones y ajustes acotados; desarrollos de módulos grandes o rediseños completos se presupuestan por separado con total transparencia.',
        en: 'Maintenance covers stability, fixes, and scoped updates; major new modules or full redesigns are quoted separately.',
      },
    },
    differentiationNote: {
      es: '¿Es obligatorio contratar mantenimiento? No. Si preferís administrar tu sitio por tu cuenta o pedir cambios puntuales a demanda, el código es tuyo. El mantenimiento recurrente es 100% opcional.',
      en: 'Is maintenance mandatory? No. You own your codebase and can self-manage or request ad-hoc updates. Recurring maintenance is strictly optional.',
    },
    features: {
      core: {
        es: [
          'Verificación periódica de funcionamiento de formularios y enlaces críticos',
          'Actualización preventiva de dependencias técnicas y seguridad',
          'Respaldos periódicos del código y configuración',
          'Ajustes programados de textos, imágenes, precios o banners según alcance',
          'Reporte breve de tareas realizadas en el período',
        ],
        en: [
          'Periodic verification of contact forms and critical user paths',
          'Preventive security and dependency updates',
          'Scheduled backups of codebase and configuration',
          'Routine text, photo, pricing, or banner updates within scope',
          'Concise summary of tasks completed each cycle',
        ],
      },
      optional: {
        es: [
          'Creación periódica de nuevas secciones o landing pages de campaña',
          'Optimización continua de velocidad y seguimiento SEO técnico',
          'Soporte prioritario para tiendas online en fechas comerciales clave',
        ],
        en: [
          'Periodic creation of new campaign sections or landing pages',
          'Ongoing performance and technical SEO tuning',
          'Priority support for online stores during peak sales events',
        ],
      },
      integrations: {
        es: [
          'Monitoreo de disponibilidad y alertas de caída',
          'Control de vencimiento de dominio y certificado SSL',
        ],
        en: [
          'Uptime monitoring and outage notifications',
          'Domain and SSL certificate renewal tracking',
        ],
      },
      externalRequirements: {
        es: [
          'Acceso técnico al repositorio o plataforma de despliegue vigente',
          'Renovación de servicios de terceros (dominio, hosting o APIs) a cargo del titular',
        ],
        en: [
          'Technical access to the active repository or hosting platform',
          'Third-party renewals (domain, hosting, external APIs) kept active by owner',
        ],
      },
    },
    demoType: 'mantenimiento-web',
    demoCaption: {
      es: 'Panel ilustrativo de estado de servicios, actualizaciones pendientes y registro de tareas técnicas.',
      en: 'Illustrative web care console displaying service checks, updates, and maintenance logs.',
    },
    useCases: [
      {
        sector: { es: 'Tiendas online y comercios con promociones frecuentes', en: 'Online stores with seasonal promotions' },
        application: {
          es: 'Cambios rápidos de banners, revisión del checkout antes de fechas fuertes y control de velocidad.',
          en: 'Fast campaign banner updates, pre-event checkout checks, and ongoing speed hygiene.',
        },
      },
      {
        sector: { es: 'Empresas sin equipo interno de sistemas', en: 'SMEs without an in-house IT team' },
        application: {
          es: 'Respaldo técnico mensual para no depender de soluciones improvisadas cada vez que algo necesita actualizarse.',
          en: 'Reliable monthly technical partner so updates never depend on last-minute improvisation.',
        },
      },
      {
        sector: { es: 'Sitios corporativos y aplicaciones activas', en: 'Active corporate sites & web portals' },
        application: {
          es: 'Control periódico de formularios, dependencias y evolución gradual de nuevas secciones.',
          en: 'Routine form audits, dependency maintenance, and steady evolution of new sections.',
        },
      },
    ],
    benefits: {
      es: [
        'Continuidad operativa y detección temprana de errores en formularios o integraciones.',
        'Contenido comercial actualizado sin fricción ni demoras innecesarias.',
        'Modalidad flexible (recurrente o por demanda) acordada por escrito según tu volumen real.',
        'Historial ordenado de cambios técnicos y respaldos verificables.',
      ],
      en: [
        'Operational continuity and early detection of form or integration issues.',
        'Up-to-date commercial messaging without bottlenecks.',
        'Flexible engagement (recurring or on-demand) agreed in writing around your real workload.',
        'Clean changelog of technical updates and verified backups.',
      ],
    },
    workflow: [
      {
        title: { es: 'Revisión técnica inicial', en: 'Initial technical review' },
        description: { es: 'Auditamos tecnología, hosting, formularios y estado actual del sitio.', en: 'We review stack, hosting, forms, and current site health.' },
      },
      {
        title: { es: 'Definición de alcance y frecuencia', en: 'Scope & cadence agreement' },
        description: { es: 'Acordamos si conviene acompañamiento recurrente o soporte puntual.', en: 'We agree on recurring coverage or on-demand support.' },
      },
      {
        title: { es: 'Ejecución preventiva y ajustes', en: 'Preventive care & updates' },
        description: { es: 'Realizamos controles, actualizaciones y cambios solicitados con registro.', en: 'We execute checks, updates, and tracked content adjustments.' },
      },
      {
        title: { es: 'Resumen periódico', en: 'Periodic summary' },
        description: { es: 'Te compartimos qué se revisó y oportunidades concretas de mejora.', en: 'We share completed items and practical improvement notes.' },
      },
    ],
    pricingModel: 'recurring-optional',
    investmentNote: {
      es: 'Ofrecemos contratación recurrente mensual opcional o intervención puntual a demanda. No publicamos tarifas cerradas porque el alcance depende de la complejidad del sitio (landing, e-commerce o sistema) y la frecuencia de cambios.',
      en: 'Available as an optional monthly retainer or on-demand support. Scope and terms are agreed per project based on site complexity and update frequency.',
    },
    faq: [
      {
        question: { es: '¿Pueden mantener un sitio que no desarrollaron ustedes?', en: 'Can you maintain a website built by another agency?' },
        answer: {
          es: 'Sí, previa revisión técnica breve para confirmar el stack, accesos y estado del código antes de comprometernos.',
          en: 'Yes, following a quick technical review of the stack, access credentials, and code health.',
        },
      },
      {
        question: { es: '¿Puedo dar de baja o pausar el mantenimiento cuando quiera?', en: 'Can I pause or cancel recurring maintenance anytime?' },
        answer: {
          es: 'Sí. Las condiciones de contratación y aviso se acuerdan por escrito sin permanencias forzadas ni secuestro de dominio o código.',
          en: 'Yes. Terms are set clearly in writing with no lock-in and full retention of your domain and code.',
        },
      },
      {
        question: { es: '¿Qué diferencia hay entre soporte técnico y desarrollo de funciones nuevas?', en: 'What is the difference between support and new feature development?' },
        answer: {
          es: 'El mantenimiento cubre estabilidad, actualizaciones, correcciones y ajustes acotados. Nuevas integraciones o módulos completos se estiman aparte antes de ejecutarlos.',
          en: 'Maintenance covers stability, updates, fixes, and scoped edits. New integrations or major modules are quoted separately before work begins.',
        },
      },
      {
        question: { es: '¿También monitorean formularios y certificados SSL?', en: 'Do you also check forms and SSL certificates?' },
        answer: {
          es: 'Sí. Verificar que los formularios sigan entregando consultas y que el certificado HTTPS opere correctamente es parte esencial del control preventivo.',
          en: 'Yes. Ensuring forms continue delivering leads and HTTPS certificates stay healthy is a core preventive check.',
        },
      },
    ],
    relatedServices: ['rediseno-web', 'web-corporativa', 'ecommerce', 'integraciones'],
    finalCtaTitle: {
      es: '¿Necesitás respaldo técnico confiable para tu web actual?',
      en: 'Need dependable ongoing technical support for your website?',
    },
    finalCtaDescription: {
      es: 'Contanos qué plataforma usás hoy y con qué frecuencia necesitás cambios para definir un esquema a tu medida.',
      en: 'Tell us your current platform and how often you need updates so we can propose a practical plan.',
    },
    finalCtaButton: {
      es: 'Consultar por mantenimiento web',
      en: 'Inquire about web maintenance',
    },
    seo: {
      title: {
        es: 'Mantenimiento y Soporte Técnico Web | Vértice Web Studio',
        en: 'Website Maintenance & Technical Support | Vértice Web Studio',
      },
      description: {
        es: 'Servicio opcional de mantenimiento web, actualizaciones preventivas, control de formularios, respaldos y evolución continua para sitios y tiendas online.',
        en: 'Optional website maintenance, preventive updates, form checks, backups, and ongoing technical support for corporate sites and online stores.',
      },
    },
  },
];
