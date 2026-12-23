import { Language, PortfolioProject } from '../types';

/**
 * FUENTE ÚNICA DE VERDAD DEL PORTFOLIO DE VÉRTICE WEB STUDIO.
 *
 * Para reclasificar un proyecto en el futuro (por ejemplo, pasar un demo a real)
 * o sumar nuevos clientes reales/sistemas, editá únicamente la propiedad `kind`
 * ('real' | 'conceptual') o agregá un nuevo ítem en `PORTFOLIO_CATALOG`.
 *
 * Regla editorial obligatoria:
 * - Nunca presentar proyectos conceptuales como clientes reales.
 * - Nunca incluir porcentajes de crecimiento, conversiones, reseñas o métricas ficticias.
 */

interface RawPortfolioRecord {
  id: string;
  kind: 'real' | 'conceptual';
  serviceArea: 'web' | 'systems' | 'automation' | 'digitalization';
  webFormat?: 'basic' | 'multipage' | 'ecommerce';
  image: string;
  imageObjectPosition?: string;
  liveUrl?: string;
  stack: string[];
  es: {
    title: string;
    industry: string;
    categoryLabel: string;
    imageAlt: string;
    summary: string;
    context: string;
    implementation: string[];
  };
  en: {
    title: string;
    industry: string;
    categoryLabel: string;
    imageAlt: string;
    summary: string;
    context: string;
    implementation: string[];
  };
}

