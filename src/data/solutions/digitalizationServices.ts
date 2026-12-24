import { SolutionServiceDefinition } from '../../types';

export const DIGITALIZATION_SERVICES: SolutionServiceDefinition[] = [
  {
    id: 'gestion-documental',
    number: '16',
    categoryId: 'digitalization',
    slug: { es: 'gestion-documental', en: 'document-management' },
    icon: 'folder-kanban',
    name: { es: 'Gestión Documental Digital', en: 'Digital Document Management' },
    shortName: { es: 'Gestión Documental', en: 'Document Management' },
    shortDescription: {
      es: 'Repositorio ordenado con categorías, estados, permisos y búsqueda rápida para legajos, contratos, planos y habilitaciones.',
      en: 'Structured repository with categories, statuses, permissions, and fast search for files, contracts, and permits.',
    },
    primaryBenefit: {
      es: 'Encontrá cualquier contrato, legajo o ficha técnica en segundos con control de versiones y accesos claros.',
      en: 'Locate any contract, employee file, or technical spec in seconds with clear version and access control.',
    },
    heroTitle: {
      es: 'Centralizá los documentos clave de tu empresa y encontralos en segundos.',
      en: 'Centralize critical company documents and retrieve them in seconds.',
    },
    heroSubtitle: {
      es: 'Legajos de personal, proveedores, habilitaciones, planos, contratos y certificados bajo una sola estructura.',
      en: 'Employee records, vendor files, permits, drawings, contracts, and certificates in one structured hub.',
    },
    heroDescription: {
      es: 'Cuando los documentos están repartidos entre carpetas de distintas computadoras, correos viejos, biblioratos y chats de WhatsApp, cada auditoría o consulta urgente se vuelve un dolor de cabeza. Diseñamos gestores documentales simples, seguros y fáciles de buscar.',
      en: 'When files live scattered across local PCs, old emails, paper binders, and WhatsApp chats, every audit or urgent check becomes stressful. We build clean, searchable digital document hubs.',
    },
    ctaPrimary: {
      es: 'Necesito organizar mis documentos',
      en: 'Organize my company documents',
    },
    ctaSecondary: {
      es: 'Ver control de vencimientos',
      en: 'See expiration control',
    },
    problems: {
      es: [
        'Nadie sabe cuál es la versión vigente de un contrato, procedimiento, plano o habilitación.',
        'Ante una inspección, auditoría o pedido de un cliente corporativo, se pierden horas buscando certificados en carpetas sueltas.',
        'Los legajos de contratistas, vehículos o empleados están incompletos y recién se nota cuando surge un problema.',
        'Archivos sensibles circulan sin control de permisos por grupos informales o discos compartidos desordenados.',
      ],
      en: [
        'Nobody is sure which version of a contract, SOP, drawing, or permit is current.',
        'Inspections or enterprise client requests trigger hours of hunting through messy folders.',
        'Contractor, fleet, or employee files miss required documents until an issue arises.',
        'Sensitive documents circulate informally without clear role-based permissions.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Desarrollamos un sistema web de gestión documental adaptado a las entidades reales de tu empresa (empleados, clientes, proveedores, equipos, obras o vehículos) con clasificación, metadatos y estados.',
        en: 'We build a custom web document management system organized around your real entities (staff, clients, vendors, equipment, sites, or fleet) with tags, metadata, and status tracking.',
      },
      howItWorks: {
        es: 'Cada archivo se carga asociado a una ficha y categoría con estado (Vigente, Pendiente, Observado o Vencido), historial de versiones y permisos por rol para ver, subir o aprobar.',
        en: 'Each document attaches to an entity and category with live status (Valid, Pending, Flagged, Expired), version history, and role-based permissions.',
      },
      processesImproved: {
        es: 'Acelera auditorías, estandariza legajos obligatorios y evita trabajar sobre versiones desactualizadas.',
        en: 'Speeds up audits, standardizes required files, and stops teams from using outdated versions.',
      },
      businessAdaptation: {
        es: 'Se adapta a administración general, recursos humanos, obras/contratistas, documentación técnica de planta o legajos de flota.',
        en: 'Adapts cleanly to general admin, HR, contractor compliance, plant technical libraries, or fleet paperwork.',
      },
      clientInputs: {
        es: 'Listado de tipos de documentos que manejás, quién los carga, quién los consulta y qué criterios de búsqueda son más frecuentes.',
        en: 'Inventory of your document types, uploader/viewer roles, and primary search criteria.',
      },
      limitations: {
        es: 'El orden inicial requiere definir criterios claros de carga con el equipo; si además necesitás leer automáticamente datos desde adentro de los PDFs, se complementa con Procesamiento Documental.',
        en: 'Long-term order depends on clear naming and upload habits; extracting fields automatically from inside PDFs pairs with Intelligent Document Processing.',
      },
    },
    differentiationNote: {
      es: '¿Gestión Documental o Control de Vencimientos? La Gestión Documental organiza todo el archivo, versiones, permisos y búsqueda de legajos completos. El Control de Vencimientos se enfoca en monitorear fechas límite y disparar alertas preventivas antes de que algo caduque. Ambos módulos se complementan de forma natural.',
      en: 'Document Management vs. Expiration Control: Document Management governs your full file archive, versions, and access; Expiration Control tracks due dates and fires proactive alerts. Both combine seamlessly.',
    },
    features: {
      core: {
        es: [
          'Estructura por legajos (personal, clientes, proveedores, equipos o sucursales)',
          'Buscador rápido por nombre, código, categoría, estado o etiquetas',
          'Control de versiones manteniendo historial de reemplazos con fecha y usuario',
          'Permisos diferenciados (lectura, carga, aprobación y administración)',
          'Vista previa directa de PDFs e imágenes sin descargas innecesarias',
        ],
        en: [
          'Entity-based folders (employees, clients, suppliers, machinery, or branches)',
          'Instant search by name, code, category, status, or tags',
          'Version control preserving replacement timestamps and user trails',
          'Granular role permissions (view, upload, approve, admin)',
          'In-browser PDF and image preview without unnecessary downloads',
        ],
      },
      optional: {
        es: [
          'Alertas automáticas vinculadas a fechas de vencimiento de cada documento',
          'Portal de carga externa para que proveedores o contratistas suban su documentación',
          'Etiquetas QR para abrir la documentación técnica de un equipo o sala desde el celular',
        ],
        en: [
          'Automated alerts linked to document expiration dates',
          'External upload portal for vendors or contractors to submit paperwork',
          'QR labels opening equipment or room technical docs directly on mobile',
        ],
      },
      integrations: {
        es: [
          'Almacenamiento seguro en la nube con respaldos periódicos',
          'Conexión con Control de Vencimientos, Mantenimiento Industrial o Asistente de IA interno',
        ],
        en: [
          'Encrypted cloud object storage with scheduled backups',
          'Integration with Expiration Control, Industrial Maintenance, or internal AI Assistants',
        ],
      },
      externalRequirements: {
        es: [
          'Almacenamiento cloud contratado a nombre de tu empresa según volumen de archivos',
          'Definición de estructura de categorías inicial junto al equipo administrativo',
        ],
        en: [
          'Cloud storage bucket under your company account sized to file volume',
          'Agreed initial category taxonomy with your admin lead',
        ],
      },
    },
    demoType: 'gestion-documental',
    demoCaption: {
      es: 'Explorador interactivo de legajos y documentos con filtros por categoría y estado (datos ficticios).',
      en: 'Interactive document repository explorer with category and status filters (fictitious data).',
    },
    useCases: [
      {
        sector: { es: 'Empresas de servicios industriales, constructoras y contratistas', en: 'Industrial contractors & construction firms' },
        application: {
          es: 'Legajos de ingreso a planta (ART, seguros, capacitaciones, VTV de vehículos) siempre verificables.',
          en: 'Site-entry compliance files (insurance, safety training, vehicle inspections) always verifiable.',
        },
      },
      {
        sector: { es: 'Pymes con gestión de calidad, habilitaciones o múltiples sucursales', en: 'Multi-branch SMEs & quality-focused operations' },
        application: {
          es: 'Control de procedimientos vigentes, habilitaciones municipales y documentación de proveedores.',
          en: 'Centralized active SOPs, local permits, and supplier compliance records.',
        },
      },
      {
        sector: { es: 'Estudios técnicos, inmobiliarias y administración de consorcios', en: 'Technical practices, real estate & property managers' },
        application: {
          es: 'Carpetas ordenadas por contrato, propiedad o cliente con acceso inmediato desde oficina o calle.',
          en: 'Structured files by contract, property, or client accessible from office or field.',
        },
      },
    ],
    benefits: {
      es: [
        'Búsqueda inmediata de cualquier archivo clave sin depender de una sola computadora o empleado.',
        'Claridad total sobre qué legajos están completos y cuáles tienen faltantes.',
        'Resguardo ordenado con trazabilidad de quién subió o actualizó cada versión.',
        'Base ideal para sumar alertas de vencimientos o búsqueda con IA más adelante.',
      ],
      en: [
        'Immediate retrieval of critical files independent of any single PC or person.',
        'Clear visibility into complete vs. incomplete compliance folders.',
        'Structured archiving with upload and version audit trails.',
        'Clean foundation to layer expiration alerts or internal AI search later.',
      ],
    },
    workflow: [
      {
        title: { es: 'Relevamiento documental', en: 'Document taxonomy audit' },
        description: { es: 'Ordenamos tipos de documentos, legajos, estados y roles de acceso.', en: 'We structure document categories, entity types, statuses, and roles.' },
      },
      {
        title: { es: 'Diseño del explorador y permisos', en: 'Explorer UX & access design' },
        description: { es: 'Creamos una interfaz limpia y rápida pensada para uso diario real.', en: 'We design a clean, fast search and upload interface.' },
      },
      {
        title: { es: 'Desarrollo y almacenamiento seguro', en: 'Build & cloud storage setup' },
        description: { es: 'Implementamos carga, versiones, vista previa y seguridad.', en: 'We engineer uploads, versioning, previews, and access controls.' },
      },
      {
        title: { es: 'Carga inicial y capacitación', en: 'Initial migration & onboarding' },
        description: { es: 'Organizamos los primeros legajos junto al equipo para asegurar adopción.', en: 'We onboard the team with real initial folders for smooth adoption.' },
      },
    ],
    pricingModel: 'custom-diagnosis',
    investmentNote: {
      es: 'El presupuesto depende de la cantidad de tipos de legajos, niveles de aprobación y si incluye portal externo de carga o alertas de vencimiento.',
      en: 'Budget depends on entity types, approval workflows, and whether an external vendor upload portal or expiration alerts are included.',
    },
    faq: [
      {
        question: { es: '¿Qué diferencia tiene esto frente a usar Google Drive o carpetas compartidas?', en: 'How is this different from plain Google Drive or shared folders?' },
        answer: {
          es: 'En Drive solo ves carpetas sueltas; un gestor documental te muestra de un vistazo qué documentos faltan en cada legajo, cuáles están vencidos, quién aprobó la última versión y evita que se borren o dupliquen archivos por error.',
          en: 'Shared drives only show passive folders; a document management system highlights missing files per record, tracks statuses and versions, and prevents accidental duplication or deletion.',
        },
      },
      {
        question: { es: '¿Puedo controlar qué áreas ven cada tipo de documento?', en: 'Can we restrict which departments see sensitive documents?' },
        answer: {
          es: 'Sí. Configuramos roles y permisos granulares para que cada usuario acceda solo a las categorías o legajos que le corresponden.',
          en: 'Yes. Role-based permissions ensure each user only accesses authorized categories and files.',
        },
      },
      {
        question: { es: '¿Se pueden consultar archivos desde el celular en obra o planta?', en: 'Can staff view documents from smartphones on site?' },
        answer: {
          es: 'Sí. La interfaz responsive permite buscar y previsualizar PDFs, fichas técnicas o habilitaciones desde cualquier teléfono con acceso autorizado.',
          en: 'Yes. The mobile-friendly interface lets authorized staff search and preview PDFs, specs, or permits on site.',
        },
      },
      {
        question: { es: '¿Los archivos quedan respaldados y son de nuestra propiedad?', en: 'Are files backed up and fully owned by our company?' },
        answer: {
          es: 'Sí. El almacenamiento en la nube queda a nombre de tu empresa con posibilidad de descarga masiva en cualquier momento.',
          en: 'Yes. Cloud storage is provisioned under your business account with full export access anytime.',
        },
      },
    ],
    relatedServices: ['control-vencimientos', 'procesamiento-documental', 'mantenimiento-industrial', 'procesos-operativos'],
    finalCtaTitle: {
      es: '¿Querés poner orden definitivo a los legajos y archivos de tu empresa?',
      en: 'Ready to bring lasting order to your company’s files and compliance records?',
    },
    finalCtaDescription: {
      es: 'Contanos qué tipos de documentos administrás hoy y diseñamos un repositorio simple que tu equipo use todos los días.',
      en: 'Tell us what files you manage today and we will scope a clean hub your team adopts effortlessly.',
    },
    finalCtaButton: {
      es: 'Solicitar diagnóstico documental',
      en: 'Request document management diagnosis',
    },
    seo: {
      title: {
        es: 'Sistema de Gestión Documental Digital para Empresas | Vértice Web Studio',
        en: 'Digital Document Management Systems for Businesses | Vértice Web Studio',
      },
      description: {
        es: 'Centralizá legajos, contratos, habilitaciones y fichas técnicas con búsqueda rápida, control de versiones y permisos por rol.',
        en: 'Centralize employee records, contracts, permits, and technical docs with instant search, version control, and role permissions.',
      },
    },
  },
  {
    id: 'control-vencimientos',
    number: '17',
    categoryId: 'digitalization',
    slug: { es: 'control-vencimientos', en: 'expiration-control' },
    icon: 'bell-ring',
    name: { es: 'Control de Vencimientos y Alertas', en: 'Expiration Control & Alerts' },
    shortName: { es: 'Control de Vencimientos', en: 'Expiration Alerts' },
    shortDescription: {
      es: 'Panel centralizado con semáforo de vigencia y alertas anticipadas para seguros, contratos, habilitaciones, VTV y calibraciones.',
      en: 'Centralized validity tracker with proactive renewal alerts for insurance, contracts, permits, inspections, and calibrations.',
    },
    primaryBenefit: {
      es: 'Anticipate con tiempo real a cada renovación crítica y evitá multas, rechazos de ingreso o frenos operativos.',
      en: 'Stay ahead of every critical renewal and prevent fines, denied site access, or operational pauses.',
    },
    heroTitle: {
      es: 'Anticipate a cada vencimiento crítico antes de que frene tu operación.',
      en: 'Stay ahead of every critical expiration before it disrupts operations.',
    },
    heroSubtitle: {
      es: 'Semáforo visual de estados, alertas a 30/15/7 días y seguimiento de renovaciones en curso.',
      en: 'Visual traffic-light tracking, 30/15/7-day alerts, and renewal follow-up.',
    },
    heroDescription: {
      es: 'Un seguro vencido, una habilitación sin renovar, una VTV fuera de fecha o un matafuegos vencido pueden frenar un camión, impedir el ingreso de una cuadrilla a planta o generar costos evitables. Construimos un panel dedicado que avisa con anticipación y exige confirmar la renovación.',
      en: 'An expired policy, missed permit renewal, overdue vehicle inspection, or uncalibrated tool can stop a truck, block site access, or trigger avoidable penalties. We build dedicated trackers that alert early and verify renewals.',
    },
    ctaPrimary: {
      es: 'Quiero controlar mis vencimientos',
      en: 'Set up expiration tracking',
    },
    ctaSecondary: {
      es: 'Ver gestión documental',
      en: 'See document management',
    },
    problems: {
      es: [
        'Controlás fechas límite en un Excel pintado con colores que nadie abre hasta que algo ya venció.',
        'Un vehículo, operario o contratista queda bloqueado en portería por un certificado vencido ayer.',
        'Contratos con proveedores, licencias de software o alquileres se renuevan automáticamente por no revisar la fecha a tiempo.',
        'No queda claro quién es el responsable interno de gestionar cada renovación ni si el trámite ya está en curso.',
      ],
      en: [
        'Critical due dates sit in a color-coded spreadsheet nobody checks until something has already expired.',
        'A vehicle, technician, or contractor gets turned away at a client gate over an expired certificate.',
        'Vendor contracts, licenses, or leases auto-renew before anyone reviews terms.',
        'It is unclear who owns each renewal or whether paperwork is already underway.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Desarrollamos un sistema web de control de vencimientos con tablero por urgencia (Vencido, Crítico, Próximo a vencer, Vigente), responsables asignados, adjunto del comprobante y alertas programables.',
        en: 'We build a web expiration control platform with urgency views (Overdue, Critical, Due Soon, Valid), assigned owners, attached proof files, and configurable reminders.',
      },
      howItWorks: {
        es: 'Cargás cada ítem con su fecha límite, responsable y anticipación de aviso (por ejemplo 60, 30 y 7 días antes). El sistema avisa por correo o panel y mantiene el seguimiento hasta subir la nueva vigencia.',
        en: 'Log each item with due date, owner, and reminder lead times (e.g., 60, 30, and 7 days prior). The system sends alerts and keeps tracking until the renewed proof is uploaded.',
      },
      processesImproved: {
        es: 'Elimina sorpresas de último momento, asigna responsabilidad clara por renovación y conserva historial de vigencias pasadas.',
        en: 'Removes last-minute surprises, assigns clear renewal ownership, and keeps historical proof.',
      },
      businessAdaptation: {
        es: 'Aplica a habilitaciones, pólizas de seguro, ART, licencias de conducir, VTV, matafuegos, calibraciones de instrumentos, contratos y certificaciones.',
        en: 'Covers permits, insurance policies, safety certifications, driver licenses, fleet inspections, fire extinguishers, calibrations, and contracts.',
      },
      clientInputs: {
        es: 'Listado actual de ítems con vencimiento, reglas de anticipación por categoría y correos/usuarios responsables.',
        en: 'Initial list of tracked items, warning lead times per category, and assigned internal owners.',
      },
      limitations: {
        es: 'El sistema alerta y ordena el seguimiento administrativo; la presentación legal o renovación ante organismos externos sigue dependiendo de los responsables designados.',
        en: 'The system automates tracking and alerts; filing renewals with external authorities remains the responsibility of assigned staff.',
      },
    },
    differentiationNote: {
      es: '¿Control de Vencimientos o Mantenimiento Preventivo? El Control de Vencimientos supervisa fechas calendario de documentos, seguros, contratos, habilitaciones y certificaciones. El Mantenimiento Industrial gestiona activos mecánicos, fallas, repuestos y órdenes de trabajo técnicas (por fecha u horas de uso).',
      en: 'Expiration Control vs. Preventive Maintenance: Expiration Control monitors calendar validity of permits, policies, contracts, and certificates; Industrial Maintenance manages machinery assets, work orders, parts, and repairs.',
    },
    features: {
      core: {
        es: [
          'Tablero tipo semáforo: Vencidos, Próximos 15 días, Próximos 30 días y Vigentes',
          'Reglas de anticipación configurables por categoría de vencimiento',
          'Asignación de responsable y estado del trámite (Pendiente, En gestión, Renovado)',
          'Adjunto del certificado o póliza vigente con historial de renovaciones anteriores',
          'Filtros por entidad (vehículo, empleado, sucursal, proveedor o equipo)',
        ],
        en: [
          'Traffic-light dashboard: Overdue, Next 15 Days, Next 30 Days, and Valid',
          'Custom reminder intervals per category',
          'Owner assignment and renewal workflow state (Pending, In Progress, Renewed)',
          'Attached current proof PDF plus historical archive of past renewals',
          'Filters by entity (vehicle, employee, branch, vendor, or asset)',
        ],
      },
      optional: {
        es: [
          'Resumen semanal automático por correo para gerencia o responsables de área',
          'Escalamiento automático a supervisión si un ítem crítico llega a vencer sin renovarse',
          'Exportación de reporte consolidado para presentar ante clientes o auditorías',
        ],
        en: [
          'Automated weekly digest email for managers and department heads',
          'Escalation notice to supervisors if a critical item goes overdue',
          'Exportable compliance status report for client audits',
        ],
      },
      integrations: {
        es: [
          'Correo transaccional para alertas automáticas y resúmenes programados',
          'Vinculación directa con Gestión Documental o Mantenimiento Industrial',
        ],
        en: [
          'Transactional email for scheduled alerts and weekly summaries',
          'Direct integration with Document Management or Industrial Maintenance',
        ],
      },
      externalRequirements: {
        es: [
          'Servicio de correo transaccional configurado para despachar alertas confiables',
          'Planilla inicial de vencimientos vigentes para importar al arranque',
        ],
        en: [
          'Configured transactional email service for dependable reminders',
          'Initial spreadsheet of current expiration dates for day-one import',
        ],
      },
    },
    demoType: 'control-vencimientos',
    demoCaption: {
      es: 'Panel interactivo de vencimientos con filtro por urgencia y simulación de renovación (datos ficticios).',
      en: 'Interactive expiration board with urgency filters and local renewal confirmation (fictitious data).',
    },
    useCases: [
      {
        sector: { es: 'Empresas de transporte, logística y flotas vehiculares', en: 'Transport, logistics & fleet operators' },
        application: {
          es: 'Control de VTV, seguros, licencias profesionales, habilitaciones de carga y matafuegos por unidad.',
          en: 'Tracking inspections, insurance, commercial driver licenses, and safety gear per vehicle.',
        },
      },
      {
        sector: { es: 'Contratistas, industrias y servicios con ingreso a planta', en: 'Industrial contractors & plant service providers' },
        application: {
          es: 'Vigencia de ART, seguros de caución, capacitaciones de personal y calibración de herramientas.',
          en: 'Monitoring insurance, worker certifications, and instrument calibration dates.',
        },
      },
      {
        sector: { es: 'Administración de empresas, locales y franquicias', en: 'Multi-site retail, franchises & office ops' },
        application: {
          es: 'Habilitaciones municipales, contratos de alquiler, renovaciones de dominios y licencias.',
          en: 'Local permits, lease milestones, software licenses, and supplier contracts.',
        },
      },
    ],
    benefits: {
      es: [
        'Prevención concreta de multas, rechazos en portería y renovaciones indeseadas.',
        'Visibilidad inmediata para dirección en una sola pantalla clara.',
        'Responsabilidad trazable sobre cada trámite pendiente.',
        'Implementación ágil que resuelve un dolor diario muy común en pymes.',
      ],
      en: [
        'Prevents avoidable penalties, blocked site access, and unwanted contract renewals.',
        'Instant single-screen visibility for leadership.',
        'Clear accountability on every open renewal.',
        'Fast rollout addressing an immediate, practical SME pain point.',
      ],
    },
    workflow: [
      {
        title: { es: 'Inventario de vencimientos', en: 'Expiration inventory' },
        description: { es: 'Relevamos categorías, tiempos de anticipación y responsables.', en: 'We map item categories, warning lead times, and owners.' },
      },
      {
        title: { es: 'Configuración de reglas y alertas', en: 'Alert rules & dashboard UX' },
        description: { es: 'Diseñamos el semáforo, filtros y frecuencia de recordatorios.', en: 'We configure traffic-light rules, filters, and email digests.' },
      },
      {
        title: { es: 'Desarrollo e importación inicial', en: 'Build & initial data load' },
        description: { es: 'Cargamos tus vencimientos actuales para salir operando de inmediato.', en: 'We import your existing dates so tracking works on day one.' },
      },
      {
        title: { es: 'Validación de notificaciones', en: 'Notification QA & rollout' },
        description: { es: 'Probamos alertas reales y capacitamos al equipo administrativo.', en: 'We verify alert delivery and onboard administrative owners.' },
      },
    ],
    pricingModel: 'custom-diagnosis',
    investmentNote: {
      es: 'Se cotiza según la cantidad de entidades (flota, personal, sucursales), reglas de alertas y si se implementa independiente o integrado a Gestión Documental.',
      en: 'Quoted by entity scope, alert escalation logic, and standalone vs. integrated Document Management setup.',
    },
    faq: [
      {
        question: { es: '¿Podemos configurar distintos días de aviso según el tipo de documento?', en: 'Can different document types have different reminder windows?' },
        answer: {
          es: 'Sí. Por ejemplo, un contrato de alquiler puede avisar con 90 y 60 días de anticipación, mientras que una VTV o póliza avisa a los 30, 15 y 7 días.',
          en: 'Yes. Leases can alert 90 and 60 days ahead while vehicle inspections or insurance warn at 30, 15, and 7 days.',
        },
      },
      {
        question: { es: '¿Puedo adjuntar el PDF del comprobante renovado en cada ítem?', en: 'Can we attach the renewed PDF proof directly to each item?' },
        answer: {
          es: 'Sí. Al renovar una fecha, adjuntás el nuevo comprobante y el anterior queda guardado en el historial para futuras consultas.',
          en: 'Yes. When updating a renewal date, you attach the new PDF while retaining prior versions in history.',
        },
      },
      {
        question: { es: '¿Importan nuestra planilla actual de Excel para no cargar todo a mano?', en: 'Can you import our current Excel spreadsheet?' },
        answer: {
          es: 'Sí. Preparamos la importación de tus registros vigentes durante la puesta en marcha.',
          en: 'Yes. We structure and import your active spreadsheet records during onboarding.',
        },
      },
      {
        question: { es: '¿Se puede conectar luego con mantenimiento de vehículos o maquinaria?', en: 'Can it later connect with fleet or machinery maintenance?' },
        answer: {
          es: 'Sí. Comparten una arquitectura modular para unir documentación legal con historial técnico de cada equipo o unidad.',
          en: 'Yes. Both share a modular data design so legal validity and technical maintenance stay connected per asset.',
        },
      },
    ],
    relatedServices: ['gestion-documental', 'mantenimiento-industrial', 'procesos-operativos', 'automatizacion-procesos'],
    finalCtaTitle: {
      es: '¿Querés dejar de depender de la memoria o un Excel para tus vencimientos críticos?',
      en: 'Ready to stop relying on memory or spreadsheets for critical due dates?',
    },
    finalCtaDescription: {
      es: 'Contanos qué vencimientos controlás hoy y diseñamos un tablero de alertas adaptado a tu empresa.',
      en: 'Tell us which renewals you track today and we will design a tailored alert board.',
    },
    finalCtaButton: {
      es: 'Solicitar sistema de control de vencimientos',
      en: 'Request expiration control diagnosis',
    },
    seo: {
      title: {
        es: 'Sistema de Control de Vencimientos y Alertas | Vértice Web Studio',
        en: 'Expiration Control & Renewal Alert Systems | Vértice Web Studio',
      },
      description: {
        es: 'Controlá vencimientos de seguros, contratos, habilitaciones, VTV y certificaciones con alertas anticipadas, responsables y comprobantes.',
        en: 'Track insurance, contracts, permits, fleet inspections, and certifications with proactive alerts, owners, and proof archives.',
      },
    },
  },
  {
    id: 'mantenimiento-industrial',
    number: '18',
    categoryId: 'digitalization',
    slug: { es: 'mantenimiento-industrial', en: 'industrial-maintenance' },
    icon: 'wrench',
    name: { es: 'Gestión de Mantenimiento Industrial', en: 'Industrial Maintenance Management' },
    shortName: { es: 'Mantenimiento Industrial', en: 'Industrial Maintenance' },
    shortDescription: {
      es: 'Sistema operativo para inventario de maquinaria, fichas técnicas, órdenes de trabajo, preventivos, repuestos e historial por código QR.',
      en: 'Operational maintenance system for equipment inventory, technical sheets, work orders, preventive schedules, spares, and QR asset lookup.',
    },
    primaryBenefit: {
      es: 'Pasá de cuadernos y mensajes sueltos a un historial técnico completo de cada máquina y orden de trabajo.',
      en: 'Move from paper logs and scattered messages to a complete technical history for every machine and work order.',
    },
    heroTitle: {
      es: 'Organizá el mantenimiento de tus equipos desde un solo lugar.',
      en: 'Organize machinery and equipment maintenance from one practical system.',
    },
    heroSubtitle: {
      es: 'Diseñado con criterio real de planta y mantenimiento electromecánico: usable por técnicos en taller y claro para jefatura.',
      en: 'Built with real shop-floor and electromechanical maintenance insight: fast for technicians, clear for managers.',
    },
    heroDescription: {
      es: 'Cuando las fallas se anotan en papeles, los repuestos se controlan de memoria y nadie sabe cuándo se hizo el último servicio preventivo de una máquina, las paradas imprevistas se multiplican. Desarrollamos herramientas de gestión de mantenimiento prácticas, claras y adaptadas a talleres, plantas y flotas.',
      en: 'When breakdowns live in notebooks, spare parts are tracked from memory, and preventive schedules get missed, unplanned stops pile up. We build practical maintenance management systems tailored to workshops, plants, and fleets.',
    },
    ctaPrimary: {
      es: 'Quiero digitalizar mi mantenimiento',
      en: 'Digitalize my maintenance operation',
    },
    ctaSecondary: {
      es: 'Ver demostración interactiva',
      en: 'Explore interactive demo',
    },
    problems: {
      es: [
        'El historial de averías y reparaciones de cada máquina depende de cuadernos, planillas desactualizadas o la memoria de un técnico.',
        'Los mantenimientos preventivos se pasan por alto hasta que el equipo falla en medio de la producción.',
        'Las órdenes de trabajo se piden de palabra o por WhatsApp sin registro de responsable, repuestos usados ni fotos del trabajo.',
        'Los CMMS industriales internacionales resultan complejos, lentos para cargar en taller y costosos por usuario.',
        'No tenés indicadores claros sobre qué máquinas fallan más seguido, qué repuestos críticos faltan o cuántas órdenes siguen abiertas.',
      ],
      en: [
        'Each machine’s failure and repair history sits in paper notebooks, stale spreadsheets, or one technician’s memory.',
        'Preventive routines get skipped until equipment breaks down mid-production.',
        'Work orders happen verbally or over chat without logging owner, parts consumed, or job photos.',
        'Enterprise CMMS platforms feel overly complex for shop-floor use and expensive per user.',
        'You lack clear operational visibility into recurring breakdowns, spare-part shortages, or overdue work orders.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Desarrollamos una plataforma web y móvil de gestión de mantenimiento a medida con inventario de maquinaria, fichas técnicas, órdenes de trabajo preventivas y correctivas, calendario de servicios, control de repuestos, checklists digitales, identificación por código QR y reportes descargables.',
        en: 'We engineer a tailored web and mobile maintenance system featuring equipment inventory, technical datasheets, preventive and corrective work orders, maintenance calendar, spare-parts tracking, digital checklists, QR asset lookup, and downloadable reports.',
      },
      howItWorks: {
        es: 'Cada equipo cuenta con su ficha técnica y código QR físico. El técnico escanea el QR desde el celular, consulta el historial de intervenciones, completa el checklist o la orden de trabajo con fotos y repuestos utilizados, y jefatura visualiza estados e indicadores en tiempo real.',
        en: 'Each machine carries a technical profile and physical QR tag. Technicians scan the QR on mobile, review past repairs, complete checklists or work orders with photos and spares used, and supervisors view status and KPIs live.',
      },
      processesImproved: {
        es: 'Ordena el mantenimiento preventivo y correctivo, conserva el conocimiento técnico dentro de la empresa y mejora la comunicación entre producción, taller y compras.',
        en: 'Structures preventive and corrective work, retains technical history inside the company, and bridges production, workshop, and purchasing.',
      },
      businessAdaptation: {
        es: 'Aprovechamos nuestra experiencia técnica electromecánica para modelar activos, subconjuntos, rutinas por frecuencia o lecturas, y pantallas rápidas que un técnico puede completar sin perder tiempo.',
        en: 'Grounded in real electromechanical maintenance experience, we model assets, sub-assemblies, time/meter routines, and fast shop-floor screens technicians actually complete.',
      },
      clientInputs: {
        es: 'Listado base de equipos/máquinas o flota, rutinas preventivas actuales (si existen), roles de taller/jefatura y prioridades operativas.',
        en: 'Initial asset/equipment list, current preventive routines (if any), technician/supervisor roles, and operational priorities.',
      },
      limitations: {
        es: 'Es una herramienta administrativa y operativa de planificación, registro y trazabilidad de mantenimiento. No controla maquinaria en tiempo real, no reemplaza sistemas PLC/SCADA ni sustituye protocolos obligatorios de seguridad industrial o habilitaciones técnicas.',
        en: 'This is an administrative and operational planning/traceability tool. It does not control live machinery, does not replace PLC/SCADA systems, and never substitutes mandatory industrial safety protocols.',
      },
    },
    differentiationNote: {
      es: '¿Por qué un desarrollo a medida en lugar de un CMMS genérico? Muchas plantas y talleres abandonan softwares complejos porque los técnicos tardan demasiado en cargar una orden. Diseñamos pantallas directas, QR por máquina y flujos adaptados exactamente a tu parque de equipos.',
      en: 'Why custom vs. generic CMMS? Many workshops abandon bloated CMMS suites because logging a work order takes too many clicks. We design fast QR-first screens built around your real equipment park.',
    },
    features: {
      core: {
        es: [
          'Inventario de maquinaria y equipos con fichas técnicas detalladas (modelo, serie, potencia, ubicación, manuales)',
          'Historial completo de averías y registro cronológico de intervenciones por activo',
          'Gestión de órdenes de trabajo (mantenimiento preventivo y correctivo) con asignación de responsables',
          'Calendario de mantenimiento preventivo y checklists digitales ejecutables desde celular',
          'Identificación de equipos mediante códigos QR imprimibles y registro fotográfico de trabajos',
          'Control básico de repuestos asociados a órdenes e indicadores operativos con reportes descargables',
        ],
        en: [
          'Equipment & machinery inventory with detailed technical sheets (model, serial, power, location, manuals)',
          'Complete breakdown history and chronological intervention log per asset',
          'Preventive and corrective work orders with technician assignment and priority',
          'Preventive maintenance calendar and mobile-ready digital checklists',
          'Printable QR code equipment identification and job photo uploads',
          'Spare-parts usage tracking, operational indicators, and downloadable PDF/CSV reports',
        ],
      },
      optional: {
        es: [
          'Alertas automáticas de preventivos próximos o stock mínimo de repuestos críticos',
          'Registro de horas de funcionamiento / kilometraje para flotas y grupos electrógenos',
          'Solicitud interna de compra de repuestos vinculada a órdenes abiertas',
          'Gestión multi-planta o multi-taller con vistas separadas por sede',
        ],
        en: [
          'Automated alerts for upcoming preventive tasks or low critical spares',
          'Running-hours or odometer tracking for fleets and generators',
          'Internal spare-part purchase requests tied to open work orders',
          'Multi-plant or multi-workshop views',
        ],
      },
      integrations: {
        es: [
          'Vinculación con Gestión Documental (manuales, planos eléctricos/mecánicos, certificados)',
          'Conexión con Control de Vencimientos (calibraciones, ensayos no destructivos, habilitaciones)',
          'Exportación hacia Dashboards de indicadores o sistemas de compras',
        ],
        en: [
          'Link to Document Management (manuals, electrical/mechanical schematics, certificates)',
          'Integration with Expiration Control (calibrations, inspections, certifications)',
          'Exports into BI Dashboards or purchasing systems',
        ],
      },
      externalRequirements: {
        es: [
          'Infraestructura cloud y almacenamiento para fotografías y fichas técnicas',
          'Dispositivos con navegador (celular o tablet) para carga en taller o planta',
        ],
        en: [
          'Cloud hosting and storage for job photos and technical files',
          'Browser-capable smartphones or tablets for workshop/plant logging',
        ],
      },
    },
    demoType: 'mantenimiento-industrial',
    demoCaption: {
      es: 'Demostración ilustrativa de panel de mantenimiento con inventario de equipos, ficha QR, órdenes preventivas/correctivas y repuestos (datos ficticios).',
      en: 'Illustrative industrial maintenance demo with equipment inventory, QR datasheet, preventive/corrective work orders, and spare parts (fictitious data).',
    },
    useCases: [
      {
        sector: { es: 'Industrias metalúrgicas, talleres mecanizados y plantas productivas', en: 'Metalworking plants, machine shops & manufacturing' },
        application: {
          es: 'Control de tornos, prensas, compresores, puentes grúa y líneas continuas con preventivos periódicos e historial de fallas.',
          en: 'Tracking lathes, presses, compressors, cranes, and production lines with preventive schedules and repair histories.',
        },
      },
      {
        sector: { es: 'Empresas de mantenimiento técnico y servicios industriales', en: 'Industrial maintenance & technical service contractors' },
        application: {
          es: 'Órdenes de trabajo en campo con checklist, fotos antes/después, repuestos aplicados y reporte descargable para el cliente.',
          en: 'Field work orders with checklists, before/after photos, parts logged, and downloadable client service reports.',
        },
      },
      {
        sector: { es: 'Empresas logísticas, movimiento de suelos y flotas con maquinaria', en: 'Logistics hubs, fleets & heavy machinery operators' },
        application: {
          es: 'Seguimiento de autoelevadores, camiones y maquinaria pesada unificando servicios preventivos, averías y repuestos.',
          en: 'Managing forklifts, trucks, and heavy machinery uniting preventive services, breakdowns, and spare parts.',
        },
      },
    ],
    benefits: {
      es: [
        'Trazabilidad real de cada máquina: sabés qué falló, qué repuesto se colocó y quién intervino.',
        'Mejor organización del mantenimiento preventivo para depender menos de urgencias imprevistas.',
        'Herramienta pensada para el taller real: carga ágil desde el celular mediante código QR.',
        'Reportes claros para gerencia y compras sobre equipos problemáticos y consumo de repuestos.',
      ],
      en: [
        'True asset traceability: know what failed, which spare part was installed, and who performed the work.',
        'Better preventive scheduling to reduce reactive firefighting.',
        'Built for real shop-floor adoption: fast mobile logging via QR labels.',
        'Clear management and purchasing reports highlighting recurring faults and spare consumption.',
      ],
    },
    workflow: [
      {
        title: { es: 'Relevamiento técnico de activos y rutinas', en: 'Asset & routine technical audit' },
        description: { es: 'Analizamos tu parque de equipos, criticidad, fallas habituales y flujo de órdenes.', en: 'We review your equipment inventory, criticality, typical faults, and work-order flow.' },
      },
      {
        title: { es: 'Modelado de fichas, QR y checklists', en: 'Asset sheets, QR & checklist design' },
        description: { es: 'Estructuramos pantallas simples tanto para taller como para supervisión.', en: 'We design practical mobile screens for technicians and overview panels for managers.' },
      },
      {
        title: { es: 'Desarrollo por etapas', en: 'Phased engineering' },
        description: { es: 'Priorizamos inventario + órdenes + preventivos, sumando luego repuestos e indicadores.', en: 'We prioritize inventory, work orders, and preventives before layering spares and KPIs.' },
      },
      {
        title: { es: 'Carga piloto y capacitación en planta/taller', en: 'Pilot rollout & workshop onboarding' },
        description: { es: 'Validamos con un sector piloto y ajustamos detalles con feedback de los técnicos.', en: 'We validate with a pilot section and refine details with technician feedback.' },
      },
    ],
    pricingModel: 'custom-diagnosis',
    investmentNote: {
      es: 'El presupuesto se define según la cantidad de módulos (inventario, órdenes, preventivos, repuestos, QR, reportes) y cantidad de sedes. Se cotiza tras diagnóstico técnico.',
      en: 'Budget depends on active modules (inventory, work orders, preventives, spares, QR, reporting) and site count—quoted after technical discovery.',
    },
    scopeDisclaimer: {
      es: 'Alcance operativo y de seguridad: este software es una herramienta administrativa de organización, planificación y registro de mantenimiento. No sustituye sistemas de control crítico de maquinaria, enclavamientos de seguridad, normas de higiene y seguridad industrial ni procedimientos técnicos obligatorios.',
      en: 'Operational & safety scope notice: this software is an administrative planning and maintenance-record tool. It does not replace critical machine controls, safety interlocks, occupational safety protocols, or mandatory technical procedures.',
    },
    faq: [
      {
        question: { es: '¿Los técnicos en taller pueden usarlo desde el celular sin complicarse?', en: 'Can workshop technicians use it easily from their smartphones?' },
        answer: {
          es: 'Sí. Diseñamos la carga en planta pensando en velocidad: escanean el código QR pegado en la máquina, eligen el tipo de intervención, completan el checklist, adjuntan fotos si hace falta y cierran la orden.',
          en: 'Yes. Shop-floor entry is built for speed: scan the machine’s QR tag, log the intervention, complete the checklist, snap optional photos, and close the work order.',
        },
      },
      {
        question: { es: '¿Podemos empezar con un sector o grupo de máquinas críticas?', en: 'Can we pilot it with one plant area or critical machines first?' },
        answer: {
          es: 'Sí, es muy recomendable. Empezar por los equipos críticos permite validar la rutina con los técnicos y extender luego al resto de la planta.',
          en: 'Yes—starting with critical assets validates adoption with technicians before rolling out plant-wide.',
        },
      },
      {
        question: { es: '¿Se pueden cargar fichas técnicas, planos y manuales en PDF dentro de cada equipo?', en: 'Can we attach technical sheets, schematics, and PDF manuals to each machine?' },
        answer: {
          es: 'Sí. Cada activo puede guardar sus manuales, planos eléctricos/mecánicos y datos de repuestos habituales para consultarlos al instante al pie de máquina.',
          en: 'Yes. Each asset profile can store manuals, schematics, and standard spare specs for instant access at the machine.',
        },
      },
      {
        question: { es: '¿Genera reportes descargables del historial de un equipo o del mes?', en: 'Does it export downloadable reports per machine or per month?' },
        answer: {
          es: 'Sí. Permite exportar reportes en PDF o planilla con órdenes abiertas/cerradas, historial por equipo y repuestos utilizados.',
          en: 'Yes. You can export PDF or spreadsheet summaries covering open/closed work orders, asset histories, and spare consumption.',
        },
      },
      {
        question: { es: '¿Este sistema reemplaza procedimientos de seguridad industrial o controles PLC?', en: 'Does this replace industrial safety procedures or PLC controls?' },
        answer: {
          es: 'No. Es un sistema de gestión y trazabilidad administrativa del mantenimiento; todos los bloqueos, permisos de trabajo seguro y controles físicos de maquinaria siguen rigiéndose por las normas técnicas vigentes.',
          en: 'No. It is a maintenance management and traceability tool; lockout/tagout, physical machine controls, and safety regulations always govern physical operations.',
        },
      },
    ],
    relatedServices: ['control-vencimientos', 'gestion-documental', 'dashboards', 'procesos-operativos'],
    finalCtaTitle: {
      es: '¿Querés digitalizar tu taller, flota o área de mantenimiento con una herramienta práctica?',
      en: 'Ready to digitalize your workshop, fleet, or plant maintenance with practical software?',
    },
    finalCtaDescription: {
      es: 'Contanos qué tipo de equipos mantenés y cómo registran las tareas hoy para armar un diagnóstico concreto.',
      en: 'Tell us what equipment you maintain and how jobs are tracked today so we can scope a tailored solution.',
    },
    finalCtaButton: {
      es: 'Quiero digitalizar mi mantenimiento',
      en: 'Digitalize my maintenance',
    },
    seo: {
      title: {
        es: 'Software de Gestión de Mantenimiento Industrial a Medida | Vértice Web Studio',
        en: 'Custom Industrial Maintenance Management Software | Vértice Web Studio',
      },
      description: {
        es: 'Sistema de mantenimiento industrial y talleres: inventario de maquinaria, fichas técnicas, código QR, órdenes preventivas y correctivas, repuestos y reportes.',
        en: 'Tailored industrial maintenance software covering machinery inventory, QR technical sheets, preventive/corrective work orders, spares, and reports.',
      },
    },
  },
  {
    id: 'procesos-operativos',
    number: '19',
    categoryId: 'digitalization',
    slug: { es: 'procesos-operativos', en: 'operational-processes' },
    icon: 'clipboard-check',
    name: { es: 'Digitalización de Procesos Operativos', en: 'Operational Process Digitalization' },
    shortName: { es: 'Procesos Operativos', en: 'Operational Processes' },
    shortDescription: {
      es: 'Checklists digitales, partes diarios, circuitos de compras y flujos de aprobación para reemplazar planillas en papel.',
      en: 'Digital checklists, daily logs, purchase requests, and approval workflows replacing paper forms.',
    },
    primaryBenefit: {
      es: 'Estandarizá rutinas diarias y aprobaciones con evidencia trazable en tiempo real desde cualquier sede.',
      en: 'Standardize daily routines and approvals with real-time traceable sign-off across locations.',
    },
    heroTitle: {
      es: 'Pasá tus checklists, partes y aprobaciones del papel a flujos digitales claros.',
      en: 'Move operational checklists, daily logs, and approvals from paper to clean digital flows.',
    },
    heroSubtitle: {
      es: 'Formularios internos inteligentes, evidencia fotográfica, firmas de conformidad y circuito de aprobación.',
      en: 'Smart internal forms, photo evidence, sign-off trails, and structured approval routing.',
    },
    heroDescription: {
      es: 'Partes diarios en hojas sueltas, pedidos de compra autorizados por audio de WhatsApp y controles de apertura o entrega que nunca llegan a administración generan fricción constante. Digitalizamos esos circuitos exactos para que todo quede registrado y auditable.',
      en: 'Loose paper logs, purchase approvals buried in voice notes, and delivery checks that never reach admin create constant friction. We digitalize those exact circuits into clean, auditable workflows.',
    },
    ctaPrimary: {
      es: 'Digitalizar mis procesos internos',
      en: 'Digitalize my internal processes',
    },
    ctaSecondary: {
      es: 'Ver dashboards de negocio',
      en: 'See business dashboards',
    },
    problems: {
      es: [
        'Controles diarios de apertura, limpieza, recepción de mercadería o despacho se llenan en papel y terminan archivados sin analizarse.',
        'Los pedidos de compra, viáticos o autorizaciones se aprueban por WhatsApp sin saber después quién dio el visto bueno.',
        'Cuando se detecta un desvío o incidencia en un checklist, nadie recibe una alerta inmediata para actuar.',
        'Tenés distintas sucursales o cuadrillas y cuesta verificar que todas sigan el mismo procedimiento operativo.',
      ],
      en: [
        'Daily opening, receiving, quality, or dispatch checks sit on paper clipboards and are never reviewed.',
        'Purchase requests or operational sign-offs happen in messy chat threads without an audit trail.',
        'When an inspection flags an issue, nobody gets alerted immediately to resolve it.',
        'Running multiple sites or crews makes it hard to verify consistent procedure execution.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Desarrollamos formularios operativos digitales, checklists por puesto o sucursal y circuitos de aprobación en etapas (Solicitado → Revisado → Aprobado / Observado) con registro de fecha, usuario y evidencia.',
        en: 'We build mobile digital checklists, structured internal forms, and multi-step approval workflows (Requested → Reviewed → Approved/Flagged) with timestamps, owners, and photo evidence.',
      },
      howItWorks: {
        es: 'El operador completa el checklist o solicitud desde su celular o PC; si surge una observación se dispara un aviso inmediato y el circuito avanza por los responsables configurados hasta su cierre.',
        en: 'Staff submit checklists or requests on mobile or desktop; flagged items trigger immediate alerts and route cleanly through designated approvers until closed.',
      },
      processesImproved: {
        es: 'Elimina papeles perdidos, acelera aprobaciones internas y deja trazabilidad clara de cada rutina operativa.',
        en: 'Eliminates lost paper forms, speeds up internal sign-offs, and creates an auditable trail.',
      },
      businessAdaptation: {
        es: 'Modelamos tus formularios y niveles de autorización reales: compras, recepción de mercadería, inspecciones de calidad, entregas, apertura/cierre de sucursales o partes de obra.',
        en: 'Mirrors your real forms and approval tiers: purchasing, goods receiving, quality checks, deliveries, branch opening/closing, or field logs.',
      },
      clientInputs: {
        es: 'Copias de las planillas o formularios actuales en papel/Excel y definición de quién completa y quién aprueba cada circuito.',
        en: 'Copies of current paper/Excel checklists and clarity on submitters and approvers.',
      },
      limitations: {
        es: 'Digitalizar un formulario que nadie entiende en papel no resuelve el problema: primero simplificamos campos junto a tu equipo para que completarlo sea más rápido que escribir en papel.',
        en: 'Digitizing a confusing paper form does not help—we simplify fields with your team so digital entry is genuinely faster than paper.',
      },
    },
    differentiationNote: {
      es: '¿Digitalización de Procesos o Automatización? La Digitalización crea las pantallas, checklists y circuitos de aprobación humanos donde hoy hay papel o informalidad. La Automatización conecta software ya digitalizado para que actúe sin intervención manual.',
      en: 'Process Digitalization vs. Automation: Digitalization builds structured digital forms, checklists, and human approval flows replacing paper; Automation connects existing digital tools to run unattended.',
    },
    features: {
      core: {
        es: [
          'Checklists digitales configurables con campos obligatorios, observaciones y fotos',
          'Circuitos de aprobación por niveles (ejemplo: Solicitante → Jefatura → Administración)',
          'Historial completo con fecha, hora, responsable y estado de cada solicitud o control',
          'Alertas automáticas ante desvíos o ítems marcados como "No conforme"',
          'Exportación de registros a PDF o planilla para auditorías',
        ],
        en: [
          'Configurable digital checklists with required fields, comments, and photo capture',
          'Multi-level approval routing (e.g., Requester → Supervisor → Finance)',
          'Full audit trail recording timestamp, user, and approval status',
          'Immediate alerts when a check is marked "Non-conforming" or flagged',
          'Exportable PDF or spreadsheet logs for audits',
        ],
      },
      optional: {
        es: [
          'Firma simple de conformidad en pantalla para entregas o recepciones',
          'Geolocalización o marca de sede/sucursal al enviar un parte en campo',
          'Tablero de cumplimiento por sucursal, turno o equipo',
        ],
        en: [
          'On-screen sign-off capture for deliveries or handoffs',
          'Site/branch tagging for field submissions',
          'Compliance overview dashboard by branch, shift, or crew',
        ],
      },
      integrations: {
        es: [
          'Notificaciones por correo interno o webhook hacia sistemas de gestión',
          'Conexión con Dashboards de indicadores y Gestión Documental',
        ],
        en: [
          'Email notifications or webhooks into management software',
          'Direct feed into BI Dashboards and Document Management',
        ],
      },
      externalRequirements: {
        es: [
          'Acceso web desde celulares, tablets o PCs del personal involucrado',
          'Definición de responsables internos para pruebas de campo antes del despliegue total',
        ],
        en: [
          'Browser access via staff phones, tablets, or workstations',
          'Internal leads to pilot real submissions before company-wide rollout',
        ],
      },
    },
    demoType: 'procesos-operativos',
    demoCaption: {
      es: 'Simulador interactivo de checklist operativo y flujo de aprobación por etapas (datos ilustrativos).',
      en: 'Interactive operational checklist and multi-step approval workflow simulator (illustrative data).',
    },
    useCases: [
      {
        sector: { es: 'Cadenas de locales, gastronomía y comercios multi-sucursal', en: 'Multi-branch retail, hospitality & franchises' },
        application: {
          es: 'Checklists diarios de apertura, cierre, temperatura/stock y reporte de incidencias con foto.',
          en: 'Daily opening/closing checklists, receiving checks, and photo-backed incident logs.',
        },
      },
      {
        sector: { es: 'Empresas de compras internas, obras y servicios en campo', en: 'Field services, construction & internal procurement' },
        application: {
          es: 'Solicitudes de materiales o compras con aprobación trazable antes de emitir orden al proveedor.',
          en: 'Material and purchase requests routed for traceable approval prior to ordering.',
        },
      },
      {
        sector: { es: 'Depósitos, logística y control de calidad', en: 'Warehouses, logistics & quality control' },
        application: {
          es: 'Inspección de mercadería recibida/despachada con registro fotográfico y conformidad digital.',
          en: 'Inbound/outbound goods inspection with photo evidence and digital sign-off.',
        },
      },
    ],
    benefits: {
      es: [
        'Trazabilidad real de quién controló, quién aprobó y cuándo ocurrió cada paso.',
        'Detección rápida de desvíos operativos en el momento en que ocurren.',
        'Menos papeles perdidos y cero transcripción posterior a Excel.',
        'Procesos replicables al sumar personal nuevo o abrir nuevas sedes.',
      ],
      en: [
        'Clear accountability showing who inspected, who approved, and when.',
        'Immediate visibility into operational issues the moment they are flagged.',
        'No lost clipboards and zero manual re-entry into spreadsheets.',
        'Repeatable procedures ready for new hires or new branches.',
      ],
    },
    workflow: [
      {
        title: { es: 'Mapeo del proceso actual', en: 'Current workflow audit' },
        description: { es: 'Revisamos formularios en papel/chat y simplificamos pasos innecesarios.', en: 'We audit current paper/chat steps and strip away friction.' },
      },
      {
        title: { es: 'Diseño móvil de checklist y aprobaciones', en: 'Mobile checklist & approval UX' },
        description: { es: 'Armamos formularios rápidos y claros para completar en menos de 2 minutos.', en: 'We design clean mobile flows completable in under 2 minutes.' },
      },
      {
        title: { es: 'Desarrollo y pruebas piloto', en: 'Build & pilot validation' },
        description: { es: 'Probamos el flujo con usuarios reales en campo u oficina.', en: 'We test live submissions with real operational staff.' },
      },
      {
        title: { es: 'Despliegue y métricas de uso', en: 'Rollout & usage oversight' },
        description: { es: 'Extendemos al resto del equipo y habilitamos reportes consolidados.', en: 'We roll out company-wide and activate consolidated logs.' },
      },
    ],
    pricingModel: 'custom-diagnosis',
    investmentNote: {
      es: 'Cotizamos según la cantidad de circuitos/formularios a digitalizar, niveles de aprobación y reportes requeridos tras un relevamiento breve.',
      en: 'Quoted by number of workflows/forms, approval tiers, and reporting needs after brief discovery.',
    },
    faq: [
      {
        question: { es: '¿Conviene digitalizar todos los procesos de la empresa a la vez?', en: 'Should we digitalize every company process at once?' },
        answer: {
          es: 'No. Recomendamos empezar por 1 o 2 procesos críticos (por ejemplo compras o checklists diarios) para lograr adopción rápida y luego sumar otros circuitos.',
          en: 'No. Starting with 1–2 high-friction processes (such as purchasing or daily checklists) ensures strong adoption before expanding.',
        },
      },
      {
        question: { es: '¿Los empleados tienen que instalar alguna app complicada en su teléfono?', en: 'Do employees need to install complex apps on their phones?' },
        answer: {
          es: 'No. Funciona directamente desde el navegador del celular o tablet (con opción de acceso directo en pantalla de inicio) e inicio de sesión simple.',
          en: 'No. It runs right in the mobile browser (with optional home-screen shortcut) and clean login.',
        },
      },
      {
        question: { es: '¿Se pueden adjuntar fotos como evidencia en cada paso?', en: 'Can staff attach photos as evidence in each step?' },
        answer: {
          es: 'Sí. Es posible exigir o permitir fotos sacadas en el momento para respaldar recepciones, entregas o desvíos detectados.',
          en: 'Yes. Live photo capture can be optional or required to document deliveries, checks, or issues.',
        },
      },
      {
        question: { es: '¿Podemos modificar ítems de un checklist más adelante?', en: 'Can we edit checklist items later on?' },
        answer: {
          es: 'Sí. Diseñamos plantillas administrables para que puedas ajustar preguntas o sumar controles nuevos cuando cambie tu operación.',
          en: 'Yes. We design configurable checklist templates so admins can adjust items as operations evolve.',
        },
      },
    ],
    relatedServices: ['mantenimiento-industrial', 'dashboards', 'gestion-documental', 'sistemas-gestion'],
    finalCtaTitle: {
      es: '¿Qué proceso en papel o WhatsApp te gustaría ordenar primero en tu empresa?',
      en: 'Which paper or chat-based process would you like to structure first?',
    },
    finalCtaDescription: {
      es: 'Contanos cómo circula hoy ese trámite o checklist y diseñamos una versión digital simple y trazable.',
      en: 'Tell us how that checklist or approval works today and we will scope a clean, traceable digital flow.',
    },
    finalCtaButton: {
      es: 'Digitalizar procesos operativos',
      en: 'Digitalize operational processes',
    },
    seo: {
      title: {
        es: 'Digitalización de Procesos Operativos y Checklists Digitales | Vértice Web Studio',
        en: 'Operational Process Digitalization & Digital Checklists | Vértice Web Studio',
      },
      description: {
        es: 'Reemplazá formularios en papel y aprobaciones por chat con checklists digitales, partes diarios, evidencia fotográfica y trazabilidad.',
        en: 'Replace paper clipboards and chat approvals with mobile checklists, daily logs, photo proof, and auditable approval workflows.',
      },
    },
  },
  {
    id: 'dashboards',
    number: '20',
    categoryId: 'digitalization',
    slug: { es: 'dashboards', en: 'dashboards-bi' },
    icon: 'bar-chart',
    name: { es: 'Dashboards e Inteligencia de Negocio', en: 'Dashboards & Business Intelligence' },
    shortName: { es: 'Dashboards y BI', en: 'Dashboards & BI' },
    shortDescription: {
      es: 'Tableros interactivos claros para visualizar ventas, operación, mantenimiento o administración sin armar gráficos a mano cada semana.',
      en: 'Clear interactive dashboards visualizing sales, operations, maintenance, or admin metrics without weekly manual spreadsheet work.',
    },
    primaryBenefit: {
      es: 'Tomá decisiones con información actualizada y filtrable en segundos en lugar de cruzar planillas manualmente.',
      en: 'Make informed decisions with live, filterable metrics instead of manually stitching spreadsheets together.',
    },
    heroTitle: {
      es: 'Visualizá los indicadores clave de tu negocio en un tablero claro y accionable.',
      en: 'See your business’s key metrics in one clear, actionable dashboard.',
    },
    heroSubtitle: {
      es: 'Filtros por período, sede o categoría conectados a tus datos reales para decidir con claridad.',
      en: 'Period, branch, and category filters wired to your real data for faster decision-making.',
    },
    heroDescription: {
      es: 'Muchas empresas tienen datos valiosos repartidos entre ventas, planillas de Google Sheets, tienda online, CRM o mantenimiento, pero tardan días en armar un resumen mensual. Diseñamos tableros web limpios enfocados en los pocos indicadores que realmente mueven tu negocio.',
      en: 'Businesses often sit on rich data scattered across sales tools, spreadsheets, online stores, CRMs, or maintenance logs—yet spend days compiling monthly summaries. We build clean dashboards focused on the exact metrics that matter.',
    },
    ctaPrimary: {
      es: 'Quiero un dashboard para mi negocio',
      en: 'Scope a custom business dashboard',
    },
    ctaSecondary: {
      es: 'Ver integraciones de datos',
      en: 'See system integrations',
    },
    problems: {
      es: [
        'Cada semana o fin de mes alguien pasa horas juntando tres Excel distintos para armar gráficos de gestión.',
        'Los números llegan tarde, cuando ya pasó el momento de corregir un desvío de ventas, costos o entregas.',
        'Tenés demasiados datos crudos en tablas largas pero cuesta detectar tendencias, cuellos de botella o comparativas por sucursal.',
        'Los tableros genéricos están sobrecargados de gráficos irrelevantes que nadie en dirección consulta.',
      ],
      en: [
        'Every week or month someone spends hours merging multiple spreadsheets just to build basic management charts.',
        'Numbers arrive too late to correct dips in sales, margin, or fulfillment.',
        'Raw rows of data hide trends, bottlenecks, or branch-by-branch comparisons.',
        'Generic BI setups drown executives in noisy charts nobody actually reads.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Desarrollamos dashboards interactivos a medida (en web propia o conectados a tus fuentes existentes) con indicadores definidos junto a dirección, filtros dinámicos y exportación limpia.',
        en: 'We build tailored interactive web dashboards wired to your real data sources with executive-defined KPIs, dynamic filters, and clean exports.',
      },
      howItWorks: {
        es: 'Conectamos tus fuentes de datos (base de datos interna, Google Sheets, CRM, tienda online o sistema de mantenimiento), normalizamos los cálculos y presentamos vistas claras actualizables en tiempo real o por cortes programados.',
        en: 'We connect your data sources (internal database, Sheets, CRM, store, or maintenance app), standardize KPI formulas, and display clean interactive views updated live or on schedule.',
      },
      processesImproved: {
        es: 'Reemplaza la preparación manual de informes periódicos y alinea a dirección y responsables sobre los mismos números.',
        en: 'Eliminates manual report assembly and aligns leadership around one consistent set of numbers.',
      },
      businessAdaptation: {
        es: 'Diseñamos tableros comerciales, financieros operativos, logísticos, de atención al cliente o de mantenimiento industrial con permisos por perfil.',
        en: 'Supports commercial, operational, logistics, support, or industrial maintenance dashboards with role-based visibility.',
      },
      clientInputs: {
        es: 'Definición de las 5 a 10 preguntas de negocio que querés responder rápido y acceso a las fuentes donde hoy residen esos datos.',
        en: 'The 5–10 core business questions you need answered fast and access to where those records currently live.',
      },
      limitations: {
        es: 'Un dashboard es tan confiable como los datos que lo alimentan. Si tus fuentes actuales tienen registros incompletos o inconsistentes, primero definimos reglas de limpieza y orden de carga.',
        en: 'A dashboard is only as accurate as its underlying data—if source sheets are messy, we first establish clean data hygiene and ingestion rules.',
      },
    },
    differentiationNote: {
      es: '¿Dashboard o Sistema de Gestión? El Dashboard lee, agrupa y visualiza indicadores para análisis y dirección sin necesariamente reemplazar donde cargás los datos. El Sistema de Gestión es el software operativo donde el equipo registra la actividad diaria.',
      en: 'Dashboard vs. Management System: a Dashboard aggregates and visualizes metrics for decision-making across existing sources; a Management System is where staff record daily operational transactions.',
    },
    features: {
      core: {
        es: [
          'Selección curada de KPIs relevantes para tu modelo de negocio (sin ruido visual)',
          'Gráficos interactivos (evolución temporal, comparativas por categoría/sede, distribución)',
          'Filtros combinables por fecha, sucursal, vendedor, equipo o línea de servicio',
          'Acceso seguro por usuario (vista gerencial vs. vista por responsable de área)',
          'Exportación de tablas filtradas y reportes ejecutivos',
        ],
        en: [
          'Curated KPI layout aligned to your real business model (zero clutter)',
          'Interactive charts (time trends, branch/category comparisons, distributions)',
          'Combinable filters by period, branch, owner, equipment, or product line',
          'Role-based access (executive overview vs. department manager view)',
          'Clean exports of filtered tables and executive summaries',
        ],
      },
      optional: {
        es: [
          'Cruce automático de múltiples fuentes (por ejemplo Tienda Online + CRM + Planilla de costos)',
          'Alertas automáticas cuando un indicador cruza un umbral definido',
          'Envío programado de resumen semanal por correo',
        ],
        en: [
          'Automated blending across multiple sources (e.g., Store + CRM + Cost sheet)',
          'Threshold alerts when a key metric drops or spikes',
          'Scheduled weekly email executive digest',
        ],
      },
      integrations: {
        es: [
          'Bases de datos SQL/NoSQL, APIs de sistemas internos, Google Sheets y CSV estructurados',
          'Integración directa con Sistemas de Gestión, CRM o Mantenimiento Industrial de Vértice',
        ],
        en: [
          'SQL/NoSQL databases, internal system APIs, Google Sheets, and structured feeds',
          'Native connection to Vértice Management Systems, CRMs, or Maintenance apps',
        ],
      },
      externalRequirements: {
        es: [
          'Fuentes de datos ordenadas y accesibles con permisos de lectura',
          'Definición conjunta de fórmulas de cada indicador para evitar interpretaciones ambiguas',
        ],
        en: [
          'Accessible, structured source data with read permissions',
          'Agreed KPI calculation definitions to prevent ambiguity',
        ],
      },
    },
    demoType: 'dashboards',
    demoCaption: {
      es: 'Tablero interactivo ilustrativo con filtros por período y sede sobre datos demostrativos ficticios.',
      en: 'Interactive illustrative BI dashboard with period and branch filters over fictitious sample data.',
    },
    useCases: [
      {
        sector: { es: 'Dirección de pymes comerciales y e-commerce', en: 'Commercial SME & e-commerce leadership' },
        application: {
          es: 'Seguimiento de facturación por canal, ticket promedio, productos más vendidos y estado de pedidos.',
          en: 'Tracking revenue by channel, average order value, top products, and fulfillment status.',
        },
      },
      {
        sector: { es: 'Operaciones, logística y mantenimiento industrial', en: 'Operations, logistics & industrial maintenance' },
        application: {
          es: 'Control de órdenes cerradas vs. pendientes, cumplimiento de preventivos y tiempos de respuesta.',
          en: 'Monitoring open vs. closed work orders, preventive compliance, and response times.',
        },
      },
      {
        sector: { es: 'Equipos comerciales y empresas con varias sucursales', en: 'Sales teams & multi-branch businesses' },
        application: {
          es: 'Comparativa clara de consultas, propuestas enviadas y cierres por sede o período.',
          en: 'Clear comparison of inquiries, open proposals, and closed deals by branch or period.',
        },
      },
    ],
    benefits: {
      es: [
        'Menos tiempo armando reportes manuales y más tiempo analizando decisiones concretas.',
        'Un criterio unificado de indicadores para todo el equipo directivo.',
        'Detección temprana de tendencias, estacionalidad o cuellos de botella operativos.',
        'Visualización cómoda desde escritorio o celular antes de cualquier reunión.',
      ],
      en: [
        'Less time assembling manual reports and more time acting on insights.',
        'One consistent KPI definition across leadership.',
        'Earlier visibility into trends, seasonality, or operational bottlenecks.',
        'Clean viewing on desktop or mobile ahead of management meetings.',
      ],
    },
    workflow: [
      {
        title: { es: 'Definición de indicadores y fuentes', en: 'KPI & data-source discovery' },
        description: { es: 'Acordamos qué medir, cómo se calcula y desde dónde se obtienen los datos.', en: 'We define KPI formulas, granularity, and exact source feeds.' },
      },
      {
        title: { es: 'Normalización de datos y diseño visual', en: 'Data modeling & dashboard UX' },
        description: { es: 'Estructuramos consultas confiables y una interfaz legible sin saturación.', en: 'We structure reliable queries and an uncluttered executive UI.' },
      },
      {
        title: { es: 'Desarrollo interactivo y validación numérica', en: 'Build & number reconciliation' },
        description: { es: 'Contrastamos cada métrica contra tus números reales antes de entregar.', en: 'We reconcile every chart against your real baseline figures.' },
      },
      {
        title: { es: 'Publicación y evolución', en: 'Rollout & refinement' },
        description: { es: 'Habilitamos accesos por perfil y ajustamos filtros tras las primeras reuniones.', en: 'We enable role access and tune filters after initial leadership use.' },
      },
    ],
    pricingModel: 'custom-diagnosis',
    investmentNote: {
      es: 'El presupuesto depende de la cantidad y estado de las fuentes de datos a conectar, cantidad de vistas y roles. Se define tras diagnóstico técnico.',
      en: 'Budget depends on source data count and cleanliness, number of dashboard views, and roles—quoted after technical discovery.',
    },
    faq: [
      {
        question: { es: '¿Pueden armar un dashboard tomando datos desde nuestras planillas de Google Sheets?', en: 'Can a dashboard pull data directly from our Google Sheets?' },
        answer: {
          es: 'Sí. Muchas pymes arrancan conectando planillas ordenadas o exportaciones automáticas y luego migran a base de datos cuando crece el volumen.',
          en: 'Yes. Many SMEs start by linking structured Google Sheets and transition smoothly to databases as volume grows.',
        },
      },
      {
        question: { es: '¿Cada cuánto se actualizan los datos del tablero?', en: 'How frequently do dashboard metrics update?' },
        answer: {
          es: 'Puede actualizarse en tiempo real (cuando se conecta a una base de datos/API propia) o mediante sincronizaciones programadas (cada hora o diarias) según lo que necesite tu operación.',
          en: 'Either in real time (when wired to a live database/API) or on scheduled refreshes (hourly/daily) depending on operational needs.',
        },
      },
      {
        question: { es: '¿Puedo limitar qué indicadores ve cada gerente o responsable?', en: 'Can we limit which metrics each manager can see?' },
        answer: {
          es: 'Sí. Implementamos vistas y permisos diferenciados para separar información sensible de dirección de los tableros operativos de cada área.',
          en: 'Yes. Role-based views separate sensitive executive figures from department-level operational boards.',
        },
      },
      {
        question: { es: '¿Los datos mostrados en la demo de esta página son reales?', en: 'Are the numbers in the interactive demo on this page real?' },
        answer: {
          es: 'No. Todos los números, sedes y series de la demostración son ficticios y estrictamente ilustrativos para mostrar cómo interactúan los filtros y gráficos.',
          en: 'No. All figures, branches, and series in the interactive preview are fictitious and purely illustrative.',
        },
      },
    ],
    relatedServices: ['sistemas-gestion', 'crm', 'mantenimiento-industrial', 'integraciones'],
    finalCtaTitle: {
      es: '¿Querés ver los números clave de tu empresa claros y actualizados en un solo lugar?',
      en: 'Want your company’s core metrics clear and up to date in one place?',
    },
    finalCtaDescription: {
      es: 'Contanos dónde viven tus datos hoy y qué indicadores necesitás seguir para diseñar tu tablero.',
      en: 'Tell us where your data lives today and which metrics matter most so we can scope your dashboard.',
    },
    finalCtaButton: {
      es: 'Solicitar diagnóstico de dashboard',
      en: 'Request a dashboard diagnosis',
    },
    seo: {
      title: {
        es: 'Dashboards Empresariales e Inteligencia de Negocio a Medida | Vértice Web Studio',
        en: 'Custom Business Dashboards & BI | Vértice Web Studio',
      },
      description: {
        es: 'Desarrollamos dashboards interactivos a medida conectados a tus ventas, operación, CRM o mantenimiento para visualizar indicadores y decidir mejor.',
        en: 'Custom interactive dashboards connected to your sales, operations, CRM, or maintenance data for clear KPI visibility.',
      },
    },
  },
];
