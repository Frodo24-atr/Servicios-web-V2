import { SolutionCategoryDefinition } from '../../types';

export const SOLUTION_CATEGORIES: SolutionCategoryDefinition[] = [
  {
    id: 'web',
    order: '01',
    slug: {
      es: 'desarrollo-web',
      en: 'web-development',
    },
    icon: 'layout',
    name: {
      es: 'Desarrollo Web y E-commerce',
      en: 'Web Development & E-commerce',
    },
    shortName: {
      es: 'Desarrollo Web',
      en: 'Web Development',
    },
    tagline: {
      es: 'Presencia digital rápida, clara y enfocada en generar consultas o ventas.',
      en: 'Fast, clear digital presence designed to generate qualified inquiries and online sales.',
    },
    heroTitle: {
      es: 'Sitios web y tiendas online a medida para captar clientes todos los días.',
      en: 'Custom websites and online stores built to attract customers every day.',
    },
    heroDescription: {
      es: 'Desde landing pages orientadas a campañas hasta portales corporativos, tiendas online, rediseños técnicos y soporte continuo. Construimos sitios pensados para abrir rápido en el celular y convertir visitas en conversaciones comerciales.',
      en: 'From campaign-focused landing pages to corporate sites, custom e-commerce stores, technical redesigns, and ongoing maintenance. Built to load smoothly on mobile and turn visitors into inquiries.',
    },
    overview: {
      es: 'Tu sitio web es el único canal digital que realmente te pertenece, sin depender de cambios de algoritmos ni de responder uno por uno mensajes básicos en redes sociales.',
      en: 'Your website is the only digital channel you truly own, independent of social media algorithms or answering repetitive direct messages manually.',
    },
    whenToChoose: {
      es: [
        'Cuando necesitás lanzar una campaña publicitaria o captar consultas con una landing directa.',
        'Cuando tu empresa creció y requiere un portal institucional serio que respalde presupuestos de mayor valor.',
        'Cuando querés vender catálogo online con cobros propios o renovar una web lenta y desactualizada.',
      ],
      en: [
        'When you need to launch an ad campaign or capture leads through a focused landing page.',
        'When your company has grown and needs a solid corporate portal supporting higher-value proposals.',
        'When you want to sell products online with integrated payments or overhaul an outdated, slow site.',
      ],
    },
    ctaLabel: {
      es: 'Consultar por Desarrollo Web',
      en: 'Inquire about Web Development',
    },
    seo: {
      title: {
        es: 'Desarrollo Web y E-commerce a Medida | Vértice Web Studio',
        en: 'Custom Web Development & E-commerce | Vértice Web Studio',
      },
      description: {
        es: 'Diseño y desarrollo de landing pages, sitios web corporativos, tiendas online, rediseño web y mantenimiento técnico para empresas y profesionales.',
        en: 'Custom landing pages, corporate websites, e-commerce stores, web redesigns, and technical maintenance for growing businesses.',
      },
    },
  },
  {
    id: 'systems',
    order: '02',
    slug: {
      es: 'sistemas-aplicaciones',
      en: 'systems-applications',
    },
    icon: 'layers',
    name: {
      es: 'Sistemas y Aplicaciones',
      en: 'Systems & Applications',
    },
    shortName: {
      es: 'Sistemas y Apps',
      en: 'Systems & Apps',
    },
    tagline: {
      es: 'Software a medida para reemplazar planillas dispersas y ordenar tu operación.',
      en: 'Custom software to replace scattered spreadsheets and structure daily operations.',
    },
    heroTitle: {
      es: 'Sistemas y aplicaciones adaptados a la forma real en que trabaja tu equipo.',
      en: 'Systems and applications built around the way your team actually works.',
    },
    heroDescription: {
      es: 'Desarrollamos sistemas de gestión interna, CRM comerciales, plataformas de turnos y reservas, aplicaciones web personalizadas y productos mínimos viables (MVP) diseñados para escalar por etapas.',
      en: 'We build internal management systems, commercial CRMs, appointment and booking platforms, custom web applications, and MVPs designed to evolve step by step.',
    },
    overview: {
      es: 'Cuando las planillas de cálculo se rompen, los datos quedan duplicados o un software genérico te cobra por módulos que no usás, un desarrollo a medida devuelve el control sobre tu operación.',
      en: 'When spreadsheets break, records get duplicated, or generic SaaS tools force rigid workflows, custom software gives you direct control over your operation.',
    },
    whenToChoose: {
      es: [
        'Cuando tu operación ya superó Excel y necesitás usuarios con roles, historial y reportes centralizados.',
        'Cuando perdés seguimiento comercial, reservas o clientes por gestionar todo desde chats informales.',
        'Cuando buscás validar una plataforma digital propia (MVP) o crear un portal exclusivo para clientes o técnicos.',
      ],
      en: [
        'When your team has outgrown spreadsheets and needs user roles, audit trails, and centralized reporting.',
        'When leads, bookings, or clients slip through the cracks across informal messaging threads.',
        'When you want to launch a custom web portal or validate a digital product (MVP).',
      ],
    },
    ctaLabel: {
      es: 'Solicitar diagnóstico de sistema',
      en: 'Request a system diagnosis',
    },
    seo: {
      title: {
        es: 'Sistemas y Aplicaciones Web a Medida | Vértice Web Studio',
        en: 'Custom Business Systems & Web Applications | Vértice Web Studio',
      },
      description: {
        es: 'Desarrollo de sistemas de gestión empresarial, CRM a medida, sistemas de turnos y reservas, aplicaciones web personalizadas y plataformas MVP.',
        en: 'Custom business management systems, tailored CRMs, online booking systems, bespoke web apps, and digital MVP platforms.',
      },
    },
  },
  {
    id: 'automation',
    order: '03',
    slug: {
      es: 'automatizacion-ia',
      en: 'automation-ai',
    },
    icon: 'workflow',
    name: {
      es: 'Automatización e Inteligencia Artificial',
      en: 'Automation & Artificial Intelligence',
    },
    shortName: {
      es: 'Automatización e IA',
      en: 'Automation & AI',
    },
    tagline: {
      es: 'Flujos conectados y asistentes útiles para eliminar tareas repetitivas.',
      en: 'Connected workflows and practical AI assistants that eliminate repetitive manual tasks.',
    },
    heroTitle: {
      es: 'Automatizá tareas repetitivas y conectá tus herramientas con criterio práctico.',
      en: 'Automate repetitive tasks and connect your business tools pragmatically.',
    },
    heroDescription: {
      es: 'Implementamos automatizaciones de procesos, chatbots de atención inicial, asistentes de IA entrenados con tu documentación, integraciones vía API y lectura estructurada de comprobantes o formularios.',
      en: 'We implement process automation, first-line chatbots, AI assistants grounded in your documentation, API integrations, and structured document data extraction.',
    },
    overview: {
      es: 'No implementamos inteligencia artificial por moda: analizamos dónde tu equipo pierde horas copiando datos, respondiendo lo mismo o cargando archivos a mano, y diseñamos flujos confiables con control humano.',
      en: 'We do not add AI for buzzwords: we pinpoint where your team loses hours retyping data, answering repetitive questions, or processing files manually, and build reliable workflows with human oversight.',
    },
    whenToChoose: {
      es: [
        'Cuando un mismo dato se copia manualmente entre formularios, correos, planillas, CRM y facturación.',
        'Cuando recibís muchas consultas repetitivas fuera de horario o tardás demasiado en responder leads.',
        'Cuando procesás facturas, remitos, PDFs o documentación interna que consume horas administrativas.',
      ],
      en: [
        'When the same record is copied by hand across forms, emails, spreadsheets, CRMs, and billing.',
        'When repetitive inquiries pile up after hours or leads wait too long for a first reply.',
        'When invoices, PDFs, or internal documents require repetitive manual data entry.',
      ],
    },
    ctaLabel: {
      es: 'Evaluar automatización',
      en: 'Evaluate automation scope',
    },
    seo: {
      title: {
        es: 'Automatización de Procesos e Inteligencia Artificial | Vértice Web Studio',
        en: 'Process Automation & Applied AI | Vértice Web Studio',
      },
      description: {
        es: 'Automatización empresarial, chatbots de atención, asistentes de IA con datos propios, integraciones entre sistemas y APIs, y procesamiento inteligente de documentos.',
        en: 'Business process automation, automated chatbots, custom AI assistants, API integrations, and intelligent document processing.',
      },
    },
  },
  {
    id: 'digitalization',
    order: '04',
    slug: {
      es: 'digitalizacion-empresarial',
      en: 'business-digitalization',
    },
    icon: 'wrench',
    name: {
      es: 'Digitalización Empresarial e Industrial',
      en: 'Business & Industrial Digitalization',
    },
    shortName: {
      es: 'Digitalización Empresarial',
      en: 'Business Digitalization',
    },
    tagline: {
      es: 'Orden operativo, trazabilidad documental y control de mantenimiento en tiempo real.',
      en: 'Operational order, document traceability, and real-time maintenance tracking.',
    },
    heroTitle: {
      es: 'Reemplazá papeles, carpetas y controles informales por trazabilidad digital.',
      en: 'Replace paper logs, scattered folders, and informal tracking with digital traceability.',
    },
    heroDescription: {
      es: 'Diseñamos herramientas prácticas para gestión documental, alertas de vencimientos, mantenimiento industrial, digitalización de circuitos operativos y tableros de indicadores para tomar mejores decisiones.',
      en: 'We design practical tools for digital document management, expiration alerts, industrial maintenance tracking, operational workflows, and management dashboards.',
    },
    overview: {
      es: 'Combinamos ingeniería de software con experiencia técnica en operación y mantenimiento electromecánico para construir herramientas que la oficina y el taller realmente adoptan en el día a día.',
      en: 'We combine software engineering with hands-on electromechanical maintenance background to build tools that both administrative staff and shop-floor technicians actually use.',
    },
    whenToChoose: {
      es: [
        'Cuando contratos, seguros, habilitaciones o certificaciones vencen por falta de alertas tempranas.',
        'Cuando el mantenimiento de equipos, flotas o maquinaria depende de cuadernos, WhatsApp o memoria.',
        'Cuando necesitás aprobar compras, inspecciones o partes diarios y ver indicadores consolidados en un tablero.',
      ],
      en: [
        'When contracts, permits, insurance policies, or certifications expire due to manual tracking.',
        'When equipment, fleet, or machinery maintenance still relies on paper notebooks or chat threads.',
        'When operational checklists, approvals, and KPI dashboards need to be centralized in one place.',
      ],
    },
    ctaLabel: {
      es: 'Planificar digitalización',
      en: 'Plan your digitalization',
    },
    seo: {
      title: {
        es: 'Digitalización Empresarial e Industrial | Vértice Web Studio',
        en: 'Business & Industrial Digitalization | Vértice Web Studio',
      },
      description: {
        es: 'Gestión documental digital, control de vencimientos y alertas, software de mantenimiento industrial, digitalización de procesos operativos y dashboards de negocio.',
        en: 'Digital document management, expiration alerts, industrial maintenance management, operational process digitalization, and BI dashboards.',
      },
    },
  },
];
