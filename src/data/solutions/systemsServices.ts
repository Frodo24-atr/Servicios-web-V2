import { SolutionServiceDefinition } from '../../types';

export const SYSTEMS_SERVICES: SolutionServiceDefinition[] = [
  {
    id: 'sistemas-gestion',
    number: '06',
    categoryId: 'systems',
    slug: { es: 'sistemas-gestion', en: 'business-management' },
    icon: 'layers',
    name: { es: 'Sistemas de Gestión Empresarial', en: 'Business Management Systems' },
    shortName: { es: 'Sistemas de Gestión', en: 'Management Systems' },
    shortDescription: {
      es: 'Software interno a medida para centralizar pedidos, stock, compras, clientes y reportes operativos en un solo lugar.',
      en: 'Custom internal software to centralize orders, inventory, purchasing, clients, and operational reports.',
    },
    primaryBenefit: {
      es: 'Dejá atrás planillas dispersas y errores de carga con un sistema diseñado alrededor de tu operación real.',
      en: 'Move past scattered spreadsheets and duplicate data entry with a system built around your workflow.',
    },
    heroTitle: {
      es: 'Ordená stock, pedidos y operación interna en un sistema pensado para tu empresa.',
      en: 'Structure inventory, orders, and daily operations in one system built for your business.',
    },
    heroSubtitle: {
      es: 'Software a medida con usuarios, roles, trazabilidad y reportes, sin pagar licencias infladas por módulos que no usás.',
      en: 'Custom software with roles, traceability, and reporting—without paying for bloated modules you never use.',
    },
    heroDescription: {
      es: 'Cuando ventas carga en una planilla, depósito anota en otra y administración revisa comprobantes por WhatsApp, los errores se vuelven inevitables. Construimos sistemas de gestión modulares que unifican tu circuito operativo paso a paso.',
      en: 'When sales uses one spreadsheet, warehouse tracks another, and finance chases receipts over chat, mistakes are inevitable. We engineer modular internal systems that unify your operation step by step.',
    },
    ctaPrimary: {
      es: 'Necesito un sistema de gestión',
      en: 'Request a management system diagnosis',
    },
    ctaSecondary: {
      es: 'Ver cómo trabajamos',
      en: 'See our process',
    },
    problems: {
      es: [
        'Tu equipo maneja varias planillas de Excel que se pisan, se desactualizan o dependen de una sola persona para entenderlas.',
        'Un pedido cambia de estado en depósito o taller y administración o ventas se enteran tarde.',
        'Evaluaste ERPs enlatados pero son caros, rígidos y obligan a cambiar la forma eficiente en que ya trabaja tu pyme.',
        'Te cuesta saber cuánto stock real hay, qué pedidos están demorados o qué clientes tienen saldo pendiente.',
      ],
      en: [
        'Multiple spreadsheets overwrite each other, fall out of sync, or rely on one person to maintain.',
        'An order changes status in the warehouse or workshop while sales and admin find out too late.',
        'Off-the-shelf ERPs feel expensive and rigid, forcing your team into workflows that do not fit.',
        'Getting an accurate view of real stock, delayed orders, or pending accounts takes hours of manual work.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Desarrollamos una aplicación web interna accesible desde navegador (escritorio, tablet o celular) con módulos específicos para tu operación: stock, pedidos, proveedores, clientes, órdenes internas y exportación de reportes.',
        en: 'We build a browser-based internal web system (desktop, tablet, mobile) with modules tailored to your business: inventory, orders, suppliers, clients, internal tickets, and exportable reports.',
      },
      howItWorks: {
        es: 'Cada área accede con su usuario y permisos definidos. Cuando se registra una venta o salida de mercadería, el sistema actualiza saldos, deja historial con fecha y usuario, y dispara alertas configuradas.',
        en: 'Each team member signs in with role-based permissions. Recording an order or stock movement updates balances, logs an audit trail with timestamp and user, and surfaces relevant alerts.',
      },
      processesImproved: {
        es: 'Elimina la doble carga manual entre sectores, reduce errores de inventario y brinda visibilidad inmediata a dirección.',
        en: 'Eliminates duplicate manual entry across departments, cuts stock discrepancies, and gives leadership live visibility.',
      },
      businessAdaptation: {
        es: 'Se construye por fases priorizando primero el cuello de botella más urgente (por ejemplo stock + pedidos) para que el equipo lo adopte rápido y luego sumar módulos.',
        en: 'Delivered in phases—starting with your biggest bottleneck (such as stock and orders) for fast adoption before expanding modules.',
      },
      clientInputs: {
        es: 'Reuniones breves de relevamiento con quienes ejecutan el proceso diario, planillas actuales de referencia y definición de permisos por rol.',
        en: 'Short discovery sessions with people running daily operations, sample current spreadsheets, and role permission rules.',
      },
      limitations: {
        es: 'No reemplazamos la tarea de tu contador ni emitimos validaciones fiscales sin integración oficial acordada; la conexión con facturación electrónica o sistemas contables se evalúa en el alcance técnico.',
        en: 'We do not replace your accountant or fiscal compliance advisors; official tax/e-invoicing integrations are scoped explicitly during technical discovery.',
      },
    },
    differentiationNote: {
      es: '¿Sistema de Gestión o CRM? El Sistema de Gestión ordena toda la operación interna (stock, compras, producción, entregas, cuentas). El CRM se enfoca exclusivamente en el área comercial (prospectos, presupuestos y seguimiento de ventas).',
      en: 'Management System vs. CRM: a Management System runs internal operations (inventory, purchasing, fulfillment, accounts); a CRM focuses specifically on sales pipelines and lead follow-up.',
    },
    features: {
      core: {
        es: [
          'Control de usuarios, roles y permisos diferenciados por área',
          'Módulos operativos a medida (stock, pedidos, compras, clientes o trabajos)',
          'Historial de movimientos con trazabilidad de quién hizo cada cambio y cuándo',
          'Buscadores rápidos, filtros operativos y exportación a Excel/PDF',
          'Diseño usable tanto en oficina como desde tablets o celulares en depósito',
        ],
        en: [
          'Role-based access control tailored to each department',
          'Custom operational modules (inventory, orders, purchasing, clients, or jobs)',
          'Full change history tracking who updated each record and when',
          'Fast search, operational filters, and Excel/PDF exports',
          'Clean UI usable on office desktops as well as warehouse tablets',
        ],
      },
      optional: {
        es: [
          'Módulo de multi-depósito o múltiples sucursales',
          'Alertas automáticas de stock mínimo o pedidos vencidos',
          'Generación de remitos internos, órdenes de compra o comprobantes en PDF',
          'Portal externo para que tus clientes consulten el estado de sus pedidos',
        ],
        en: [
          'Multi-warehouse or multi-branch support',
          'Automated low-stock or overdue-order alerts',
          'Internal delivery notes, purchase orders, or PDF vouchers',
          'External customer portal for live order status tracking',
        ],
      },
      integrations: {
        es: [
          'Conexión con tienda online (E-commerce) para sincronizar stock y pedidos',
          'Integración con planillas, correo transaccional o CRM comercial',
          'Conexión vía API con facturación electrónica o software contable compatible',
        ],
        en: [
          'E-commerce storefront sync for unified inventory and orders',
          'Email notifications, spreadsheets, or commercial CRM sync',
          'API links to compatible accounting or electronic invoicing providers',
        ],
      },
      externalRequirements: {
        es: [
          'Infraestructura en la nube (servidor/base de datos) contratada a nombre de tu empresa',
          'Designación de un referente interno para validar pantallas y capacitar al equipo',
        ],
        en: [
          'Cloud hosting and database infrastructure provisioned under your company account',
          'Internal project owner to validate workflows and guide team adoption',
        ],
      },
    },
    demoType: 'sistemas-gestion',
    demoCaption: {
      es: 'Demostración ilustrativa de tablero de gestión con inventario, pedidos activos y filtro por estado.',
      en: 'Illustrative operations dashboard showing inventory levels, active orders, and status filters.',
    },
    useCases: [
      {
        sector: { es: 'Distribuidoras, mayoristas y comercios con varios depósitos', en: 'Distributors, wholesalers & multi-warehouse retailers' },
        application: {
          es: 'Control de entradas/salidas de stock, armado de pedidos por cliente y alertas de reposición.',
          en: 'Tracking stock movements, order picking by account, and low-inventory restock alerts.',
        },
      },
      {
        sector: { es: 'Talleres, imprentas y empresas de servicios técnicos', en: 'Workshops, print shops & technical service firms' },
        application: {
          es: 'Seguimiento de órdenes de trabajo, insumos utilizados, estado de avance y entregas.',
          en: 'Job ticket tracking, materials consumed, production stages, and client handoff.',
        },
      },
      {
        sector: { es: 'Pymes de fabricación a pedido', en: 'Made-to-order manufacturing SMEs' },
        application: {
          es: 'Control de presupuestos aprobados, compras a proveedores y fechas comprometidas de despacho.',
          en: 'Linking approved quotes, supplier purchasing, and promised delivery dates.',
        },
      },
    ],
    benefits: {
      es: [
        'Una única fuente de verdad compartida entre ventas, depósito y administración.',
        'Menor dependencia de planillas frágiles o del conocimiento guardado en la cabeza de una persona.',
        'Escalabilidad progresiva: empezás con los módulos esenciales y crecés a medida que el equipo lo pide.',
        'Propiedad del sistema sin costos crecientes por cantidad de usuarios en licencias cerradas.',
      ],
      en: [
        'Single source of truth shared across sales, warehouse, and administration.',
        'Less reliance on fragile spreadsheets or tribal knowledge.',
        'Phased scalability: launch core modules first and expand as your operation grows.',
        'Full software ownership without escalating per-seat SaaS licensing traps.',
      ],
    },
    workflow: [
      {
        title: { es: 'Relevamiento operativo real', en: 'Operational workflow discovery' },
        description: { es: 'Mapeamos tus procesos actuales, planillas y puntos donde hoy se pierden datos.', en: 'We map current steps, spreadsheets, and data bottlenecks.' },
      },
      {
        title: { es: 'Definición de alcance por etapas', en: 'Phased architecture & scope' },
        description: { es: 'Priorizamos el núcleo de mayor impacto y definimos pantallas y permisos.', en: 'We prioritize high-impact modules, screens, and user roles.' },
      },
      {
        title: { es: 'Desarrollo iterativo con entregas parciales', en: 'Iterative build with milestone demos' },
        description: { es: 'Validás avances reales cada semana antes de pasar al siguiente módulo.', en: 'You review working milestones weekly before moving forward.' },
      },
      {
        title: { es: 'Pruebas, migración inicial y puesta en marcha', en: 'Testing, initial data import & rollout' },
        description: { es: 'Cargamos datos base, capacitamos al equipo y acompañamos el arranque.', en: 'We import initial records, onboard staff, and support rollout.' },
      },
    ],
    pricingModel: 'custom-diagnosis',
    investmentNote: {
      es: 'El presupuesto depende de la cantidad de módulos, roles de usuario, volumen de datos e integraciones externas. Elaboramos una propuesta cerrada por etapas tras el diagnóstico inicial.',
      en: 'Budget depends on module count, user roles, data model complexity, and external integrations. Quoted in phases following technical discovery.',
    },
    faq: [
      {
        question: { es: '¿Conviene desarrollar un sistema a medida o comprar un software enlatado?', en: 'Should we build custom software or buy an off-the-shelf tool?' },
        answer: {
          es: 'Si un software estándar cubre el 90% de tu necesidad a buen costo, te lo decimos con honestidad. El desarrollo a medida conviene cuando tu operativa es particular, necesitás integrar varias herramientas o los enlatados te cobran licencias altas por funciones que no usás.',
          en: 'If an off-the-shelf tool covers 90% of your workflow affordably, we tell you honestly. Custom makes sense when your workflow is unique, integrations matter, or per-seat SaaS costs grow too high.',
        },
      },
      {
        question: { es: '¿Podemos empezar con un solo módulo e ir sumando el resto después?', en: 'Can we start with one core module and add others later?' },
        answer: {
          es: 'Sí, de hecho es nuestra recomendación habitual. Lanzar primero el módulo más crítico acelera la adopción del equipo y permite validar cada mejora con uso real.',
          en: 'Yes—that is our recommended approach. Launching the highest-priority module first speeds up adoption and grounds future iterations in real usage.',
        },
      },
      {
        question: { es: '¿El sistema funciona desde el celular y sin instalar programas?', en: 'Does the system work on mobile browsers without installing desktop apps?' },
        answer: {
          es: 'Sí. Al ser una aplicación web segura, se accede desde cualquier navegador moderno en PC, tablet o celular con usuario y contraseña.',
          en: 'Yes. As a secure web application, your team logs in from any modern browser on desktop, tablet, or smartphone.',
        },
      },
      {
        question: { es: '¿Qué costos mensuales de infraestructura tiene mantener un sistema propio?', en: 'What ongoing cloud infrastructure costs should we expect?' },
        answer: {
          es: 'Depende del volumen de usuarios y almacenamiento, pero para una pyme típica el servidor y base de datos en la nube suelen ser muy accesibles y quedan contratados directamente a tu nombre.',
          en: 'It depends on user load and storage, though typical SME cloud hosting and database tiers remain modest and are billed directly under your account.',
        },
      },
    ],
    relatedServices: ['crm', 'dashboards', 'integraciones', 'gestion-documental'],
    finalCtaTitle: {
      es: '¿Listo para reemplazar planillas dispersas por un sistema claro y ordenado?',
      en: 'Ready to replace scattered spreadsheets with a structured internal system?',
    },
    finalCtaDescription: {
      es: 'Contanos qué procesos querés ordenar primero y armamos un diagnóstico técnico sin compromiso.',
      en: 'Tell us which operational workflows need structure first and we will prepare a practical technical diagnosis.',
    },
    finalCtaButton: {
      es: 'Solicitar diagnóstico para sistema de gestión',
      en: 'Request management system diagnosis',
    },
    seo: {
      title: {
        es: 'Desarrollo de Sistemas de Gestión Empresarial a Medida | Vértice Web Studio',
        en: 'Custom Business Management Systems Development | Vértice Web Studio',
      },
      description: {
        es: 'Creamos sistemas de gestión a medida para pymes: control de stock, pedidos, compras, clientes, permisos por rol y reportes operativos.',
        en: 'Custom internal management systems for SMEs covering inventory, orders, purchasing, client records, role permissions, and reporting.',
      },
    },
  },
  {
    id: 'crm',
    number: '07',
    categoryId: 'systems',
    slug: { es: 'crm', en: 'crm' },
    icon: 'users',
    name: { es: 'CRM y Gestión de Clientes', en: 'CRM & Customer Management' },
    shortName: { es: 'CRM y Clientes', en: 'CRM & Clients' },
    shortDescription: {
      es: 'Embudo comercial y ficha unificada de cada cliente para registrar consultas, presupuestos y seguimiento sin olvidar nadie.',
      en: 'Commercial pipeline and unified customer records to track inquiries, quotes, and follow-ups cleanly.',
    },
    primaryBenefit: {
      es: 'Centralizá cada oportunidad comercial para saber qué presupuestos están pendientes y cuándo volver a contactar.',
      en: 'Keep every sales opportunity visible so you know which quotes are pending and who needs a follow-up.',
    },
    heroTitle: {
      es: 'Centralizá tus clientes y no pierdas oportunidades de venta por falta de seguimiento.',
      en: 'Centralize your clients and stop losing sales opportunities to missed follow-ups.',
    },
    heroSubtitle: {
      es: 'Pipeline visual, historial de conversaciones, presupuestos y recordatorios adaptados a tu proceso comercial.',
      en: 'Visual deal pipeline, client history, quotes, and follow-up reminders tailored to how you sell.',
    },
    heroDescription: {
      es: 'Cuando las consultas llegan por WhatsApp, Instagram, web y correo al mismo tiempo, es fácil olvidarse de responder un presupuesto enviado hace cinco días. Diseñamos un CRM simple y directo que tu equipo realmente usa.',
      en: 'When leads arrive simultaneously via WhatsApp, Instagram, web forms, and email, forgetting to follow up on last week’s quote happens fast. We build a clear, focused CRM your team actually adopts.',
    },
    ctaPrimary: {
      es: 'Quiero ordenar mi seguimiento comercial',
      en: 'Request a custom CRM diagnosis',
    },
    ctaSecondary: {
      es: 'Ver proceso de implementación',
      en: 'See implementation steps',
    },
    problems: {
      es: [
        'Recibís consultas por distintos canales y se pierden entre chats personales o notas sueltas.',
        'Enviás presupuestos y no tenés un recordatorio claro para hacer seguimiento antes de que el cliente elija otra opción.',
        'Si un vendedor se ausenta o cambia de puesto, el historial de cada cliente queda disperso en su teléfono.',
        'Probaste CRMs masivos extranjeros que resultaron demasiado complejos, en inglés o costosos por usuario.',
      ],
      en: [
        'Incoming leads get buried across personal chats, inbox threads, and sticky notes.',
        'Quotes go out without structured reminders to follow up before prospects move on.',
        'If a sales rep is away, customer context is trapped on their personal device.',
        'Enterprise CRMs felt overly complex or too expensive per seat for your sales process.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Implementamos un CRM a medida (o una solución liviana adaptada) con fichas de contacto, embudo de etapas comerciales, registro de notas/presupuestos y agenda de próximas acciones.',
        en: 'We build a tailored CRM featuring unified contact profiles, visual pipeline stages, quote/note tracking, and upcoming follow-up tasks.',
      },
      howItWorks: {
        es: 'Cuando un cliente completa un formulario en tu web o se carga una consulta manual, aparece automáticamente en la primera columna del embudo con responsable asignado y fecha de próximo seguimiento.',
        en: 'When a prospect submits your web form or gets logged manually, they enter stage one of your pipeline with an assigned owner and next follow-up date.',
      },
      processesImproved: {
        es: 'Ordena la prospección y el cierre comercial, reduce olvidos y deja visibilidad clara de cuántas oportunidades están activas.',
        en: 'Structures outreach and deal closing, eliminates forgotten callbacks, and gives clear pipeline visibility.',
      },
      businessAdaptation: {
        es: 'Configuramos las etapas exactas de tu venta (ej. Consulta → Diagnóstico → Presupuesto enviado → Negociación → Cerrado) y campos propios de tu industria.',
        en: 'We mirror your exact selling stages (e.g., Inquiry → Discovery → Quote Sent → Negotiation → Won) plus industry-specific fields.',
      },
      clientInputs: {
        es: 'Detalle de tus canales de entrada actuales, pasos de tu venta y qué datos necesitás ver de cada cliente.',
        en: 'Overview of your lead sources, sales stages, and the customer data fields your team relies on.',
      },
      limitations: {
        es: 'Un CRM ordena y potencia la disciplina comercial, pero requiere hábito de carga del equipo. Por eso priorizamos pantallas rápidas y automatizaciones de entrada para reducir fricción.',
        en: 'A CRM multiplies sales discipline but requires consistent team use—so we prioritize fast UI and automated lead capture to minimize friction.',
      },
    },
    differentiationNote: {
      es: '¿CRM o Sistema de Gestión? Elegí CRM si tu prioridad hoy es captar leads, enviar presupuestos y cerrar más ventas con seguimiento ordenado. Si además necesitás controlar stock, compras y depósito, evaluamos un Sistema de Gestión.',
      en: 'CRM vs. Management System: pick CRM if your primary goal is managing leads, quotes, and sales follow-up; add a Management System if you also need stock, purchasing, and fulfillment.',
    },
    features: {
      core: {
        es: [
          'Tablero de oportunidades (pipeline) por etapas comerciales personalizables',
          'Ficha completa de cada cliente/empresa con historial de notas y presupuestos',
          'Recordatorios y tareas de seguimiento por vendedor o responsable',
          'Filtros por origen de consulta, estado, responsable o fecha',
          'Vista rápida de oportunidades activas, ganadas y motivos de pérdida',
        ],
        en: [
          'Customizable visual deal pipeline across your selling stages',
          'Complete client/company profile with notes, quotes, and activity log',
          'Follow-up reminders and task lists by sales owner',
          'Filters by lead source, stage, owner, or date',
          'Clear overview of active, won, and lost deals with loss reasons',
        ],
      },
      optional: {
        es: [
          'Generación de presupuestos en PDF directamente desde la oportunidad',
          'Asignación automática rotativa de leads entre vendedores',
          'Alertas por correo o WhatsApp cuando una oportunidad lleva días sin movimiento',
        ],
        en: [
          'PDF quote generation directly from deal records',
          'Round-robin lead assignment across sales reps',
          'Automated alerts when a deal sits idle for too long',
        ],
      },
      integrations: {
        es: [
          'Captura automática desde formularios web, landing pages o cotizador',
          'Conexión con correo electrónico, calendario o planillas externas',
          'Enlace directo a conversación de WhatsApp desde la ficha del cliente',
        ],
        en: [
          'Automatic lead capture from website forms, landing pages, or estimators',
          'Sync with email, calendar, or reporting spreadsheets',
          'One-click WhatsApp launch directly from each contact record',
        ],
      },
      externalRequirements: {
        es: [
          'Hosting/base de datos en la nube propia si es CRM a medida',
          'Definición de usuarios comerciales y criterios de seguimiento interno',
        ],
        en: [
          'Cloud hosting and database for custom CRM builds',
          'Defined sales user list and internal follow-up conventions',
        ],
      },
    },
    demoType: 'crm',
    demoCaption: {
      es: 'Pipeline comercial interactivo: mové oportunidades entre etapas y revisá alertas de seguimiento (datos ficticios).',
      en: 'Interactive sales pipeline: advance deals across stages and inspect follow-up reminders (fictitious data).',
    },
    useCases: [
      {
        sector: { es: 'Inmobiliarias, constructoras y empresas de reformas', en: 'Real estate agencies & remodeling contractors' },
        application: {
          es: 'Seguimiento de visitas, presupuestos de obra y preferencias de cada interesado sin mezclar chats.',
          en: 'Tracking property visits, project quotes, and buyer preferences without losing chat context.',
        },
      },
      {
        sector: { es: 'Agencias, consultoras y servicios B2B', en: 'Agencies, consultancies & B2B services' },
        application: {
          es: 'Control de reuniones de diagnóstico, propuestas enviadas y renovaciones de clientes actuales.',
          en: 'Managing discovery calls, active proposals, and client renewals.',
        },
      },
      {
        sector: { es: 'Equipos comerciales con 2 a 20 vendedores', en: 'Sales teams of 2 to 20 reps' },
        application: {
          es: 'Reparto ordenado de consultas entrantes y visibilidad para el responsable comercial.',
          en: 'Clean lead distribution and pipeline visibility for sales leadership.',
        },
      },
    ],
    benefits: {
      es: [
        'Historial comercial protegido dentro de la empresa, no disperso en teléfonos personales.',
        'Seguimiento puntual de cada presupuesto enviado sin depender de la memoria.',
        'Interfaz simple pensada para la velocidad diaria de un equipo comercial real.',
        'Posibilidad de conectarlo con tu sitio web, automatizaciones o dashboards de ventas.',
      ],
      en: [
        'Customer history stays inside the company rather than personal phones.',
        'Timely follow-up on every quote without relying on memory.',
        'Clean interface built for fast daily sales execution.',
        'Ready to connect with your website forms, automations, or sales dashboards.',
      ],
    },
    workflow: [
      {
        title: { es: 'Mapeo del embudo comercial', en: 'Sales pipeline mapping' },
        description: { es: 'Definimos etapas, canales de entrada y datos clave de cada prospecto.', en: 'We map your stages, lead channels, and key contact fields.' },
      },
      {
        title: { es: 'Diseño de vistas rápidas', en: 'Fast UI prototyping' },
        description: { es: 'Creamos un tablero limpio que permita cargar y actualizar en segundos.', en: 'We design a streamlined board built for quick updates.' },
      },
      {
        title: { es: 'Desarrollo y conexión con formularios', en: 'Build & lead-source integration' },
        description: { es: 'Implementamos el CRM y conectamos la entrada automática desde tu web.', en: 'We build the CRM and wire automatic capture from your web forms.' },
      },
      {
        title: { es: 'Puesta en marcha y adopción', en: 'Rollout & team onboarding' },
        description: { es: 'Importamos contactos actuales y acompañamos los primeros días de uso.', en: 'We import existing contacts and support initial team adoption.' },
      },
    ],
    pricingModel: 'custom-diagnosis',
    investmentNote: {
      es: 'El presupuesto depende de la cantidad de roles, automatizaciones de entrada e integraciones requeridas. Lo definimos tras conocer tu proceso comercial.',
      en: 'Pricing depends on user roles, lead automation rules, and external integrations—scoped after reviewing your sales flow.',
    },
    faq: [
      {
        question: { es: '¿Pueden migrar nuestra base actual de clientes desde Excel o Google Sheets?', en: 'Can you import our existing customer list from Excel or Sheets?' },
        answer: {
          es: 'Sí. Preparamos la limpieza y carga inicial de tus contactos para que el equipo empiece con información real desde el día uno.',
          en: 'Yes. We clean and import your existing contact lists so your team starts with real records on day one.',
        },
      },
      {
        question: { es: '¿Las consultas de mi sitio web pueden entrar solas al CRM?', en: 'Can leads from my website flow automatically into the CRM?' },
        answer: {
          es: 'Sí. Conectamos los formularios de tu web o landing pages para que cada consulta cree una oportunidad automáticamente y notifique al responsable.',
          en: 'Yes. Website and landing page forms create pipeline cards automatically and alert the assigned rep.',
        },
      },
      {
        question: { es: '¿Cuál es la ventaja frente a pagar un CRM en dólares por usuario todos los meses?', en: 'Why build a custom CRM instead of paying monthly per-seat SaaS fees?' },
        answer: {
          es: 'Evitás costos crecientes por asiento, tenés solo los campos y pantallas que realmente necesitás y podés integrar tu CRM con tu propia operación interna sin restricciones.',
          en: 'You avoid escalating per-seat costs, get only the screens your team actually needs, and can integrate freely with your internal systems.',
        },
      },
      {
        question: { es: '¿Se puede usar desde el celular cuando los vendedores están en la calle?', en: 'Can field reps use it from their smartphones?' },
        answer: {
          es: 'Sí. Diseñamos el CRM responsive para consultar fichas, registrar notas tras una visita o abrir WhatsApp directo desde el teléfono.',
          en: 'Yes. The responsive UI lets field reps review accounts, log post-visit notes, and open WhatsApp on the go.',
        },
      },
    ],
    relatedServices: ['sistemas-gestion', 'automatizacion-procesos', 'integraciones', 'dashboards'],
    finalCtaTitle: {
      es: '¿Querés tener visibilidad real sobre cada consulta y presupuesto enviado?',
      en: 'Want clear visibility over every incoming lead and open quote?',
    },
    finalCtaDescription: {
      es: 'Contanos cómo vendés hoy y diseñamos un CRM práctico que tu equipo adopte sin fricción.',
      en: 'Share how your sales process works today and we will scope a practical CRM your team will actually use.',
    },
    finalCtaButton: {
      es: 'Solicitar diagnóstico para CRM',
      en: 'Request a CRM diagnosis',
    },
    seo: {
      title: {
        es: 'Desarrollo de CRM y Gestión de Clientes a Medida | Vértice Web Studio',
        en: 'Custom CRM & Sales Pipeline Development | Vértice Web Studio',
      },
      description: {
        es: 'Creamos CRM personalizados para empresas y equipos comerciales: pipeline visual, fichas de clientes, recordatorios y captura automática de consultas.',
        en: 'Tailored CRM platforms for sales teams featuring visual pipelines, customer histories, follow-up alerts, and automated web lead capture.',
      },
    },
  },
  {
    id: 'turnos-reservas',
    number: '08',
    categoryId: 'systems',
    slug: { es: 'turnos-reservas', en: 'booking-appointments' },
    icon: 'calendar',
    name: { es: 'Sistemas de Turnos y Reservas', en: 'Booking & Appointment Systems' },
    shortName: { es: 'Turnos y Reservas', en: 'Bookings & Scheduling' },
    shortDescription: {
      es: 'Agenda online con disponibilidad real por profesional, servicio o recurso para reducir idas y vueltas por chat.',
      en: 'Online scheduling with live availability by staff, service, or resource to cut back-and-forth messaging.',
    },
    primaryBenefit: {
      es: 'Permití que tus clientes elijan día y horario disponible las 24 horas con confirmación clara y ordenada.',
      en: 'Let clients book open slots 24/7 with clear rules and zero double-booking.',
    },
    heroTitle: {
      es: 'Permití que tus clientes reserven turno online sin diez mensajes de ida y vuelta.',
      en: 'Let clients book available slots online without endless chat back-and-forth.',
    },
    heroSubtitle: {
      es: 'Agenda inteligente por profesional, sede o recurso con confirmaciones, reprogramación y control interno.',
      en: 'Smart scheduling by specialist, room, or resource with confirmations, rescheduling, and staff oversight.',
    },
    heroDescription: {
      es: 'Coordinar horarios manualmente por WhatsApp interrumpe tu trabajo durante todo el día y genera superposiciones o ausencias evitables. Desarrollamos sistemas de turnos y reservas integrados a tu web con tus reglas reales de atención.',
      en: 'Coordinating appointments manually via chat interrupts your workday and causes double-bookings or no-shows. We build custom booking systems embedded in your site around your real availability rules.',
    },
    ctaPrimary: {
      es: 'Necesito un sistema de turnos',
      en: 'Request a booking system quote',
    },
    ctaSecondary: {
      es: 'Explorar otros sistemas',
      en: 'Explore other systems',
    },
    problems: {
      es: [
        'Pasás horas respondiendo "¿qué horario tenés libre esta semana?" cuando ya podrías mostrar la disponibilidad online.',
        'Perdés reservas de personas que buscan turno a la noche o el fin de semana cuando nadie atiende el teléfono.',
        'Se superponen turnos entre distintos profesionales, consultorios, canchas o cabañas por agendas separadas.',
        'Pagás comisiones altas a plataformas externas de reservas en vez de recibir reservas directas en tu propia web.',
      ],
      en: [
        'Staff spend hours answering "what times do you have open?" over messaging.',
        'After-hours and weekend visitors leave without booking when nobody is online to reply.',
        'Double-bookings happen across multiple practitioners, rooms, courts, or rental units.',
        'Third-party booking marketplaces take recurring commissions instead of direct website reservations.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Creamos un flujo de reserva online adaptado a tu negocio (por servicio, profesional, horario o fechas) junto a un panel interno donde administrás agendas, bloqueos, feriados y asistencia.',
        en: 'We build an online booking flow tailored to your model (by service, specialist, time slot, or dates) paired with an admin panel for schedules, blocks, holidays, and attendance.',
      },
      howItWorks: {
        es: 'El cliente elige el servicio y profesional (o unidad), selecciona un horario disponible en el calendario, ingresa sus datos y recibe confirmación instantánea con el resumen de su reserva.',
        en: 'Clients select service and provider (or unit), pick an open slot from live availability, submit their details, and receive clear confirmation.',
      },
      processesImproved: {
        es: 'Libera tiempo de recepción o atención telefónica, evita solapamientos y deja historial de asistencia por cliente.',
        en: 'Frees reception time, prevents scheduling conflicts, and maintains client visit histories.',
      },
      businessAdaptation: {
        es: 'Funciona tanto para turnos por franja horaria (consultorios, estética, talleres, asesorías) como para reservas por jornada o noches (cabañas, salones, equipamiento).',
        en: 'Supports both time-slot appointments (clinics, salons, workshops, advisors) and date-range bookings (cabins, venues, rentals).',
      },
      clientInputs: {
        es: 'Lista de servicios con duración estimada, horarios laborales, reglas de anticipación/cancelación y si se requiere seña previa.',
        en: 'Service list with durations, working hours, notice/cancellation rules, and whether deposits apply.',
      },
      limitations: {
        es: 'Los recordatorios automatizados por WhatsApp oficial o cobros de seña requieren integración con proveedores externos verificados; definimos la mejor opción según tu volumen.',
        en: 'Official WhatsApp automated reminders or deposit collection rely on verified third-party APIs; we scope the best fit for your volume.',
      },
    },
    differentiationNote: {
      es: '¿Módulo simple de reservas o Sistema de Turnos a medida? Para un profesional independiente con una agenda básica puede bastar el módulo adicional del cotizador web. Si manejás varios profesionales, sedes, señas o historial por paciente/cliente, conviene un Sistema de Turnos dedicado.',
      en: 'Simple Booking Add-on vs. Dedicated Scheduling System: solo professionals may only need our web booking add-on; multi-provider clinics, venues, or deposit workflows benefit from a custom booking system.',
    },
    features: {
      core: {
        es: [
          'Calendario interactivo con cálculo automático de horarios libres según duración del servicio',
          'Gestión de múltiples profesionales, boxes, salas o unidades reservables',
          'Bloqueo manual de feriados, vacaciones o franjas no disponibles',
          'Panel diario y semanal de agenda con estado (confirmado, asistió, cancelado)',
          'Confirmación automática por correo con detalles de la cita',
        ],
        en: [
          'Interactive calendar calculating real open slots by service duration',
          'Multi-provider, multi-room, or multi-resource scheduling',
          'Holiday, vacation, and manual block-out controls',
          'Daily/weekly admin schedule tracking status (confirmed, attended, canceled)',
          'Automated confirmation summary with booking details',
        ],
      },
      optional: {
        es: [
          'Cobro de seña o reserva online para reducir ausencias',
          'Recordatorios programados antes de la cita',
          'Reprogramación o cancelación autogestionada dentro del plazo permitido',
          'Historial de turnos por cliente o paciente',
        ],
        en: [
          'Online deposit collection to reduce no-shows',
          'Scheduled pre-appointment reminders',
          'Self-service rescheduling or cancellation within policy windows',
          'Client or patient appointment history',
        ],
      },
      integrations: {
        es: [
          'Sincronización con Google Calendar para evitar superposiciones personales',
          'Pasarelas de pago para señas (Mercado Pago / Stripe)',
          'Envío de avisos por correo transaccional o CRM',
        ],
        en: [
          'Google Calendar sync to avoid personal schedule conflicts',
          'Payment gateway links for deposits (Mercado Pago / Stripe)',
          'Transactional email or CRM syncing',
        ],
      },
      externalRequirements: {
        es: [
          'Reglas claras de atención, duración por servicio y política de cancelación',
          'Cuenta de correo/API o pasarela de pago si se incluyen recordatorios o señas online',
        ],
        en: [
          'Defined operating hours, service durations, and cancellation rules',
          'Email/API or payment merchant account if using reminders or deposits',
        ],
      },
    },
    demoType: 'turnos-reservas',
    demoCaption: {
      es: 'Calendario interactivo con selección de servicio, día y horario disponible (simulación local con datos ficticios).',
      en: 'Interactive booking simulator with service, date, and open-slot selection (local fictitious demo).',
    },
    useCases: [
      {
        sector: { es: 'Consultorios médicos, odontológicos, kinesiología y estética', en: 'Medical, dental, physiotherapy & aesthetic clinics' },
        application: {
          es: 'Reserva por especialidad y profesional con duración exacta por tratamiento y aviso previo.',
          en: 'Specialty and practitioner scheduling with treatment-specific slot durations.',
        },
      },
      {
        sector: { es: 'Complejos turísticos, cabañas y espacios de alquiler', en: 'Cabins, boutique stays & venue rentals' },
        application: {
          es: 'Consulta directa de disponibilidad por fechas y reserva sin pagar comisiones de intermediarios.',
          en: 'Direct date availability check and commission-free booking on your own site.',
        },
      },
      {
        sector: { es: 'Talleres mecánicos, peluquerías, estudios y asesorías', en: 'Auto shops, studios, salons & advisory practices' },
        application: {
          es: 'Ordenamiento de ingresos diarios por franja horaria evitando cuellos de botella en recepción.',
          en: 'Balanced daily intake by time block to avoid front-desk congestion.',
        },
      },
    ],
    benefits: {
      es: [
        'Reservas activas las 24 horas incluso fuera del horario comercial.',
        'Menor carga operativa respondiendo horarios repetitivos por mensaje.',
        'Cero superposiciones gracias al control centralizado de disponibilidad.',
        'Experiencia cómoda desde el celular que refuerza la imagen ordenada de tu negocio.',
      ],
      en: [
        '24/7 booking availability even outside working hours.',
        'Less staff time spent answering repetitive availability messages.',
        'Zero double-booking through centralized availability rules.',
        'Smooth mobile booking flow reinforcing an organized brand image.',
      ],
    },
    workflow: [
      {
        title: { es: 'Relevamiento de reglas de agenda', en: 'Scheduling rules discovery' },
        description: { es: 'Definimos servicios, duraciones, profesionales, horarios y políticas.', en: 'We define services, durations, providers, hours, and policies.' },
      },
      {
        title: { es: 'Diseño del flujo de reserva', en: 'Booking UX design' },
        description: { es: 'Armamos una experiencia de pocos pasos optimizada para celular.', en: 'We design a low-friction mobile-first booking flow.' },
      },
      {
        title: { es: 'Desarrollo de calendario y panel', en: 'Calendar & admin build' },
        description: { es: 'Programamos disponibilidad, confirmaciones y vista de administración.', en: 'We engineer availability logic, confirmations, and admin views.' },
      },
      {
        title: { es: 'Pruebas y puesta en marcha', en: 'Testing & launch' },
        description: { es: 'Validamos horarios, bloqueos y avisos antes de abrir reservas.', en: 'We test slots, block-outs, and alerts before opening live bookings.' },
      },
    ],
    pricingModel: 'custom-diagnosis',
    investmentNote: {
      es: 'Para webs con un calendario sencillo existe el módulo adicional en el cotizador web. Los sistemas multi-profesional, con señas o gestión de asistencia se presupuestan según alcance.',
      en: 'Simple single-calendar websites can use the web calculator booking add-on. Multi-provider systems with deposits or attendance logs are scoped custom.',
    },
    faq: [
      {
        question: { es: '¿Se puede conectar con Google Calendar?', en: 'Can it sync with Google Calendar?' },
        answer: {
          es: 'Sí. Podemos integrar Google Calendar para reflejar turnos confirmados y bloquear automáticamente horarios ocupados.',
          en: 'Yes. We can integrate Google Calendar so confirmed bookings appear automatically and busy blocks are respected.',
        },
      },
      {
        question: { es: '¿Puedo cobrar una seña para evitar que la gente falte al turno?', en: 'Can we require a deposit to reduce no-shows?' },
        answer: {
          es: 'Sí. Es posible vincular Mercado Pago o Stripe para confirmar la reserva únicamente una vez acreditada la seña acordada.',
          en: 'Yes. We can connect Mercado Pago or Stripe so slots confirm once the agreed deposit clears.',
        },
      },
      {
        question: { es: '¿Qué pasa si un profesional se enferma o necesito cerrar un día?', en: 'What if a specialist is unavailable or we close for a day?' },
        answer: {
          es: 'Desde el panel interno podés bloquear un día, una franja o un profesional específico en segundos y ver la lista de turnos afectados.',
          en: 'From the admin panel you can block a full day, time range, or provider in seconds and see impacted appointments.',
        },
      },
      {
        question: { es: '¿Sirve si ofrezco servicios de distinta duración (por ejemplo 30 min y 90 min)?', en: 'Does it handle services with different durations (e.g., 30 min vs. 90 min)?' },
        answer: {
          es: 'Sí. El motor de disponibilidad calcula automáticamente qué bloques libres alcanzan para cada tipo de servicio seleccionado.',
          en: 'Yes. The availability engine calculates open windows dynamically based on each service’s duration.',
        },
      },
    ],
    relatedServices: ['landing-pages', 'chatbots', 'crm', 'automatizacion-procesos'],
    finalCtaTitle: {
      es: '¿Querés automatizar tus reservas y liberar horas de coordinación manual?',
      en: 'Want to streamline bookings and reclaim hours of manual coordination?',
    },
    finalCtaDescription: {
      es: 'Contanos cuántos profesionales o recursos administrás y diseñamos una agenda a la medida de tu operativa.',
      en: 'Tell us how many specialists or resources you manage and we will scope a scheduling flow that fits.',
    },
    finalCtaButton: {
      es: 'Solicitar presupuesto para sistema de turnos',
      en: 'Request a booking system quote',
    },
    seo: {
      title: {
        es: 'Desarrollo de Sistemas de Turnos y Reservas Online | Vértice Web Studio',
        en: 'Custom Online Booking & Appointment Systems | Vértice Web Studio',
      },
      description: {
        es: 'Sistemas de turnos y reservas online a medida para consultorios, clínicas, servicios y alojamientos: agenda real, panel interno y confirmaciones.',
        en: 'Custom online scheduling and reservation systems for clinics, service businesses, and stays with live availability and admin control.',
      },
    },
  },
  {
    id: 'aplicaciones-web',
    number: '09',
    categoryId: 'systems',
    slug: { es: 'aplicaciones-web', en: 'custom-web-apps' },
    icon: 'smartphone',
    name: { es: 'Aplicaciones Web Personalizadas', en: 'Custom Web Applications' },
    shortName: { es: 'Aplicaciones Web', en: 'Custom Web Apps' },
    shortDescription: {
      es: 'Aplicaciones a medida accesibles desde cualquier navegador y dispositivo para portales de clientes, herramientas o trabajo en campo.',
      en: 'Bespoke browser-based applications for client portals, interactive tools, or field teams on any device.',
    },
    primaryBenefit: {
      es: 'Una sola aplicación moderna utilizable desde escritorio, tablet y celular sin fricciones de instalación.',
      en: 'One modern application running cleanly on desktop, tablet, and smartphone without app-store friction.',
    },
    heroTitle: {
      es: 'Aplicaciones web a medida pensadas para operar desde cualquier dispositivo.',
      en: 'Custom web applications engineered to work seamlessly on any device.',
    },
    heroSubtitle: {
      es: 'Portales de clientes, calculadoras complejas, herramientas de campo y aplicaciones instalables (PWA).',
      en: 'Client portals, custom calculators, field tools, and installable Progressive Web Apps (PWAs).',
    },
    heroDescription: {
      es: 'No toda necesidad digital es un sitio informativo ni un ERP completo. Muchas empresas necesitan una aplicación específica: un portal donde sus clientes descargan documentación, una app de relevamiento en calle o una herramienta técnica interactiva.',
      en: 'Not every digital need is a brochure site or full ERP. Many businesses need a focused web app: a client portal for files and requests, a field inspection tool, or an interactive technical configurator.',
    },
    ctaPrimary: {
      es: 'Evaluar mi aplicación web',
      en: 'Scope my custom web app',
    },
    ctaSecondary: {
      es: 'Ver proceso de desarrollo',
      en: 'See our build process',
    },
    problems: {
      es: [
        'Tus clientes te escriben constantemente para pedir copias de informes, estados de trámite o documentación que podrían consultar en un portal propio.',
        'Tu equipo técnico o comercial trabaja desde la calle y necesita cargar formularios, fotos o datos desde el celular sin perder tiempo.',
        'Querés ofrecer una herramienta interactiva propia (cotizador técnico, configurador o calculadora) que diferencie tu propuesta.',
        'Desarrollar y mantener apps nativas separadas para iOS y Android resulta demasiado costoso para tu etapa actual.',
      ],
      en: [
        'Clients repeatedly email for reports, status updates, or files they could access in a self-service portal.',
        'Field teams need to submit structured data, checklists, or photos from smartphones reliably.',
        'You want a proprietary interactive tool (configurator, estimator, portal) that differentiates your company.',
        'Maintaining separate native iOS and Android apps is unnecessarily costly for your current stage.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Desarrollamos aplicaciones web modernas en React y TypeScript con arquitectura adaptable a PC, tablet y celular, autenticación de usuarios, base de datos y experiencia fluida tipo app (incluyendo capacidad PWA cuando aporta valor).',
        en: 'We engineer modern React & TypeScript web applications responsive across desktop, tablet, and mobile—with authentication, database backing, and optional PWA installability.',
      },
      howItWorks: {
        es: 'Los usuarios ingresan desde un enlace directo (o ícono instalado en su celular), operan con una interfaz rápida y los datos se sincronizan en tiempo real con tu backend o base de datos.',
        en: 'Users open a direct link (or home-screen icon), work in a crisp responsive interface, and sync data securely with your backend.',
      },
      processesImproved: {
        es: 'Digitaliza interacciones clave con clientes o personal en campo y reduce trámites manuales por correo o mensajería.',
        en: 'Digitalizes key client or field interactions and removes manual back-and-forth over email and chat.',
      },
      businessAdaptation: {
        es: 'Diseñamos cada pantalla según el contexto real de uso: botones grandes y lectura clara si se usa en obra o depósito, o vistas de alta densidad informativa para oficina.',
        en: 'We tailor ergonomics to real usage: high-contrast touch targets for field/warehouse work or rich multi-panel views for office staff.',
      },
      clientInputs: {
        es: 'Descripción clara de quién usará la aplicación, qué tareas debe completar y con qué datos o sistemas existentes debe conectarse.',
        en: 'Clear picture of user roles, core workflows to support, and any existing systems to integrate.',
      },
      limitations: {
        es: 'Si tu proyecto requiere acceso profundo a hardware nativo específico de iOS/Android (por ejemplo Bluetooth industrial propietario), te asesoramos honestamente antes de definir tecnología.',
        en: 'If your project requires deep native device hardware APIs (such as proprietary BLE hardware), we advise honestly before choosing the stack.',
      },
    },
    differentiationNote: {
      es: '¿Aplicación Web o Plataforma MVP? Elegí Aplicación Web cuando la herramienta resuelve una necesidad concreta de tu empresa, clientes o equipo existente. Elegí Plataforma MVP cuando estás creando un producto digital nuevo para salir a validar un modelo de negocio o suscripción.',
      en: 'Custom Web App vs. MVP Platform: choose Web App when building a tailored tool for your existing business, clients, or staff; choose MVP Platform when launching a new digital product or SaaS venture.',
    },
    features: {
      core: {
        es: [
          'Interfaz responsive diseñada para escritorio, tablet y teléfono móvil',
          'Autenticación segura y permisos diferenciados por tipo de usuario',
          'Base de datos estructurada y APIs propias según la lógica del negocio',
          'Experiencia fluida con validaciones en tiempo real y carga rápida',
          'Código limpio en TypeScript preparado para evolucionar',
        ],
        en: [
          'Responsive interface tailored for desktop, tablet, and smartphone',
          'Secure authentication and role-based permissions',
          'Structured database and tailored backend APIs',
          'Fast interactive UX with real-time validation',
          'Clean TypeScript codebase engineered to evolve',
        ],
      },
      optional: {
        es: [
          'Configuración PWA (instalable en la pantalla del celular)',
          'Generación de reportes o comprobantes descargables en PDF',
          'Carga de fotografías, firmas digitales o escaneo de códigos QR',
          'Notificaciones por correo o alertas dentro de la aplicación',
        ],
        en: [
          'PWA setup (installable on smartphone home screens)',
          'Downloadable PDF reports or certificates',
          'Photo uploads, digital sign-off, or QR code scanning',
          'In-app notifications or transactional emails',
        ],
      },
      integrations: {
        es: [
          'Conexión con sistemas internos, ERP, CRM o APIs de terceros',
          'Servicios de almacenamiento seguro de archivos e imágenes',
          'Pasarelas de pago si la aplicación incluye cobros',
        ],
        en: [
          'Connections to internal systems, ERP, CRM, or external APIs',
          'Cloud object storage for documents and photos',
          'Payment gateways if the app includes billing',
        ],
      },
      externalRequirements: {
        es: [
          'Servicios de hosting, base de datos y almacenamiento contratados para el proyecto',
          'Definición de casos de prueba reales junto al referente de tu empresa',
        ],
        en: [
          'Cloud hosting, database, and file storage provisioned for the app',
          'Real usage scenarios validated with your internal project lead',
        ],
      },
    },
    demoType: 'aplicaciones-web',
    demoCaption: {
      es: 'Simulador adaptable entre Escritorio, Tablet y Celular de una aplicación web operativa (datos ilustrativos).',
      en: 'Responsive Desktop, Tablet, and Mobile preview switcher of a custom operational web app (illustrative data).',
    },
    useCases: [
      {
        sector: { es: 'Estudios profesionales, aseguradoras y servicios con cartera recurrente', en: 'Advisory firms, brokers & recurring service providers' },
        application: {
          es: 'Portal privado de clientes para descargar informes, subir documentación y seguir trámites.',
          en: 'Private client portal to download reports, upload files, and check case statuses.',
        },
      },
      {
        sector: { es: 'Equipos técnicos, inspectores y relevadores en campo', en: 'Field technicians, auditors & inspectors' },
        application: {
          es: 'App web móvil para cargar relevamientos, fotos y partes de trabajo desde el lugar.',
          en: 'Mobile web app for submitting field inspections, photos, and service logs on site.',
        },
      },
      {
        sector: { es: 'Empresas industriales o comerciales con presupuestos técnicos complejos', en: 'Technical & industrial B2B suppliers' },
        application: {
          es: 'Configurador o cotizador interactivo propio que calcula especificaciones y genera un PDF.',
          en: 'Custom interactive configurator calculating specs and generating structured PDF quotes.',
        },
      },
    ],
    benefits: {
      es: [
        'Accesible desde cualquier dispositivo sin depender de aprobaciones de tiendas de apps.',
        'Actualizaciones inmediatas para todos los usuarios sin obligarlos a descargar versiones nuevas.',
        'Experiencia exactamente alineada a tu lógica de negocio, sin limitaciones de software genérico.',
        'Base técnica sólida que puede escalar hacia nuevas funciones o usuarios.',
      ],
      en: [
        'Instant access on any device without app-store approval bottlenecks.',
        'Immediate rollouts for every user without manual app updates.',
        'UX tailored precisely to your business rules rather than generic templates.',
        'Solid technical foundation ready to expand with new features.',
      ],
    },
    workflow: [
      {
        title: { es: 'Definición funcional y usuarios', en: 'Functional & user scoping' },
        description: { es: 'Aterrizamos roles, pantallas clave, flujos y arquitectura de datos.', en: 'We define roles, key screens, flows, and data structure.' },
      },
      {
        title: { es: 'Prototipo interactivo de UX', en: 'Interactive UX prototype' },
        description: { es: 'Validamos la experiencia antes de escribir la lógica completa.', en: 'We validate screen flows before full implementation.' },
      },
      {
        title: { es: 'Desarrollo frontend, backend y datos', en: 'Full-stack build' },
        description: { es: 'Construimos la aplicación por entregas verificables.', en: 'We deliver functional increments with regular reviews.' },
      },
      {
        title: { es: 'Pruebas multidispositivo y despliegue', en: 'Cross-device QA & launch' },
        description: { es: 'Probamos escritorio, tablets y celulares antes de liberar a usuarios.', en: 'We verify desktop, tablet, and mobile flows before rollout.' },
      },
    ],
    pricingModel: 'custom-diagnosis',
    investmentNote: {
      es: 'Cada aplicación web tiene una complejidad distinta según lógica de negocio, roles e integraciones. Cotizamos a medida tras una sesión de relevamiento técnico.',
      en: 'Every web application differs in business logic, user roles, and integrations. Quoted custom after technical discovery.',
    },
    faq: [
      {
        question: { es: '¿Una aplicación web puede instalarse como ícono en el celular?', en: 'Can a web app be installed as an icon on smartphones?' },
        answer: {
          es: 'Sí. Configurándola como PWA (Progressive Web App), los usuarios pueden agregarla a la pantalla de inicio de Android o iOS y abrirla a pantalla completa.',
          en: 'Yes. Configured as a Progressive Web App (PWA), users can add it to their Android or iOS home screen and run it full-screen.',
        },
      },
      {
        question: { es: '¿Cómo protegen la información privada de mis usuarios o clientes?', en: 'How do you secure private user and business data?' },
        answer: {
          es: 'Implementamos conexión cifrada HTTPS, autenticación robusta, reglas estrictas de acceso por rol y validación en servidor para que cada usuario vea solo lo autorizado.',
          en: 'We use HTTPS encryption, secure authentication, role-based access rules, and server-side validation so users only access authorized records.',
        },
      },
      {
        question: { es: '¿El código fuente y la base de datos quedan a mi nombre?', en: 'Do I own the source code and database?' },
        answer: {
          es: 'Sí. Una vez entregada y cancelada la etapa acordada, el código y las cuentas de infraestructura pertenecen a tu empresa.',
          en: 'Yes. Upon delivery and completion of agreed milestones, the codebase and infrastructure accounts belong to your business.',
        },
      },
      {
        question: { es: '¿Pueden conectarla con herramientas que ya usamos hoy?', en: 'Can it connect with software we already use?' },
        answer: {
          es: 'Sí, siempre que las herramientas actuales expongan APIs, webhooks o mecanismos estándar de intercambio de datos.',
          en: 'Yes, whenever existing tools provide APIs, webhooks, or standard data exchange interfaces.',
        },
      },
    ],
    relatedServices: ['plataformas-mvp', 'sistemas-gestion', 'integraciones', 'procesos-operativos'],
    finalCtaTitle: {
      es: '¿Tenés una necesidad específica que ninguna herramienta estándar resuelve bien?',
      en: 'Have a specific workflow that off-the-shelf tools fail to solve cleanly?',
    },
    finalCtaDescription: {
      es: 'Contanos qué hace tu aplicación ideal y evaluamos la arquitectura más eficiente para construirla.',
      en: 'Tell us what your application needs to do and we will map the cleanest architecture to build it.',
    },
    finalCtaButton: {
      es: 'Evaluar mi aplicación web',
      en: 'Scope my custom web app',
    },
    seo: {
      title: {
        es: 'Desarrollo de Aplicaciones Web Personalizadas | Vértice Web Studio',
        en: 'Custom Web Application Development | Vértice Web Studio',
      },
      description: {
        es: 'Desarrollamos aplicaciones web a medida en React y TypeScript: portales de clientes, herramientas de campo, configuradores y apps responsive.',
        en: 'Custom React and TypeScript web applications including client portals, field tools, interactive configurators, and responsive PWAs.',
      },
    },
  },
  {
    id: 'plataformas-mvp',
    number: '10',
    categoryId: 'systems',
    slug: { es: 'plataformas-mvp', en: 'digital-platforms-mvp' },
    icon: 'rocket',
    name: { es: 'Plataformas Digitales y MVP', en: 'Digital Platforms & MVPs' },
    shortName: { es: 'Plataformas y MVP', en: 'Platforms & MVP' },
    shortDescription: {
      es: 'Construcción ágil de la primera versión funcional de un producto digital o SaaS para validar con usuarios reales.',
      en: 'Focused engineering of your digital product’s first working version to validate with real users.',
    },
    primaryBenefit: {
      es: 'Salí al mercado con una versión sólida y enfocada sin invertir meses en funciones que todavía nadie validó.',
      en: 'Launch a focused, working first version without spending months building unvalidated features.',
    },
    heroTitle: {
      es: 'Llevá tu idea de producto digital a una primera versión real lista para validar.',
      en: 'Turn your digital product concept into a working first release ready to validate.',
    },
    heroSubtitle: {
      es: 'Definición de alcance mínimo viable, arquitectura escalable por módulos y hoja de ruta realista.',
      en: 'Disciplined MVP scoping, modular architecture, and a realistic post-launch roadmap.',
    },
    heroDescription: {
      es: 'Muchos proyectos digitales se estancan intentando construir una plataforma gigante desde el primer día. Te ayudamos a recortar lo superfluo, construir el núcleo funcional real y dejar una base técnica lista para iterar con feedback del mercado.',
      en: 'Many digital ventures stall trying to build every feature on day one. We help trim scope to the essential working core, launch cleanly, and keep the codebase structured to iterate on real user feedback.',
    },
    ctaPrimary: {
      es: 'Evaluar alcance de mi MVP',
      en: 'Scope my MVP platform',
    },
    ctaSecondary: {
      es: 'Ver metodología de trabajo',
      en: 'Review our workflow',
    },
    problems: {
      es: [
        'Tenés una idea clara de plataforma, marketplace o SaaS pero no sabés por qué módulo empezar ni cómo presupuestar por etapas.',
        'Recibiste cotizaciones infladas por sistemas sobredimensionados antes siquiera de probar demanda real.',
        'Intentaste resolverlo con herramientas no-code que chocaron contra límites cuando necesitaste lógica propia.',
        'Necesitás un producto funcional presentable para mostrar a primeros clientes, socios o inversores.',
      ],
      en: [
        'You have a clear SaaS, marketplace, or platform concept but need help prioritizing phase one.',
        'Early quotes were oversized for a product that has not yet validated real market demand.',
        'No-code prototypes hit hard walls as soon as custom permissions or workflows were needed.',
        'You need a real, usable product to onboard early adopters, partners, or stakeholders.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Definimos junto a vos el Producto Mínimo Viable (MVP): el conjunto exacto de funcionalidades que resuelven el problema central del usuario, construido con código real, base de datos y arquitectura modular.',
        en: 'Together we define the Minimum Viable Product (MVP)—the exact core feature set solving the user’s primary problem, engineered with real code and modular foundations.',
      },
      howItWorks: {
        es: 'Dividimos el proyecto en Fase 1 (núcleo lanzable) y fases posteriores priorizadas según el comportamiento real de los primeros usuarios.',
        en: 'We split execution into Phase 1 (launchable core) and subsequent milestones informed by real early-user behavior.',
      },
      processesImproved: {
        es: 'Reduce el riesgo financiero y técnico, acorta el tiempo hasta el primer feedback real y evita rehacer la plataforma cuando llegan los primeros clientes.',
        en: 'Reduces financial and technical risk, shortens time to real user validation, and avoids throwing away prototype code.',
      },
      businessAdaptation: {
        es: 'Acompañamos tanto a emprendedores tecnológicos como a empresas tradicionales que quieren convertir su conocimiento interno en una plataforma digital comercializable.',
        en: 'Built for founders as well as established companies turning internal domain expertise into a commercial digital platform.',
      },
      clientInputs: {
        es: 'Visión del problema a resolver, perfil del usuario objetivo, reglas de negocio y disponibilidad para tomar decisiones rápidas de priorización.',
        en: 'Clear problem statement, target user profile, business rules, and timely prioritization decisions.',
      },
      limitations: {
        es: 'Un MVP prioriza validar valor real antes que incluir todas las funcionalidades imaginables. Ayudamos a decir "todavía no" a lo accesorio para llegar a producción en tiempo y forma.',
        en: 'An MVP intentionally prioritizes core validation over every conceivable feature—disciplined scoping is what gets it live on time.',
      },
    },
    differentiationNote: {
      es: '¿Plataforma MVP o Aplicación Web Interna? La Plataforma MVP está orientada a crear un producto digital nuevo con cuentas de usuarios externos, planes o evolución por versiones. La Aplicación Web Interna apunta a digitalizar una operación que tu empresa ya ejecuta hoy.',
      en: 'MVP Platform vs. Internal Web App: an MVP Platform launches a new external-facing digital product or SaaS with phased releases; an Internal Web App optimizes an existing business workflow.',
    },
    features: {
      core: {
        es: [
          'Taller de recorte y priorización de alcance (Qué entra en V1 y qué pasa a V2)',
          'Arquitectura modular frontend + backend + base de datos preparada para crecer',
          'Registro, inicio de sesión, roles y flujo principal completo del producto',
          'Panel administrativo básico para gestionar usuarios y operación inicial',
          'Despliegue en entorno productivo seguro con repositorio documentado',
        ],
        en: [
          'Scope prioritization workshop (what ships in V1 vs. V2 roadmap)',
          'Modular frontend + backend + database architecture ready to scale',
          'User onboarding, authentication, roles, and complete core product flow',
          'Essential admin console to manage early users and records',
          'Production cloud deployment with clean, documented repository',
        ],
      },
      optional: {
        es: [
          'Integración de suscripciones o pagos recurrentes (Stripe / Mercado Pago)',
          'Landing page comercial separada para captar lista de espera o primeros registros',
          'Métricas básicas de uso y eventos clave de activación',
          'Arquitectura multi-empresa (multi-tenant) para modelos B2B SaaS',
        ],
        en: [
          'Recurring billing or subscription checkout (Stripe / Mercado Pago)',
          'Dedicated marketing landing page for waitlist or self-serve signup',
          'Core product activation and usage event tracking',
          'Multi-tenant architecture for B2B SaaS products',
        ],
      },
      integrations: {
        es: [
          'Correo transaccional (bienvenida, recuperación de contraseña, alertas)',
          'Pasarelas de cobro o APIs externas necesarias para la propuesta de valor',
          'Servicios de almacenamiento de archivos o procesamiento con IA',
        ],
        en: [
          'Transactional email (onboarding, password resets, notifications)',
          'Payment gateways or third-party APIs essential to the offer',
          'Cloud file storage or applied AI endpoints',
        ],
      },
      externalRequirements: {
        es: [
          'Cuentas cloud a nombre del proyecto/fundador para total independencia',
          'Validación legal de términos de uso y privacidad según tu modelo de negocio',
        ],
        en: [
          'Cloud accounts registered to the founder/company for full independence',
          'Legal terms and privacy review aligned with your business model',
        ],
      },
    },
    demoType: 'plataformas-mvp',
    demoCaption: {
      es: 'Simulador interactivo de hoja de ruta por fases (V1 MVP → V2 Crecimiento → V3 Escala) y módulos de producto.',
      en: 'Interactive phased product roadmap explorer (V1 MVP → V2 Growth → V3 Scale) and module breakdown.',
    },
    useCases: [
      {
        sector: { es: 'Emprendedores y startups en etapa temprana', en: 'Early-stage founders & digital ventures' },
        application: {
          es: 'Lanzamiento de la primera versión funcional de un SaaS vertical, directorio o plataforma de servicios.',
          en: 'Launching V1 of a vertical SaaS, curated marketplace, or service platform.',
        },
      },
      {
        sector: { es: 'Empresas que productizan su know-how sectorial', en: 'Domain experts productizing internal know-how' },
        application: {
          es: 'Transformar una metodología o planilla de alto valor en una plataforma digital para clientes del rubro.',
          en: 'Turning a high-value methodology or workflow into a subscription platform for industry peers.',
        },
      },
      {
        sector: { es: 'Consultoras, academias y comunidades especializadas', en: 'Training hubs, consultancies & niche communities' },
        application: {
          es: 'Plataforma propia con accesos por membresía, contenidos, seguimiento y herramientas interactivas.',
          en: 'Branded member platform with gated access, resources, progress tracking, and interactive tools.',
        },
      },
    ],
    benefits: {
      es: [
        'Inversión enfocada en probar lo esencial antes de comprometer presupuesto en funciones secundarias.',
        'Base técnica real y mantenible que no exige tirar todo a la basura al conseguir los primeros clientes.',
        'Claridad total de etapas, entregables y prioridades desde la semana uno.',
        'Propiedad completa del código y de los datos de tu producto digital.',
      ],
      en: [
        'Focused investment validating core demand before funding secondary features.',
        'Maintainable production architecture that evolves rather than needing a rewrite after traction.',
        'Clear milestones, deliverables, and tradeoffs from week one.',
        'Full ownership of product code and customer data.',
      ],
    },
    workflow: [
      {
        title: { es: 'Discovery y recorte de MVP', en: 'Discovery & MVP scoping' },
        description: { es: 'Separamos lo imprescindible para V1 de lo que corresponde a versiones futuras.', en: 'We separate V1 essentials from future backlog items.' },
      },
      {
        title: { es: 'Arquitectura y diseño de producto', en: 'Architecture & product UX' },
        description: { es: 'Definimos modelo de datos, flujos de usuario y diseño visual limpio.', en: 'We design data models, core flows, and clean UI.' },
      },
      {
        title: { es: 'Construcción iterativa de V1', en: 'Iterative V1 engineering' },
        description: { es: 'Desarrollamos en sprints cortos con acceso a entorno de pruebas real.', en: 'We ship in short milestones with live staging previews.' },
      },
      {
        title: { es: 'Lanzamiento y plan de evolución', en: 'Launch & iteration roadmap' },
        description: { es: 'Publicamos V1, corregimos fricciones iniciales y dejamos lista la hoja de ruta V2.', en: 'We launch V1, resolve early friction, and prepare the V2 backlog.' },
      },
    ],
    pricingModel: 'custom-diagnosis',
    investmentNote: {
      es: 'Presupuestamos el MVP por etapas claras tras una sesión de alcance. Nunca inflamos la primera fase con funciones innecesarias.',
      en: 'Scoped in transparent phases after a discovery call—never padded with unnecessary V1 complexity.',
    },
    faq: [
      {
        question: { es: '¿Necesito llegar con especificaciones técnicas escritas?', en: 'Do I need written technical specifications before reaching out?' },
        answer: {
          es: 'No. Alcanza con tener claro el problema que querés resolver y a quién está dirigido; te ayudamos a traducir la idea a un alcance funcional y técnico concreto.',
          en: 'No. Clarity on the problem and target users is enough—we help translate your vision into concrete functional and technical specs.',
        },
      },
      {
        question: { es: '¿Puedo empezar con un MVP pequeño y evolucionar hacia un SaaS con suscripciones?', en: 'Can we start with a lean MVP and grow into a subscription SaaS?' },
        answer: {
          es: 'Sí. Diseñamos el modelo de datos y la autenticación pensando desde el inicio en esa evolución, sin sobredimensionar los costos de V1.',
          en: 'Yes. We structure authentication and data models cleanly for future subscription growth without inflating V1 costs.',
        },
      },
      {
        question: { es: '¿Qué pasa después de lanzar el MVP si necesito sumar mejoras?', en: 'How do updates work after launching the MVP?' },
        answer: {
          es: 'Podés continuar por etapas nuevas con Vértice Web Studio o sumar desarrolladores propios sobre el repositorio limpio que entregamos.',
          en: 'You can continue in new phases with Vértice Web Studio or onboard your own engineers onto the clean repository we deliver.',
        },
      },
      {
        question: { es: '¿Firman confidencialidad antes de revisar la idea del producto?', en: 'Can we sign an NDA before sharing product details?' },
        answer: {
          es: 'Sí, sin inconvenientes. Podemos trabajar bajo acuerdo de confidencialidad cuando el proyecto lo requiera.',
          en: 'Yes—we are happy to work under an NDA whenever your venture requires it.',
        },
      },
    ],
    relatedServices: ['aplicaciones-web', 'landing-pages', 'integraciones', 'dashboards'],
    finalCtaTitle: {
      es: '¿Querés bajar a tierra tu proyecto digital y definir una V1 realista?',
      en: 'Ready to turn your product idea into a realistic, launchable V1?',
    },
    finalCtaDescription: {
      es: 'Contanos la idea central y armamos una sesión de encuadre para definir módulos, prioridades y arquitectura.',
      en: 'Share your core concept and we will map modules, priorities, and practical architecture.',
    },
    finalCtaButton: {
      es: 'Evaluar alcance de mi MVP',
      en: 'Scope my MVP platform',
    },
    seo: {
      title: {
        es: 'Desarrollo de Plataformas Digitales y MVP | Vértice Web Studio',
        en: 'Digital Platform & MVP Development | Vértice Web Studio',
      },
      description: {
        es: 'Diseñamos y desarrollamos plataformas digitales y productos mínimos viables (MVP) modulares para emprendedores y empresas que buscan validar y escalar.',
        en: 'Modular digital platform and MVP engineering for founders and companies validating and scaling new software products.',
      },
    },
  },
];