export const PORTFOLIO_CATALOG: readonly RawPortfolioRecord[] = [
  {
    id: 'the-candy-house-pets',
    kind: 'real',
    serviceArea: 'web',
    webFormat: 'multipage',
    image: '/images/portfolio-candy-house.webp',
    imageObjectPosition: 'center center',
    liveUrl: 'https://criadero-canino-2-0-2026.vercel.app',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Diseño Responsive', 'WhatsApp Directo'],
    es: {
      title: 'The Candy House Pets',
      industry: 'Criadero especializado',
      categoryLabel: 'Desarrollo web',
      imageAlt: 'Vista previa del sitio web real desarrollado para The Candy House Pets',
      summary:
        'Sitio web desarrollado para presentar la propuesta del criadero, ordenar consultas frecuentes de familias interesadas y centralizar el contacto directo.',
      context:
        'El cliente necesitaba una presencia web propia que ordenara la información sobre sus ejemplares, cuidados y disponibilidad sin depender únicamente de mensajes repetitivos en redes sociales.',
      implementation: [
        'Arquitectura clara orientada a lectura rápida desde teléfonos móviles y escritorio.',
        'Presentación estructurada de secciones informativas, galería y preguntas clave.',
        'Acceso directo a consulta por WhatsApp para agilizar el primer contacto comercial.',
        'Despliegue moderno con certificado SSL y optimización de carga.',
      ],
    },
    en: {
      title: 'The Candy House Pets',
      industry: 'Specialized Kennel',
      categoryLabel: 'Web Development',
      imageAlt: 'Preview of the live website built for The Candy House Pets',
      summary:
        'Custom website built to present the kennel, organize key information for prospective families, and streamline direct inquiries.',
      context:
        'The client needed a dedicated web presence to organize information about care standards and availability instead of relying solely on repetitive social media messages.',
      implementation: [
        'Clear responsive structure designed for fast browsing on mobile and desktop.',
        'Structured showcase sections, gallery presentation, and essential client guidance.',
        'Direct WhatsApp inquiry access to simplify initial contact.',
        'Modern SSL-secured deployment with asset optimization.',
      ],
    },
  },
  {
    id: 'veterinaria-san-anton',
    kind: 'conceptual',
    serviceArea: 'web',
    webFormat: 'basic',
    image: '/images/portfolio-san-anton.webp',
    imageObjectPosition: 'center center',
    liveUrl: 'https://demo-veterinaria-silk.vercel.app/#inicio',
    stack: ['React', 'Tailwind CSS', 'Arquitectura One-Page', 'UI Accesible'],
    es: {
      title: 'Clínica Veterinaria San Antón',
      industry: 'Salud veterinaria',
      categoryLabel: 'Demo · Web de servicios',
      imageAlt: 'Vista previa del proyecto conceptual Clínica Veterinaria San Antón',
      summary:
        'Demostración funcional orientada a clínicas y consultorios que necesitan presentar especialidades, horarios de atención y acceso rápido a turnos o urgencias.',
      context:
        'Prototipo diseñado por el estudio para ilustrar cómo estructurar un sitio claro y confiable para servicios de salud locales con foco en navegación móvil.',
      implementation: [
        'Secciones de especialidades, equipo profesional y ubicación de acceso inmediato.',
        'Jerarquía visual enfocada en consultas rápidas desde dispositivos móviles.',
        'Flujo de contacto directo configurable para turnos y consultas frecuentes.',
      ],
    },
    en: {
      title: 'Clínica Veterinaria San Antón',
      industry: 'Veterinary Care',
      categoryLabel: 'Demo · Service Website',
      imageAlt: 'Preview of conceptual demo project Clínica Veterinaria San Antón',
      summary:
        'Functional demonstration tailored for local clinics needing clear presentation of specialties, opening hours, and quick appointment contact.',
      context:
        'Studio prototype demonstrating how to structure a trustworthy, mobile-first service website for local healthcare practices.',
      implementation: [
        'Structured specialty breakdown, location details, and clear service hierarchy.',
        'Mobile-first layout focused on fast reading and low-friction navigation.',
        'Configurable direct inquiry flow for bookings and general questions.',
      ],
    },
  },
  {
    id: 'kinetix-athletic-club',
    kind: 'conceptual',
    serviceArea: 'web',
    webFormat: 'basic',
    image: '/images/portfolio-kinetix.webp',
    imageObjectPosition: 'center center',
    liveUrl: 'https://proyecto-web-gimnasio-7w6p.vercel.app/#instalaciones',
    stack: ['React', 'Tailwind CSS', 'Motion', 'Diseño Visual Editorial'],
    es: {
      title: 'KINETIX Athletic Club',
      industry: 'Fitness y entrenamiento',
      categoryLabel: 'Demo · Landing comercial',
      imageAlt: 'Vista previa del proyecto conceptual KINETIX Athletic Club',
      summary:
        'Demo funcional para centros deportivos y gimnasios que buscan presentar instalaciones, disciplinas, planes de membresía y captación de visitas.',
      context:
        'Concepto desarrollado por Vértice Web Studio para mostrar dirección visual de alto contraste, recorrido de secciones y presentación de planes.',
      implementation: [
        'Recorrido visual de instalaciones, programas de entrenamiento y horarios.',
        'Comparativa clara de membresías sin fricción de lectura.',
        'Estructura preparada para conectar reservas de clases de prueba.',
      ],
    },
    en: {
      title: 'KINETIX Athletic Club',
      industry: 'Fitness & Training',
      categoryLabel: 'Demo · Commercial Landing',
      imageAlt: 'Preview of conceptual demo project KINETIX Athletic Club',
      summary:
        'Functional demo for gyms and athletic clubs focused on presenting facilities, programs, memberships, and trial visit inquiries.',
      context:
        'Studio concept demonstrating high-contrast visual direction, clean plan comparison, and structured section pacing.',
      implementation: [
        'Visual overview of facilities, training disciplines, and schedules.',
        'Clear membership presentation designed for quick scanning.',
        'Layout ready to connect trial-session booking workflows.',
      ],
    },
  },
  {
    id: 'fierro-y-fuego',
    kind: 'conceptual',
    serviceArea: 'web',
    webFormat: 'ecommerce',
    image: '/images/portfolio-fierro-fuego.webp',
    imageObjectPosition: 'center 35%',
    liveUrl: 'https://parrillas-tambor-website.vercel.app',
    stack: ['React', 'Tailwind CSS', 'Catálogo Digital', 'Flujo de Pedido'],
    es: {
      title: 'Fierro y Fuego',
      industry: 'Fabricación y catálogo comercial',
      categoryLabel: 'Demo · Catálogo / E-commerce',
      imageAlt: 'Vista previa del proyecto conceptual Fierro y Fuego',
      summary:
        'Prototipo de catálogo digital orientado a fabricantes y comercios que exhiben modelos, especificaciones técnicas y consultas de compra personalizadas.',
      context:
        'Demostración creada por el estudio para ejemplificar la presentación de productos físicos con foco en ficha técnica, variaciones y consulta directa.',
      implementation: [
        'Catálogo visual organizado por modelos, medidas y materiales.',
        'Arquitectura extensible a carrito de compras y pasarelas de pago.',
        'Navegación pensada para compartir fichas de producto por enlace directo.',
      ],
    },
    en: {
      title: 'Fierro y Fuego',
      industry: 'Craft Manufacturing & Retail',
      categoryLabel: 'Demo · Catalog / E-commerce',
      imageAlt: 'Preview of conceptual demo project Fierro y Fuego',
      summary:
        'Digital catalog prototype tailored for manufacturers and shops showcasing product models, specifications, and custom order inquiries.',
      context:
        'Studio demonstration illustrating physical product presentation with structured technical specs and direct purchase inquiry flow.',
      implementation: [
        'Visual catalog organized by models, dimensions, and materials.',
        'Architecture extensible to full cart and payment gateway checkout.',
        'Clean product layout easy to share via direct messaging links.',
      ],
    },
  },
  {
    id: 'valmont-propiedades',
    kind: 'conceptual',
    serviceArea: 'web',
    webFormat: 'multipage',
    image: '/images/portfolio-valmont.webp',
    imageObjectPosition: 'center center',
    liveUrl: 'https://valmont-propiedades.vercel.app/index.html',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Portal Inmobiliario'],
    es: {
      title: 'Valmont Propiedades',
      industry: 'Real Estate',
      categoryLabel: 'Demo · Portal corporativo',
      imageAlt: 'Vista previa del proyecto conceptual Valmont Propiedades',
      summary:
        'Demo de portal corporativo e inmobiliario diseñado para mostrar propiedades destacadas, filtros de exploración y contacto estructurado por operación.',
      context:
        'Concepto técnico creado por Vértice para ilustrar la estructura de un sitio multi-sección con estética sobria y fichas ordenadas.',
      implementation: [
        'Estructura corporativa con fichas de propiedades y criterios de búsqueda.',
        'Estética editorial sobria orientada a credibilidad institucional.',
        'Base integrable a paneles autogestionables o CRM inmobiliarios.',
      ],
    },
    en: {
      title: 'Valmont Propiedades',
      industry: 'Real Estate',
      categoryLabel: 'Demo · Corporate Portal',
      imageAlt: 'Preview of conceptual demo project Valmont Propiedades',
      summary:
        'Corporate real estate portal demo built to present featured listings, browsing filters, and structured property inquiries.',
      context:
        'Technical studio concept illustrating a multi-section corporate architecture with understated visual restraint and clean listing cards.',
      implementation: [
        'Corporate structure featuring property cards and browsing categories.',
        'Restrained editorial styling designed for institutional credibility.',
        'Foundation ready to connect with CMS panels or real estate CRMs.',
      ],
    },
  },
];

export function getPortfolioProjects(lang: Language): PortfolioProject[] {
  return PORTFOLIO_CATALOG.map((item) => {
    const copy = item[lang];
    return {
      id: item.id,
      kind: item.kind,
      serviceArea: item.serviceArea,
      webFormat: item.webFormat,
      title: copy.title,
      industry: copy.industry,
      categoryLabel: copy.categoryLabel,
      image: item.image,
      imageAlt: copy.imageAlt,
      imageObjectPosition: item.imageObjectPosition,
      liveUrl: item.liveUrl,
      summary: copy.summary,
      context: copy.context,
      implementation: copy.implementation,
      stack: item.stack,
    };
  });
}

export function splitPortfolioByKind(projects: PortfolioProject[]): {
  realProjects: PortfolioProject[];
  conceptualProjects: PortfolioProject[];
} {
  return {
    realProjects: projects.filter((p) => p.kind === 'real'),
    conceptualProjects: projects.filter((p) => p.kind === 'conceptual'),
  };
}
