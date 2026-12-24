import { SolutionServiceDefinition } from '../../types';

export const AUTOMATION_SERVICES: SolutionServiceDefinition[] = [
  {
    id: 'automatizacion-procesos',
    number: '11',
    categoryId: 'automation',
    slug: { es: 'automatizacion-procesos', en: 'process-automation' },
    icon: 'workflow',
    name: { es: 'Automatización de Procesos', en: 'Process Automation' },
    shortName: { es: 'Automatización', en: 'Process Automation' },
    shortDescription: {
      es: 'Flujos automáticos que ejecutan tareas administrativas y comerciales repetitivas entre tus herramientas.',
      en: 'Automated workflows executing repetitive administrative and commercial steps across your tools.',
    },
    primaryBenefit: {
      es: 'Eliminá el copiar y pegar manual todos los días y reducí demoras entre consultas, ventas y administración.',
      en: 'Eliminate daily copy-paste chores and cut delays between leads, sales, and administration.',
    },
    heroTitle: {
      es: 'Automatizá las tareas repetitivas que le quitan horas clave a tu equipo.',
      en: 'Automate the repetitive workflows draining valuable hours from your team.',
    },
    heroSubtitle: {
      es: 'Reglas claras, avisos automáticos, carga sin errores y control humano donde realmente importa.',
      en: 'Clear business rules, timely triggers, cleaner data, and human oversight where it matters.',
    },
    heroDescription: {
      es: 'Cuando un cliente completa un formulario, sus datos pueden registrarse solos en tu planilla o CRM, generar una carpeta de trabajo, enviar un correo de bienvenida y crear un recordatorio para tu equipo comercial sin que nadie copie nada a mano.',
      en: 'When a client submits a form, their record can automatically enter your spreadsheet or CRM, create a project folder, send an acknowledgement email, and trigger a team follow-up—with zero manual copying.',
    },
    ctaPrimary: {
      es: 'Quiero automatizar mis procesos',
      en: 'Evaluate process automation',
    },
    ctaSecondary: {
      es: 'Ver integraciones posibles',
      en: 'See system integrations',
    },
    problems: {
      es: [
        'Tu equipo pierde horas cada semana copiando los mismos datos entre formularios, correos, planillas y chats.',
        'Las consultas tardan demasiado en recibir respuesta inicial o se olvidan cuando hay picos de trabajo.',
        'Hay errores frecuentes de tipeo al pasar pedidos, presupuestos o datos de clientes de una herramienta a otra.',
        'Procesos rutinarios (recordatorios de pago, armado de carpetas, envío de reportes semanales) dependen de que alguien se acuerde.',
      ],
      en: [
        'Team members spend hours each week copying identical data across forms, emails, sheets, and chats.',
        'Inquiries wait too long for a first reply or slip through during busy days.',
        'Manual retyping introduces avoidable errors when moving orders or client records between apps.',
        'Routine tasks like payment reminders, folder setup, or weekly reports rely on someone remembering.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Diseñamos e implementamos flujos automatizados a medida combinando reglas de negocio, webhooks, scripts o motores de automatización (como n8n/Make o código propio según convenga).',
        en: 'We design and deploy custom automated workflows combining business rules, webhooks, scripts, or automation engines (such as n8n, Make, or custom code depending on reliability needs).',
      },
      howItWorks: {
        es: 'Cada flujo parte de un evento real (un formulario enviado, un pago acreditado, una fila agregada o un horario programado), valida los datos, ejecuta acciones ordenadas y registra el resultado.',
        en: 'Each workflow starts from a real event (form submission, cleared payment, new record, or schedule), validates inputs, runs structured actions, and logs results.',
      },
      processesImproved: {
        es: 'Acelera tiempos de respuesta comercial, estandariza tareas administrativas y libera horas humanas para atención y decisiones de valor.',
        en: 'Speeds up response times, standardizes admin routines, and frees people for high-value customer work.',
      },
      businessAdaptation: {
        es: 'Empezamos por 1 a 3 procesos concretos de alto desgaste diario antes de escalar a automatizaciones más amplias.',
        en: 'We start with 1–3 concrete, high-friction daily routines before expanding to broader workflows.',
      },
      clientInputs: {
        es: 'Detalle paso a paso de cómo se realiza hoy la tarea manual, herramientas involucradas y accesos autorizados.',
        en: 'Step-by-step walkthrough of the current manual routine, tools involved, and authorized credentials.',
      },
      limitations: {
        es: 'Automatizar un proceso desordenado solo acelera el desorden: primero ordenamos las reglas del flujo y definimos alertas de error ante fallas de servicios externos.',
        en: 'Automating a broken process only speeds up confusion—we first clarify business rules and add error alerts for third-party outages.',
      },
    },
    differentiationNote: {
      es: '¿Automatización de Procesos o Digitalización Operativa? La Automatización conecta herramientas que ya tenés para que ejecuten pasos automáticamente sin intervención manual. La Digitalización reemplaza procesos que hoy siguen en papel o carpetas por sistemas digitales con trazabilidad.',
      en: 'Process Automation vs. Operational Digitalization: Automation links existing digital tools so steps run automatically; Digitalization moves paper or informal processes into structured digital systems.',
    },
    features: {
      core: {
        es: [
          'Relevamiento y diagrama claro del flujo antes de implementar',
          'Disparadores por eventos (formularios, correos, pagos, cambios de estado o calendario)',
          'Validación de datos y manejo de excepciones para evitar duplicados',
          'Registro de ejecuciones y alertas ante cualquier fallo de conexión',
          'Documentación clara para que sepas exactamente qué hace cada flujo',
        ],
        en: [
          'Workflow audit and clear process diagram before building',
          'Event-driven triggers (forms, emails, payments, status updates, or schedules)',
          'Data validation and deduplication safeguards',
          'Execution logs and failure alerts if an external service times out',
          'Clear documentation explaining every automated step',
        ],
      },
      optional: {
        es: [
          'Clasificación inteligente de consultas con IA antes de derivar al responsable',
          'Generación automática de presupuestos, contratos base o reportes en PDF',
          'Secuencias programadas de seguimiento o recordatorios de vencimiento',
        ],
        en: [
          'AI-assisted inquiry classification before routing to the right owner',
          'Automated generation of draft quotes, templates, or PDF summaries',
          'Scheduled follow-up or renewal reminder sequences',
        ],
      },
      integrations: {
        es: [
          'Google Workspace (Sheets, Drive, Gmail, Calendar) y Microsoft 365',
          'CRMs, formularios web, tiendas online y pasarelas de pago',
          'Notificaciones a Slack, correo interno o canales de mensajería compatibles',
        ],
        en: [
          'Google Workspace (Sheets, Drive, Gmail, Calendar) and Microsoft 365',
          'CRMs, website forms, e-commerce platforms, and payment gateways',
          'Internal alerts via Slack, email, or compatible messaging channels',
        ],
      },
      externalRequirements: {
        es: [
          'Suscripción activa en las plataformas que deseás conectar (y sus permisos de API)',
          'Entorno de ejecución propio si se despliega un servidor de automatización dedicado',
        ],
        en: [
          'Active plans with API access on the platforms being connected',
          'Dedicated execution environment if self-hosting automation runners',
        ],
      },
    },
    demoType: 'automatizacion-procesos',
    demoCaption: {
      es: 'Simulador interactivo de flujo automatizado: ejecutá un evento de ejemplo y observá cada paso en acción (local).',
      en: 'Interactive workflow simulator: trigger a sample event and inspect each automated step locally.',
    },
    useCases: [
      {
        sector: { es: 'Equipos comerciales y agencias de servicios', en: 'Sales teams & service agencies' },
        application: {
          es: 'Al recibir una consulta web, crea ficha en CRM, genera carpeta en Drive y avisa al vendedor asignado.',
          en: 'New web inquiries automatically populate CRM, create a Drive folder, and alert the assigned rep.',
        },
      },
      {
        sector: { es: 'E-commerce y distribuidores', en: 'E-commerce & distribution businesses' },
        application: {
          es: 'Al acreditarse un pedido, envía datos a logística, actualiza planilla operativa y notifica al cliente.',
          en: 'Confirmed orders route to fulfillment, update tracking sheets, and notify buyers.',
        },
      },
      {
        sector: { es: 'Administración y estudios contables/jurídicos', en: 'Admin departments, legal & accounting firms' },
        application: {
          es: 'Recopilación automática de documentación enviada por clientes y clasificación en carpetas por mes.',
          en: 'Automatic filing of client-submitted attachments into structured monthly folders.',
        },
      },
    ],
    benefits: {
      es: [
        'Menos horas administrativas repetitivas y menos errores de transcripción manual.',
        'Respuestas más rápidas y consistentes para clientes desde el primer contacto.',
        'Procesos documentados que funcionan igual incluso en días de alta demanda.',
        'Inversión gradual: podés automatizar un cuello de botella puntual y medir su utilidad real.',
      ],
      en: [
        'Fewer repetitive admin hours and fewer manual transcription errors.',
        'Faster, more consistent initial responses to customers.',
        'Documented workflows that behave reliably even during peak demand.',
        'Incremental rollout: automate one clear bottleneck first and expand with confidence.',
      ],
    },
    workflow: [
      {
        title: { es: 'Detección del cuello de botella', en: 'Bottleneck audit' },
        description: { es: 'Identificamos qué tarea repetitiva consume más tiempo y tiene reglas claras.', en: 'We pinpoint which repetitive task consumes the most time with clear rules.' },
      },
      {
        title: { es: 'Diseño del diagrama de flujo', en: 'Workflow architecture' },
        description: { es: 'Definimos disparadores, validaciones, salidas y manejo de errores.', en: 'We map triggers, validations, outputs, and error handling.' },
      },
      {
        title: { es: 'Implementación y pruebas con casos reales', en: 'Build & edge-case testing' },
        description: { es: 'Probamos casos normales, campos vacíos y duplicados antes de activar.', en: 'We test normal runs, empty fields, and duplicates before activating.' },
      },
      {
        title: { es: 'Activación y monitoreo inicial', en: 'Go-live & monitoring' },
        description: { es: 'Acompañamos los primeros días para ajustar detalles en operación real.', en: 'We monitor initial runs to fine-tune real-world edge cases.' },
      },
    ],
    pricingModel: 'custom-diagnosis',
    investmentNote: {
      es: 'El presupuesto depende de la cantidad de flujos, plataformas involucradas y complejidad de validaciones. Evaluamos tus procesos antes de cotizar.',
      en: 'Budget depends on workflow count, connected platforms, and validation rules—quoted after auditing your processes.',
    },
    faq: [
      {
        question: { es: '¿Necesito cambiar las herramientas que ya uso para automatizar?', en: 'Do I have to replace my current tools to automate?' },
        answer: {
          es: 'Por lo general no. Priorizamos conectar las herramientas que tu equipo ya conoce (Google Workspace, CRM, tienda online, formularios) siempre que ofrezcan integración.',
          en: 'Usually not. We prioritize connecting tools your team already knows (Google Workspace, CRM, store, forms) whenever APIs or webhooks exist.',
        },
      },
      {
        question: { es: '¿Qué pasa si una herramienta externa se cae o cambia un dato?', en: 'What happens if an external service goes down or sends malformed data?' },
        answer: {
          es: 'Configuramos validaciones previas, reintentos y notificaciones de error para que ningún fallo pase desapercibido ni genere información corrupta.',
          en: 'We build input checks, retries, and error alerts so failures never happen silently or corrupt records.',
        },
      },
      {
        question: { es: '¿Es mejor usar plataformas como n8n/Make o código a medida?', en: 'Is n8n/Make better, or custom code?' },
        answer: {
          es: 'Depende del volumen y control requerido. Para muchos flujos administrativos n8n/Make agilizan la salida; para lógica compleja o alto volumen conviene código propio sin pagar por ejecución.',
          en: 'It depends on volume and control. Tools like n8n/Make speed up common admin flows; high volume or complex logic benefits from custom code without per-task fees.',
        },
      },
      {
        question: { es: '¿Puedo empezar automatizando un solo proceso puntual?', en: 'Can we start by automating just one workflow?' },
        answer: {
          es: 'Sí. Empezar por un flujo concreto (por ejemplo captación de consultas → CRM + correo) te permite ver valor práctico rápido antes de sumar más.',
          en: 'Yes. Starting with one focused flow (such as web inquiry → CRM + email) proves practical value quickly before expanding.',
        },
      },
    ],
    relatedServices: ['integraciones', 'chatbots', 'crm', 'procesamiento-documental'],
    finalCtaTitle: {
      es: '¿Qué tarea repetitiva te gustaría dejar de hacer a mano esta semana?',
      en: 'Which repetitive task would you like your team to stop doing by hand?',
    },
    finalCtaDescription: {
      es: 'Contanos qué herramientas usás y qué pasos repetís todos los días para proponerte un flujo concreto.',
      en: 'Tell us which tools you use and which steps repeat daily so we can design a clear workflow.',
    },
    finalCtaButton: {
      es: 'Evaluar automatización de procesos',
      en: 'Evaluate process automation',
    },
    seo: {
      title: {
        es: 'Automatización de Procesos Empresariales | Vértice Web Studio',
        en: 'Business Process Automation Services | Vértice Web Studio',
      },
      description: {
        es: 'Automatizamos tareas administrativas y comerciales conectando formularios, planillas, CRM, correo y sistemas internos con flujos confiables.',
        en: 'We automate repetitive admin and sales workflows by connecting web forms, spreadsheets, CRMs, email, and internal systems.',
      },
    },
  },
  {
    id: 'chatbots',
    number: '12',
    categoryId: 'automation',
    slug: { es: 'chatbots', en: 'chatbots' },
    icon: 'message-square',
    name: { es: 'Chatbots y Atención Automatizada', en: 'Chatbots & Automated Support' },
    shortName: { es: 'Chatbots', en: 'Chatbots' },
    shortDescription: {
      es: 'Atención inicial automática en tu web o mensajería para responder preguntas frecuentes, filtrar consultas y derivar al equipo.',
      en: 'Automated first-line chat on your website or messaging channels to answer FAQs, qualify leads, and hand off cleanly.',
    },
    primaryBenefit: {
      es: 'Respondé al instante consultas frecuentes a cualquier hora y derivá al equipo humano los casos listos para avanzar.',
      en: 'Answer common questions immediately around the clock and route qualified inquiries to your human team.',
    },
    heroTitle: {
      es: 'Atendé consultas frecuentes al instante y derivá cada cliente al canal correcto.',
      en: 'Answer routine inquiries instantly and route every prospect to the right person.',
    },
    heroSubtitle: {
      es: 'Flujos conversacionales claros con traspaso transparente a una persona real cuando hace falta.',
      en: 'Clear conversational flows with seamless human handoff whenever nuance is needed.',
    },
    heroDescription: {
      es: 'Cuando las mismas preguntas sobre horarios, cobertura, requisitos o servicios se repiten decenas de veces por semana, un chatbot bien diseñado ordena la atención, recopila datos útiles y evita que el cliente quede esperando sin respuesta.',
      en: 'When prospects ask the same questions about hours, coverage, or service scope all week, a well-designed chatbot answers immediately, gathers key context, and routes serious inquiries cleanly.',
    },
    ctaPrimary: {
      es: 'Quiero automatizar mis consultas',
      en: 'Automate my customer inquiries',
    },
    ctaSecondary: {
      es: 'Ver asistentes de IA',
      en: 'Compare with AI Assistants',
    },
    problems: {
      es: [
        'Respondés las mismas 10 preguntas básicas todos los días mientras tareas importantes quedan en pausa.',
        'Los clientes escriben a la noche o fines de semana y para el lunes ya consultaron a otro proveedor.',
        'Cuando llega una consulta nueva, faltan datos básicos (rubro, ubicación, tipo de servicio) para poder cotizar.',
        'Probaste bots rígidos y molestos que no dejan hablar con una persona cuando el caso es específico.',
      ],
      en: [
        'Your team answers the same 10 routine questions daily while higher-value work stalls.',
        'Evening and weekend prospects move on before anyone replies on Monday morning.',
        'Incoming messages lack essential context (service type, location, scope) needed to quote.',
        'Clumsy bots frustrate customers by trapping them without an easy handoff to a human.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Diseñamos chatbots orientados a atención comercial o soporte inicial en tu sitio web o canales habilitados, combinando flujos guiados confiables y derivación ordenada a humanos.',
        en: 'We build customer-facing chatbots for your website or approved messaging channels combining structured guided flows with clean human escalation.',
      },
      howItWorks: {
        es: 'El visitante selecciona su consulta o escribe qué necesita, recibe respuestas verificadas sobre tu negocio y, si quiere avanzar, deja sus datos estructurados para que tu equipo retome con todo el contexto.',
        en: 'Visitors pick a topic or describe their need, receive verified answers about your business, and leave structured details for your team to follow up with full context.',
      },
      processesImproved: {
        es: 'Reduce la espera del cliente en el primer contacto y entrega al área comercial consultas ya preclasificadas.',
        en: 'Cuts first-response wait time and hands sales reps pre-qualified inquiries.',
      },
      businessAdaptation: {
        es: 'Personalizamos guiones, tono de marca, horarios de atención humana y reglas de derivación (por área, urgencia o tipo de consulta).',
        en: 'We customize scripts, brand tone, business hours, and routing logic by department or urgency.',
      },
      clientInputs: {
        es: 'Listado de preguntas frecuentes reales, criterios de calificación de clientes y canal donde querés recibir las derivaciones.',
        en: 'Real FAQ list, lead qualification criteria, and target inbox/CRM for escalated inquiries.',
      },
      limitations: {
        es: 'Un chatbot no reemplaza el criterio comercial humano en ventas consultivas complejas ni debe improvisar promesas; siempre definimos límites claros y salida directa a una persona.',
        en: 'A chatbot does not replace human judgment on complex consultative deals and should never invent promises; we enforce clear guardrails and direct human handoff.',
      },
    },
    differentiationNote: {
      es: '¿Chatbot o Asistente de IA? Elegí Chatbot para atención al público en tu web o WhatsApp con guiones claros, respuestas frecuentes y derivación de leads. Elegí Asistente de IA cuando tu equipo interno necesita consultar manuales, documentos extensos o bases de conocimiento complejas en lenguaje natural.',
      en: 'Chatbot vs. AI Assistant: pick Chatbot for structured customer-facing FAQ handling and lead routing; pick AI Assistant when staff need natural-language search across large internal documents or knowledge bases.',
    },
    features: {
      core: {
        es: [
          'Árbol conversacional claro y tono natural alineado a tu marca',
          'Respuestas verificadas para preguntas frecuentes (horarios, servicios, ubicación, requisitos)',
          'Precalificación de consultas recopilando nombre, necesidad y medio de contacto',
          'Derivación transparente a atención humana o agenda de turnos',
          'Registro ordenado de consultas recibidas',
        ],
        en: [
          'Clear conversational design matching your brand voice',
          'Verified answers for frequent questions (hours, services, coverage, requirements)',
          'Lead pre-qualification capturing name, need, and preferred contact method',
          'Transparent handoff to human staff or appointment scheduling',
          'Structured log of incoming inquiries',
        ],
      },
      optional: {
        es: [
          'Integración con WhatsApp Business API oficial a través de proveedor autorizado',
          'Comprensión de lenguaje natural asistida por IA con límites estrictos sobre tus datos',
          'Envío directo de prospectos calificados a CRM o Google Sheets',
        ],
        en: [
          'Official WhatsApp Business API integration via authorized provider',
          'AI-assisted natural language matching strictly grounded in your approved facts',
          'Direct routing of qualified leads to CRM or Google Sheets',
        ],
      },
      integrations: {
        es: [
          'Widget integrado en tu sitio web o landing pages',
          'Conexión con CRM, planillas, correo o sistema de turnos',
        ],
        en: [
          'Embedded website or landing page chat widget',
          'Connections to CRM, spreadsheets, email, or booking systems',
        ],
      },
      externalRequirements: {
        es: [
          'Para WhatsApp automatizado oficial se requiere cuenta verificada en Meta/WhatsApp Business API y costos de mensajería del proveedor',
          'Revisión periódica de respuestas cuando cambien servicios o condiciones del negocio',
        ],
        en: [
          'Official WhatsApp automation requires a verified Meta/WhatsApp Business API setup and provider messaging fees',
          'Periodic script updates whenever your services or policies change',
        ],
      },
    },
    demoType: 'chatbots',
    demoCaption: {
      es: 'Simulador local de chatbot comercial: probá consultas predefinidas y observá cómo clasifica y deriva (sin envío real).',
      en: 'Local commercial chatbot simulator: click sample queries to see instant FAQ replies and lead handoff.',
    },
    useCases: [
      {
        sector: { es: 'Clínicas, centros de salud y estética', en: 'Clinics, healthcare & aesthetic centers' },
        application: {
          es: 'Respuestas sobre obras sociales, preparación previa, ubicación y enlace directo a turnos.',
          en: 'Answers on accepted coverage, prep instructions, address, and direct booking links.',
        },
      },
      {
        sector: { es: 'Inmobiliarias, concesionarias y comercios con alto volumen de preguntas', en: 'Real estate, dealerships & high-inquiry retail' },
        application: {
          es: 'Filtro inicial por tipo de operación, presupuesto o producto antes de pasar al asesor.',
          en: 'Initial filtering by operation type, budget range, or product category before agent handoff.',
        },
      },
      {
        sector: { es: 'Empresas de servicios técnicos y soporte postventa', en: 'Technical services & customer support desks' },
        application: {
          es: 'Recopilación de modelo de equipo, síntoma y número de contacto para abrir el ticket ordenado.',
          en: 'Collecting equipment model, issue description, and contact info to log clean support tickets.',
        },
      },
    ],
    benefits: {
      es: [
        'Atención inmediata 24/7 para consultas frecuentes sin dejar esperando al visitante.',
        'Consultas mejor estructuradas cuando llegan al equipo humano.',
        'Menor saturación operativa en horarios pico.',
        'Experiencia respetuosa que siempre ofrece pasar a hablar con una persona real.',
      ],
      en: [
        'Instant 24/7 response for common questions so visitors never stall.',
        'Better-structured context by the time inquiries reach your human team.',
        'Lower front-desk load during peak hours.',
        'Respectful UX that always offers an easy path to a real person.',
      ],
    },
    workflow: [
      {
        title: { es: 'Análisis de conversaciones reales', en: 'Real inquiry analysis' },
        description: { es: 'Revisamos tus preguntas más frecuentes y los datos clave que necesitás pedir.', en: 'We review your most frequent customer questions and qualification fields.' },
      },
      {
        title: { es: 'Diseño de guion y reglas de derivación', en: 'Script & handoff design' },
        description: { es: 'Definimos respuestas aprobadas y cuándo transferir a atención humana.', en: 'We define approved answers and clear human escalation triggers.' },
      },
      {
        title: { es: 'Implementación y pruebas conversacionales', en: 'Build & conversation QA' },
        description: { es: 'Probamos distintos escenarios para asegurar claridad y cero respuestas inventadas.', en: 'We test edge cases to ensure clarity and zero fabricated claims.' },
      },
      {
        title: { es: 'Despliegue y ajuste inicial', en: 'Launch & tuning' },
        description: { es: 'Revisamos las primeras interacciones reales para pulir preguntas nuevas.', en: 'We review initial live logs to refine uncovered questions.' },
      },
    ],
    pricingModel: 'custom-diagnosis',
    investmentNote: {
      es: 'El alcance depende del canal (widget web vs. WhatsApp Business API), la complejidad del flujo y si se integra con CRM o turnos. Cotizamos tras relevamiento.',
      en: 'Scope depends on channel (web widget vs. official WhatsApp API), flow complexity, and CRM/booking integration.',
    },
    faq: [
      {
        question: { es: '¿El chatbot puede inventar precios o prometer cosas que mi empresa no ofrece?', en: 'Can the chatbot invent prices or make unauthorized promises?' },
        answer: {
          es: 'No. Diseñamos respuestas acotadas a la información aprobada por vos y configuramos derivación directa a un asesor ante consultas específicas o fuera de guion.',
          en: 'No. We constrain responses strictly to your approved information and escalate out-of-scope questions to your team.',
        },
      },
      {
        question: { es: '¿Funciona en WhatsApp además del sitio web?', en: 'Does it work on WhatsApp as well as our website?' },
        answer: {
          es: 'Sí, utilizando integraciones oficiales de WhatsApp Business API para respetar las políticas de Meta y evitar bloqueos de número.',
          en: 'Yes, via official WhatsApp Business API providers to stay compliant with Meta policies and protect your number.',
        },
      },
      {
        question: { es: '¿Podemos cambiar las respuestas cuando cambian nuestros horarios o servicios?', en: 'Can we update replies when our hours or services change?' },
        answer: {
          es: 'Sí. Dejamos la base de respuestas organizada para actualizarla con rapidez sin rehacer el bot.',
          en: 'Yes. We organize the knowledge/script base so updates are quick and clean.',
        },
      },
      {
        question: { es: '¿Cuándo conviene que atienda directamente una persona?', en: 'When should a human take over directly?' },
        answer: {
          es: 'Siempre que el cliente lo pida, en reclamos sensibles o en negociaciones complejas. El bot existe para agilizar lo repetitivo, nunca para esconder al equipo.',
          en: 'Whenever the customer asks, on sensitive issues, or in complex negotiations. The bot handles repetition—never hides your team.',
        },
      },
    ],
    relatedServices: ['asistentes-ia', 'automatizacion-procesos', 'turnos-reservas', 'crm'],
    finalCtaTitle: {
      es: '¿Querés responder consultas frecuentes al instante sin perder el trato humano?',
      en: 'Want instant replies to routine questions while keeping human support accessible?',
    },
    finalCtaDescription: {
      es: 'Contanos qué canales usás hoy y cuáles son las preguntas que más se repiten para diseñar tu flujo.',
      en: 'Tell us your current channels and top recurring questions so we can design the right flow.',
    },
    finalCtaButton: {
      es: 'Evaluar chatbot para mi negocio',
      en: 'Scope a chatbot for my business',
    },
    seo: {
      title: {
        es: 'Desarrollo de Chatbots y Atención Automatizada | Vértice Web Studio',
        en: 'Custom Chatbots & Automated Customer Support | Vértice Web Studio',
      },
      description: {
        es: 'Implementamos chatbots claros para sitios web y canales habilitados que responden consultas frecuentes, filtran leads y derivan ordenadamente al equipo.',
        en: 'Clear, reliable chatbots for websites and messaging channels that answer FAQs, qualify leads, and hand off seamlessly to humans.',
      },
    },
  },
  {
    id: 'asistentes-ia',
    number: '13',
    categoryId: 'automation',
    slug: { es: 'asistentes-ia', en: 'ai-assistants' },
    icon: 'sparkles',
    name: { es: 'Asistentes de Inteligencia Artificial', en: 'AI Assistants' },
    shortName: { es: 'Asistentes de IA', en: 'AI Assistants' },
    shortDescription: {
      es: 'Asistentes privados conectados a la documentación, procedimientos y catálogos de tu empresa para consultar información en segundos.',
      en: 'Private assistants grounded in your company manuals, catalogs, and procedures for fast internal answers.',
    },
    primaryBenefit: {
      es: 'Encontrá respuestas concretas dentro de manuales, políticas o catálogos extensos sin revisar decenas de PDFs.',
      en: 'Find accurate answers inside long manuals, policies, or catalogs without searching dozens of PDFs.',
    },
    heroTitle: {
      es: 'Asistentes de IA entrenados con la información real de tu empresa.',
      en: 'AI assistants grounded in your company’s real documentation and procedures.',
    },
    heroSubtitle: {
      es: 'Búsqueda inteligente sobre manuales, catálogos técnicos, procedimientos internos y apoyo operativo con citas de fuente.',
      en: 'Smart search across manuals, technical catalogs, SOPs, and internal support with source citations.',
    },
    heroDescription: {
      es: 'En muchas empresas el conocimiento clave vive atrapado en decenas de PDFs, instructivos, listas de especificaciones o correos viejos. Construimos asistentes privados que consultan únicamente tu base documental autorizada y muestran de qué documento proviene cada respuesta.',
      en: 'Critical business knowledge often sits buried in PDFs, SOPs, spec sheets, and past manuals. We build private assistants grounded strictly in your approved documents with clear source references.',
    },
    ctaPrimary: {
      es: 'Evaluar un asistente de IA interno',
      en: 'Evaluate an internal AI assistant',
    },
    ctaSecondary: {
      es: 'Ver procesamiento documental',
      en: 'See document processing',
    },
    problems: {
      es: [
        'Los empleados nuevos o vendedores tardan demasiado en encontrar procedimientos, garantías o especificaciones técnicas dentro de carpetas extensas.',
        'Los responsables de área pierden horas respondiendo consultas internas sobre información que ya está escrita en manuales.',
        'Redactar borradores de respuestas técnicas, resúmenes de reuniones o informes consume tiempo repetitivo.',
        'Te preocupa usar herramientas públicas de IA sin control sobre privacidad o con riesgo de que inventen información.',
      ],
      en: [
        'New hires or sales staff spend too long hunting for specs, policies, or procedures across large folders.',
        'Senior leads repeatedly answer internal questions already documented in manuals.',
        'Drafting technical summaries, meeting recaps, or internal briefs takes repetitive effort.',
        'You want AI usefulness without losing control over data privacy or risking hallucinated answers.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Implementamos un asistente conversacional privado conectado a tu base documental (enfoque RAG: búsqueda sobre tus propios archivos antes de redactar respuesta) con citas a la fuente original.',
        en: 'We build a private conversational assistant grounded in your document repository (RAG architecture: retrieving your approved passages first) with source citations.',
      },
      howItWorks: {
        es: 'Un miembro de tu equipo hace una pregunta en lenguaje natural; el asistente busca los fragmentos relevantes en tus documentos vigentes, responde de forma clara y señala en qué archivo o sección verificarlo.',
        en: 'A team member asks a natural-language question; the assistant retrieves relevant sections from your current files, summarizes clearly, and cites the exact source document.',
      },
      processesImproved: {
        es: 'Acelera la consulta de catálogos técnicos, políticas internas, onboarding de personal y preparación de respuestas documentadas.',
        en: 'Speeds up technical catalog lookups, staff onboarding, policy checks, and documented replies.',
      },
      businessAdaptation: {
        es: 'Definimos permisos por rol (qué documentos puede consultar cada área) y reglas estrictas para que el asistente indique cuando un dato no figura en tu base.',
        en: 'We enforce role permissions (which files each department can query) and strict rules to state when an answer is not in the source docs.',
      },
      clientInputs: {
        es: 'Selección de documentos actualizados y ordenados que conformarán la base de conocimiento, más casos de prueba reales del equipo.',
        en: 'Curated, up-to-date documents forming the knowledge base plus real test questions from your team.',
      },
      limitations: {
        es: 'Los modelos de IA son herramientas de apoyo y no reemplazan validación profesional legal, médica, contable ni de seguridad industrial. Toda decisión crítica debe contar con revisión humana.',
        en: 'AI models are support tools and never replace licensed legal, medical, accounting, or industrial safety review. Critical decisions always require human sign-off.',
      },
    },
    differentiationNote: {
      es: '¿Asistente de IA o Chatbot? El Asistente de IA está pensado para razonar, resumir y consultar documentación extensa o conocimiento interno con citas de fuente. El Chatbot apunta a flujos rápidos y acotados de atención inicial a visitantes externos.',
      en: 'AI Assistant vs. Chatbot: an AI Assistant searches, summarizes, and cites across rich internal documentation; a Chatbot handles structured, concise front-line visitor inquiries.',
    },
    features: {
      core: {
        es: [
          'Consulta en lenguaje natural sobre tu biblioteca documental autorizada (PDF, DOCX, textos)',
          'Citas explícitas del documento o sección origen en cada respuesta',
          'Reglas de contención: si la información no está en tus documentos, lo informa sin inventar',
          'Control de acceso por usuario y panel para actualizar o retirar archivos vigentes',
          'Historial de consultas para detectar vacíos en tu documentación interna',
        ],
        en: [
          'Natural-language querying across your authorized library (PDF, DOCX, text)',
          'Explicit document/section citations in every response',
          'Strict grounding: states clearly when a fact is absent rather than guessing',
          'User access control and simple panel to upload or retire documents',
          'Query history helping identify gaps in your internal documentation',
        ],
      },
      optional: {
        es: [
          'Asistencia para redactar borradores de correos, informes o minutas con el tono de tu empresa',
          'Segmentación de bases de conocimiento por área (Comercial, Técnico, RRHH)',
          'Integración dentro de un sistema de gestión o portal interno existente',
        ],
        en: [
          'Drafting assistance for emails, internal summaries, or proposals in your brand voice',
          'Department-level knowledge separation (Sales, Technical, HR)',
          'Embedding inside an existing internal management system or portal',
        ],
      },
      integrations: {
        es: [
          'Modelos de IA vía API empresarial (por ejemplo Gemini API / OpenAI API según preferencia)',
          'Sincronización con carpetas de Google Drive o gestor documental interno',
        ],
        en: [
          'Enterprise AI APIs (e.g., Gemini API or OpenAI API based on preference)',
          'Sync with Google Drive folders or internal document repositories',
        ],
      },
      externalRequirements: {
        es: [
          'Cuenta de API del proveedor de IA elegido (consumo por uso facturado directamente al cliente)',
          'Documentación interna actualizada y libre de contradicciones previas',
        ],
        en: [
          'AI provider API account billed directly to your company based on real usage',
          'Up-to-date, non-contradictory source documentation',
        ],
      },
    },
    demoType: 'asistentes-ia',
    demoCaption: {
      es: 'Simulación local ilustrativa de consultas empresariales sobre documentación ficticia con cita de fuente (sin API externa).',
      en: 'Local illustrative simulation of enterprise document queries with source citations (no external API called).',
    },
    useCases: [
      {
        sector: { es: 'Equipos técnicos, soporte y mantenimiento', en: 'Technical teams, service & maintenance' },
        application: {
          es: 'Consulta ágil de manuales de equipos, procedimientos de armado y códigos de repuestos.',
          en: 'Fast lookup of equipment manuals, assembly steps, and spare-part codes.',
        },
      },
      {
        sector: { es: 'Equipos comerciales con catálogos técnicos amplios', en: 'Sales teams with complex technical catalogs' },
        application: {
          es: 'Búsqueda inmediata de fichas técnicas, compatibilidades y condiciones comerciales vigentes.',
          en: 'Immediate lookup of product specs, compatibilities, and active commercial policies.',
        },
      },
      {
        sector: { es: 'Estudios profesionales y áreas administrativas', en: 'Professional firms & operations teams' },
        application: {
          es: 'Consulta de procedimientos internos, checklists y borradores de comunicación estandarizada.',
          en: 'Internal SOP queries, onboarding guidance, and standardized draft summaries.',
        },
      },
    ],
    benefits: {
      es: [
        'Acceso rápido al conocimiento interno sin interrumpir constantemente a referentes senior.',
        'Respuestas respaldadas por fuentes concretas de tu propia documentación.',
        'Onboarding más ordenado para nuevos integrantes del equipo.',
        'Control total sobre qué información se indexa y quién puede consultarla.',
      ],
      en: [
        'Fast access to institutional knowledge without interrupting senior staff constantly.',
        'Answers backed by verifiable references to your own files.',
        'Smoother onboarding for new team members.',
        'Full control over which documents are indexed and who can query them.',
      ],
    },
    workflow: [
      {
        title: { es: 'Auditoría de documentación y casos de uso', en: 'Document & use-case audit' },
        description: { es: 'Evaluamos qué archivos existen, su calidad y qué preguntas reales debe responder.', en: 'We assess source document quality and real questions to support.' },
      },
      {
        title: { es: 'Diseño de arquitectura y resguardos', en: 'Architecture & guardrails' },
        description: { es: 'Definimos indexación, citas obligatorias, permisos y límites de respuesta.', en: 'We design retrieval, mandatory citations, permissions, and boundaries.' },
      },
      {
        title: { es: 'Desarrollo y batería de pruebas', en: 'Build & accuracy evaluation' },
        description: { es: 'Probamos con preguntas reales del equipo para verificar fidelidad y tono.', en: 'We test real team questions to verify faithfulness and tone.' },
      },
      {
        title: { es: 'Despliegue y capacitación breve', en: 'Rollout & team guidance' },
        description: { es: 'Enseñamos cómo actualizar documentos y supervisar resultados.', en: 'We show admins how to keep documents current and review logs.' },
      },
    ],
    pricingModel: 'custom-diagnosis',
    investmentNote: {
      es: 'Cotizamos según volumen documental, permisos requeridos e integraciones. El consumo de API del modelo de IA corre de forma transparente en la cuenta del cliente.',
      en: 'Quoted by document scope, permission model, and integrations. Model API usage bills transparently under your account.',
    },
    faq: [
      {
        question: { es: '¿Mis documentos privados se usan para entrenar modelos públicos?', en: 'Are our private files used to train public AI models?' },
        answer: {
          es: 'Utilizamos endpoints de API comerciales con políticas orientadas a privacidad empresarial y configuramos la base documental en infraestructura controlada por tu proyecto.',
          en: 'We connect commercial API endpoints configured for business data privacy and store your index under your controlled infrastructure.',
        },
      },
      {
        question: { es: '¿Cómo evitan que la IA "alucine" o invente información?', en: 'How do you prevent the AI from hallucinating facts?' },
        answer: {
          es: 'Aplicamos recuperación estricta sobre tus archivos (RAG), citas verificables de fuente e instrucciones explícitas para declarar cuando un dato no existe en la base.',
          en: 'We combine strict retrieval grounding (RAG), mandatory source citations, and explicit fallback rules when data is not present.',
        },
      },
      {
        question: { es: '¿Puedo agregar manuales nuevos o borrar versiones viejas?', en: 'Can we add new manuals or remove outdated versions?' },
        answer: {
          es: 'Sí. Incluimos un panel sencillo para cargar archivos nuevos y reemplazar documentos obsoletos sin intervención técnica.',
          en: 'Yes. We provide a clean admin panel to upload new files and retire superseded versions.',
        },
      },
      {
        question: { es: '¿Cuál es el costo mensual de usar un asistente de IA?', en: 'What are the ongoing costs of running an AI assistant?' },
        answer: {
          es: 'Además del hosting, el costo de API depende de la cantidad de consultas reales mensuales; para una pyme suele ser muy bajo y completamente medible.',
          en: 'Beyond hosting, API usage scales strictly with actual monthly queries—typically modest and fully transparent for SMEs.',
        },
      },
    ],
    relatedServices: ['chatbots', 'procesamiento-documental', 'gestion-documental', 'automatizacion-procesos'],
    finalCtaTitle: {
      es: '¿Querés que tu equipo consulte manuales y procedimientos en segundos?',
      en: 'Want your team to query manuals and procedures in seconds?',
    },
    finalCtaDescription: {
      es: 'Contanos qué tipo de documentación manejás y evaluamos un piloto concreto y controlado.',
      en: 'Tell us what documentation you manage and we will scope a practical, controlled pilot.',
    },
    finalCtaButton: {
      es: 'Evaluar asistente de IA',
      en: 'Evaluate an AI assistant',
    },
    seo: {
      title: {
        es: 'Asistentes de Inteligencia Artificial para Empresas | Vértice Web Studio',
        en: 'Custom Enterprise AI Assistants | Vértice Web Studio',
      },
      description: {
        es: 'Desarrollamos asistentes privados de IA conectados a tus manuales, catálogos y procedimientos internos con citas verificables y control de acceso.',
        en: 'Private AI assistants grounded in your company manuals, catalogs, and SOPs with verifiable source citations and role-based access.',
      },
    },
  },
  {
    id: 'integraciones',
    number: '14',
    categoryId: 'automation',
    slug: { es: 'integraciones', en: 'system-integrations' },
    icon: 'plug',
    name: { es: 'Integraciones entre Sistemas y APIs', en: 'System Integrations & APIs' },
    shortName: { es: 'Integraciones y APIs', en: 'Integrations & APIs' },
    shortDescription: {
      es: 'Conectores técnicos para que tu sitio web, tienda, CRM, planillas, pagos y sistema interno intercambien datos automáticamente.',
      en: 'Technical connectors allowing your website, store, CRM, spreadsheets, payments, and internal systems to sync data.',
    },
    primaryBenefit: {
      es: 'Hacé que tus herramientas actuales hablen entre sí sin reemplazar todo tu ecosistema de software.',
      en: 'Make your existing tools talk to each other without ripping out your software stack.',
    },
    heroTitle: {
      es: 'Conectá tus sistemas para que la información fluya sin cargas duplicadas.',
      en: 'Connect your systems so operational data flows cleanly without double entry.',
    },
    heroSubtitle: {
      es: 'APIs, webhooks, sincronización de pedidos, pagos, CRM, planillas y software empresarial compatible.',
      en: 'APIs, webhooks, order/payment syncing, CRMs, spreadsheets, and compatible business software.',
    },
    heroDescription: {
      es: 'Muchas empresas ya pagan buenas herramientas por separado, pero siguen funcionando como islas desconectadas: la tienda no actualiza el stock del depósito, el formulario no entra al CRM y los pagos no impactan en reportes. Diseñamos integraciones estables y monitoreables.',
      en: 'Many businesses already pay for capable tools that operate as isolated silos: orders do not update inventory, web leads miss the CRM, and payments sit outside reports. We engineer reliable, observable integrations.',
    },
    ctaPrimary: {
      es: 'Evaluar una integración',
      en: 'Evaluate a system integration',
    },
    ctaSecondary: {
      es: 'Ver automatización de procesos',
      en: 'See process automation',
    },
    problems: {
      es: [
        'Tu tienda online, CRM, planillas y administración no se comunican y alguien tiene que exportar e importar CSVs cada semana.',
        'Los datos difieren entre plataformas porque se actualizan en un lugar y se olvidan en el otro.',
        'Compraste una herramienta que promete integración, pero nadie del equipo pudo configurar sus APIs o webhooks correctamente.',
        'Necesitás unir un sistema antiguo o propio con plataformas modernas de pagos, envíos o mensajería.',
      ],
      en: [
        'Your store, CRM, spreadsheets, and accounting sit disconnected, forcing weekly CSV exports and imports.',
        'Records drift out of sync because updates happen in one app and get missed in another.',
        'A tool offers an API or webhooks, yet nobody in-house has time or expertise to wire it reliably.',
        'You need to bridge an internal system with modern payment, shipping, or messaging providers.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Desarrollamos integraciones directas vía API REST/webhooks o servicios intermedios (middleware) que sincronizan datos de forma segura, ordenada y con registro de errores.',
        en: 'We build direct REST API/webhook connectors or clean middleware services that synchronize records securely with full audit and error logs.',
      },
      howItWorks: {
        es: 'Definimos qué sistema es la fuente principal de cada dato, mapeamos campos equivalentes y ejecutamos sincronización en tiempo real (por eventos) o programada por intervalos.',
        en: 'We establish the source of truth for each entity, map data fields cleanly, and run real-time event sync or scheduled batch jobs.',
      },
      processesImproved: {
        es: 'Elimina exportaciones manuales, mantiene coherencia de datos entre sectores y evita errores por información desactualizada.',
        en: 'Removes manual exports, preserves data consistency across teams, and eliminates stale-record mistakes.',
      },
      businessAdaptation: {
        es: 'Evaluamos la documentación técnica de tus plataformas actuales antes de cotizar para confirmar qué integraciones son viables y estables.',
        en: 'We inspect your platforms’ technical API documentation before quoting to verify feasibility and stability.',
      },
      clientInputs: {
        es: 'Listado exacto de las plataformas a conectar, qué datos deben sincronizarse y credenciales o claves de API en modo prueba.',
        en: 'Exact list of systems to link, desired data sync rules, and sandbox API credentials.',
      },
      limitations: {
        es: 'La integración depende de que las plataformas externas ofrezcan API, webhooks o exportación estructurada. Si un software cerrado no permite acceso técnico, lo informamos antes de empezar.',
        en: 'Integrations depend on external platforms offering APIs, webhooks, or structured exports. If a closed legacy tool blocks access, we disclose that upfront.',
      },
    },
    differentiationNote: {
      es: '¿Integraciones o Automatización de Procesos? Las Integraciones resuelven la conexión técnica profunda entre sistemas, bases de datos y APIs (sincronización bidireccional, middleware, mapeo de esquemas). La Automatización se enfoca en encadenar tareas operativas cotidianas de negocio.',
      en: 'Integrations vs. Process Automation: Integrations engineer deep technical bridges between APIs, databases, and schemas; Process Automation focuses on orchestrating everyday operational task chains.',
    },
    features: {
      core: {
        es: [
          'Relevamiento de APIs, webhooks y compatibilidad técnica real',
          'Mapeo limpio de campos y reglas de deduplicación de registros',
          'Manejo de reintentos automáticos ante caídas momentáneas de terceros',
          'Logs claros de sincronización y alertas ante fallos de autenticación o formato',
          'Pruebas completas en entorno sandbox antes de conectar producción',
        ],
        en: [
          'Technical audit of APIs, webhooks, and rate limits',
          'Clean schema mapping and duplicate-prevention rules',
          'Automatic retries when third-party services experience brief outages',
          'Clear sync logs and alerts for auth or payload errors',
          'End-to-end sandbox testing before touching production data',
        ],
      },
      optional: {
        es: [
          'Panel liviano de monitoreo para revisar estados de sincronización',
          'Transformación y normalización de datos entre formatos distintos (JSON, XML, CSV)',
          'Sincronización bidireccional con resolución de conflictos acordada',
        ],
        en: [
          'Lightweight monitoring view to inspect sync health',
          'Data transformation across formats (JSON, XML, CSV)',
          'Two-way synchronization with defined conflict rules',
        ],
      },
      integrations: {
        es: [
          'Pasarelas de pago (Mercado Pago, Stripe) hacia sistemas internos o CRM',
          'Tiendas online hacia inventario, logística o facturación compatible',
          'Google Workspace, Airtable, Notion, HubSpot, Pipedrive o bases SQL',
        ],
        en: [
          'Payment gateways (Mercado Pago, Stripe) into internal apps or CRM',
          'E-commerce stores into inventory, shipping, or compatible billing',
          'Google Workspace, Airtable, Notion, HubSpot, Pipedrive, or SQL databases',
        ],
      },
      externalRequirements: {
        es: [
          'Planes activos que habiliten acceso a API en las plataformas involucradas',
          'Credenciales seguras (nunca compartidas en texto plano en código público)',
        ],
        en: [
          'Active software plans that include API access on connected platforms',
          'Secure credentials stored strictly in server-side environment variables',
        ],
      },
    },
    demoType: 'integraciones',
    demoCaption: {
      es: 'Diagrama interactivo de conexiones entre Sitio Web, Pasarela de Pagos, CRM, Planillas y Sistema Interno.',
      en: 'Interactive hub diagram toggling live data bridges across Web, Payments, CRM, Sheets, and Internal System.',
    },
    useCases: [
      {
        sector: { es: 'Comercios con tienda online y sistema de stock físico', en: 'Retailers running both online stores and physical stock' },
        application: {
          es: 'Sincronización de pedidos y actualización de existencias entre la tienda y el control interno.',
          en: 'Syncing online orders and inventory updates with internal stock control.',
        },
      },
      {
        sector: { es: 'Empresas con múltiples canales de captación de clientes', en: 'Businesses with multiple lead channels' },
        application: {
          es: 'Unificación automática de formularios web, campañas y pagos en un solo CRM y planilla gerencial.',
          en: 'Routing website forms, ads, and payments into one unified CRM and reporting sheet.',
        },
      },
      {
        sector: { es: 'Empresas con software propio que necesitan servicios externos', en: 'Companies extending custom internal software' },
        application: {
          es: 'Conexión segura con envío de correos transaccionales, generación de links de pago o almacenamiento cloud.',
          en: 'Connecting internal tools with transactional email, payment links, or cloud storage.',
        },
      },
    ],
    benefits: {
      es: [
        'Aprovechás la inversión en las herramientas que ya usás en lugar de reemplazarlas.',
        'Datos consistentes entre áreas sin tareas manuales de exportación/importación.',
        'Menor margen de error humano en pedidos, cobros y registros clave.',
        'Integraciones documentadas y con trazabilidad ante cualquier contingencia.',
      ],
      en: [
        'Maximize existing software investments instead of replacing working tools.',
        'Consistent cross-team records without manual CSV exports.',
        'Lower human error across orders, payments, and customer data.',
        'Documented, observable connectors ready for troubleshooting.',
      ],
    },
    workflow: [
      {
        title: { es: 'Factibilidad técnica de APIs', en: 'API feasibility review' },
        description: { es: 'Verificamos documentación, límites y permisos de cada sistema.', en: 'We verify API docs, rate limits, and permissions on each platform.' },
      },
      {
        title: { es: 'Mapeo de datos y reglas', en: 'Data & sync mapping' },
        description: { es: 'Acordamos qué datos viajan, en qué sentido y cómo se evitan duplicados.', en: 'We define field mappings, direction, and deduplication logic.' },
      },
      {
        title: { es: 'Desarrollo y pruebas en sandbox', en: 'Build & sandbox QA' },
        description: { es: 'Validamos envíos reales de prueba, errores simulados y reintentos.', en: 'We test payloads, simulated outages, and retry logic.' },
      },
      {
        title: { es: 'Puesta en producción y monitoreo', en: 'Production rollout & logs' },
        description: { es: 'Activamos la sincronización con alertas y seguimiento inicial.', en: 'We activate live sync with monitoring alerts.' },
      },
    ],
    pricingModel: 'custom-diagnosis',
    investmentNote: {
      es: 'El presupuesto depende del número de sistemas a conectar, la calidad de sus APIs y si requiere sincronización en una vía o bidireccional.',
      en: 'Budget depends on how many systems are linked, API maturity, and one-way vs. two-way sync complexity.',
    },
    faq: [
      {
        question: { es: '¿Pueden integrar cualquier software que use mi empresa?', en: 'Can you integrate any software our company uses?' },
        answer: {
          es: 'Siempre que el software disponga de API, webhooks o acceso controlado a base de datos/exportaciones. Lo validamos antes de presupuestar para no prometer imposibles.',
          en: 'Whenever the software exposes an API, webhooks, or structured data access. We verify feasibility before quoting.',
        },
      },
      {
        question: { es: '¿Qué ocurre si un proveedor actualiza su API en el futuro?', en: 'What happens if a third-party provider updates its API later?' },
        answer: {
          es: 'Escribimos conectores limpios y desacoplados para que cualquier adaptación futura sea rápida, y notificamos errores si cambia una respuesta externa.',
          en: 'We write decoupled connectors so future adjustments are isolated and fast, backed by error alerting.',
        },
      },
      {
        question: { es: '¿Es seguro conectar datos comerciales entre plataformas?', en: 'Is syncing business data between systems secure?' },
        answer: {
          es: 'Sí. Utilizamos cifrado HTTPS, tokens con permisos mínimos necesarios almacenados solo en servidor y nunca exponemos claves en el navegador.',
          en: 'Yes. We use HTTPS encryption, least-privilege tokens stored strictly server-side, and never expose secrets in client code.',
        },
      },
      {
        question: { es: '¿También integran pasarelas de pago con sistemas propios?', en: 'Do you also connect payment gateways to custom internal tools?' },
        answer: {
          es: 'Sí. Implementamos webhooks de confirmación real de pago (Mercado Pago, Stripe) para actualizar pedidos, accesos o estados administrativos automáticamente.',
          en: 'Yes. We wire verified payment webhooks (Mercado Pago, Stripe) to update order statuses or access automatically.',
        },
      },
    ],
    relatedServices: ['automatizacion-procesos', 'sistemas-gestion', 'ecommerce', 'crm'],
    finalCtaTitle: {
      es: '¿Tenés herramientas valiosas que hoy no se comunican entre sí?',
      en: 'Using strong tools that still do not talk to each other?',
    },
    finalCtaDescription: {
      es: 'Decinos qué sistemas querés conectar y evaluamos la viabilidad técnica y el alcance exacto.',
      en: 'Tell us which platforms need to connect and we will evaluate feasibility and exact scope.',
    },
    finalCtaButton: {
      es: 'Evaluar una integración',
      en: 'Evaluate an integration',
    },
    seo: {
      title: {
        es: 'Integraciones entre Sistemas y APIs a Medida | Vértice Web Studio',
        en: 'Custom System & API Integrations | Vértice Web Studio',
      },
      description: {
        es: 'Conectamos sitios web, tiendas online, pasarelas de pago, CRM, planillas y software empresarial mediante APIs y webhooks confiables.',
        en: 'We connect websites, online stores, payment gateways, CRMs, spreadsheets, and internal software through reliable APIs and webhooks.',
      },
    },
  },
  {
    id: 'procesamiento-documental',
    number: '15',
    categoryId: 'automation',
    slug: { es: 'procesamiento-documental', en: 'document-processing' },
    icon: 'file-scan',
    name: { es: 'Procesamiento Inteligente de Documentos', en: 'Intelligent Document Processing' },
    shortName: { es: 'Procesamiento Documental', en: 'Document Processing' },
    shortDescription: {
      es: 'Extracción automatizada de datos desde facturas, remitos, PDFs o formularios escaneados para cargarlos sin tipeo manual.',
      en: 'Automated extraction of key fields from invoices, delivery notes, PDFs, or scanned forms without manual retyping.',
    },
    primaryBenefit: {
      es: 'Convertí documentos PDF o imágenes repetitivas en datos estructurados listos para validar y exportar.',
      en: 'Turn repetitive PDFs or scans into structured, review-ready data tables automatically.',
    },
    heroTitle: {
      es: 'Convertí facturas, remitos y PDFs en datos estructurados sin tipearlos uno por uno.',
      en: 'Turn invoices, delivery notes, and PDFs into structured data without manual typing.',
    },
    heroSubtitle: {
      es: 'Lectura asistida con OCR e IA, extracción de campos clave y pantalla de revisión humana rápida.',
      en: 'OCR + AI extraction of key fields paired with a fast human verification screen.',
    },
    heroDescription: {
      es: 'Pasar a mano datos de comprobantes de proveedores, órdenes de compra, remitos o planillas en PDF consume horas administrativas y genera errores de carga. Implementamos flujos de extracción inteligente con validación humana previa antes de guardar o exportar.',
      en: 'Manually keying supplier invoices, purchase orders, delivery slips, or PDF forms drains admin hours and introduces typos. We build smart extraction pipelines with quick human sign-off before exporting.',
    },
    ctaPrimary: {
      es: 'Evaluar procesamiento de documentos',
      en: 'Evaluate document processing',
    },
    ctaSecondary: {
      es: 'Comparar con gestión documental',
      en: 'Compare with document management',
    },
    problems: {
      es: [
        'Tu equipo administrativo pasa horas tipeando fechas, importes, CUIT o ítems desde facturas y remitos en PDF.',
        'Los proveedores envían comprobantes con distintos diseños, lo que impide usar reglas fijas simples.',
        'Los errores de carga manual en números o vencimientos obligan a revisar planillas hacia atrás.',
        'Se acumulan documentos sin registrar en momentos de cierre mensual o picos de operación.',
      ],
      en: [
        'Admin staff spend hours retyping dates, totals, tax IDs, or line items from PDF invoices and slips.',
        'Every supplier uses a different layout, breaking rigid template parsers.',
        'Manual typos in totals or due dates trigger slow reconciliation later.',
        'Unprocessed documents pile up during month-end closings or busy weeks.',
      ],
    },
    solution: {
      whatWeBuild: {
        es: 'Creamos un flujo donde subís o reenviás documentos (PDF o foto), el sistema extrae automáticamente los campos definidos (emisor, fecha, número, montos, ítems o vencimientos) y presenta una vista de verificación rápida para aprobar y exportar.',
        en: 'We build a pipeline where uploaded or forwarded files (PDF/image) are automatically parsed into structured fields (vendor, date, number, totals, line items) and presented for quick review and export.',
      },
      howItWorks: {
        es: 'El archivo entra por carga web, carpeta compartida o correo; el motor de extracción devuelve un registro estructurado, marca cualquier campo dudoso para revisión humana y, al confirmarse, lo envía a tu planilla o sistema.',
        en: 'Files arrive via upload, folder, or email; the parser outputs structured fields, flags low-confidence values for human check, and exports approved records to your sheet or system.',
      },
      processesImproved: {
        es: 'Acelera la carga administrativa de comprobantes y estandariza los datos antes de pasarlos a gestión o contabilidad.',
        en: 'Speeds up document intake and standardizes records before passing them to operations or accounting.',
      },
      businessAdaptation: {
        es: 'Configuramos exactamente los campos que tu negocio necesita extraer (comprobantes, remitos logísticos, fichas técnicas, certificados o formularios).',
        en: 'We configure the exact target schema for your document types (invoices, shipping notes, certificates, or intake forms).',
      },
      clientInputs: {
        es: 'Entre 10 y 20 documentos de ejemplo reales (pueden estar anonimizados) y el listado exacto de campos que necesitás obtener.',
        en: '10–20 representative sample documents (anonymized if preferred) and the exact output fields required.',
      },
      limitations: {
        es: 'En fotos muy borrosas o manuscritos ilegibles ningún OCR es infalible; por eso incluimos siempre revisión humana asistida en lugar de prometer 100% de automatización ciega.',
        en: 'No OCR is infallible on blurry photos or illegible handwriting—which is why we always include fast human verification rather than promising blind 100% automation.',
      },
    },
    differentiationNote: {
      es: '¿Procesamiento Documental o Gestión Documental? El Procesamiento Documental extrae datos de adentro de los archivos (leer una factura y sacar sus montos a una tabla). La Gestión Documental organiza, clasifica, busca y controla los archivos completos (carpetas, versiones, accesos y vencimientos).',
      en: 'Document Processing vs. Document Management: Processing extracts structured data from inside files (reading invoice fields into a table); Management stores, categorizes, searches, and governs full documents.',
    },
    features: {
      core: {
        es: [
          'Carga de PDFs e imágenes (individual o por lotes) con extracción automática de campos',
          'Esquema de salida a medida (emisor, comprobante, fechas, totales, ítems o datos técnicos)',
          'Pantalla de validación humana rápida comparando documento vs. datos extraídos',
          'Detección de posibles duplicados o campos faltantes',
          'Exportación ordenada a Excel/CSV, Google Sheets o vía API a tu sistema',
        ],
        en: [
          'Single or batch PDF/image upload with automated field extraction',
          'Custom output schema (vendor, document ID, dates, totals, items, or technical specs)',
          'Side-by-side human verification screen comparing source file and extracted data',
          'Duplicate detection and missing-field alerts',
          'Clean export to Excel/CSV, Google Sheets, or API push into your system',
        ],
      },
      optional: {
        es: [
          'Recepción automática desde una casilla de correo dedicada o carpeta de Drive',
          'Clasificación automática por tipo de documento (factura, remito, certificado, orden)',
          'Integración directa con módulo de Gestión Documental o Control de Vencimientos',
        ],
        en: [
          'Automated intake from a dedicated email inbox or Drive folder',
          'Automatic document-type classification (invoice, delivery note, certificate, PO)',
          'Direct integration into Document Management or Expiration Control',
        ],
      },
      integrations: {
        es: [
          'Google Sheets, Excel, sistemas de gestión internos o webhooks',
          'APIs de OCR y modelos multimodales configurados con criterio de costo/precisión',
        ],
        en: [
          'Google Sheets, Excel, internal management systems, or webhooks',
          'OCR and multimodal AI APIs tuned for accuracy and predictable cost',
        ],
      },
      externalRequirements: {
        es: [
          'Cuenta de API del servicio de OCR/IA elegido (costo por volumen procesado)',
          'Muestras reales de documentos para calibrar y medir precisión antes de producción',
        ],
        en: [
          'API account for the selected OCR/AI provider (usage-based billing)',
          'Sample documents to calibrate and verify accuracy before production rollout',
        ],
      },
    },
    demoType: 'procesamiento-documental',
    demoCaption: {
      es: 'Simulador interactivo: seleccioná un comprobante ficticio y mirá cómo se estructura en campos y tabla lista para exportar.',
      en: 'Interactive parser demo: select a sample fictitious document and inspect extracted structured fields locally.',
    },
    useCases: [
      {
        sector: { es: 'Administración de pymes y estudios contables', en: 'SME finance teams & accounting practices' },
        application: {
          es: 'Extracción rápida de datos clave de facturas y recibos de proveedores hacia planillas de control.',
          en: 'Fast extraction of supplier invoice headers and totals into structured control sheets.',
        },
      },
      {
        sector: { es: 'Logística, transporte y depósitos', en: 'Logistics, freight & warehousing' },
        application: {
          es: 'Digitalización de remitos y órdenes de entrega para registrar recepciones sin tipear todo.',
          en: 'Capturing delivery notes and dispatch slips without manual retyping.',
        },
      },
      {
        sector: { es: 'Compras, seguros y áreas de cumplimiento', en: 'Procurement, insurance & compliance teams' },
        application: {
          es: 'Lectura de certificados, pólizas o presupuestos para cargar fechas de vigencia y condiciones.',
          en: 'Reading certificates, policies, or vendor quotes to log expiration dates and terms.',
        },
      },
    ],
    benefits: {
      es: [
        'Reducción marcada del tiempo administrativo dedicado a tipear documentos repetitivos.',
        'Datos más homogéneos y listos para analizar o pasar a otro sistema.',
        'Control humano rápido antes de confirmar, evitando cargar errores silenciosos.',
        'Escalable según volumen mensual sin sumar carga administrativa proporcional.',
      ],
      en: [
        'Significant cut in manual admin time spent retyping routine documents.',
        'Cleaner, consistent structured records ready for downstream systems.',
        'Fast human review step preventing silent data errors.',
        'Scales cleanly with monthly document volume.',
      ],
    },
    workflow: [
      {
        title: { es: 'Prueba sobre muestras reales', en: 'Sample document benchmark' },
        description: { es: 'Analizamos tus formatos reales para medir viabilidad y campos clave.', en: 'We test representative samples to validate extraction reliability.' },
      },
      {
        title: { es: 'Diseño del esquema y vista de validación', en: 'Schema & review UI design' },
        description: { es: 'Definimos exactamente qué datos se extraen y cómo los revisa tu equipo.', en: 'We define exact output fields and the human sign-off screen.' },
      },
      {
        title: { es: 'Desarrollo del flujo y exportación', en: 'Pipeline & export build' },
        description: { es: 'Conectamos recepción de archivos, extracción y destino final.', en: 'We wire file intake, parsing, and target exports.' },
      },
      {
        title: { es: 'Ajuste con operación real', en: 'Live calibration' },
        description: { es: 'Refinamos casos particulares de proveedores durante las primeras semanas.', en: 'We fine-tune edge-case layouts during initial real use.' },
      },
    ],
    pricingModel: 'custom-diagnosis',
    investmentNote: {
      es: 'Presupuestamos según la variedad de tipos de documentos, campos a extraer y destino de integración. Evaluamos muestras reales antes de proponer alcance.',
      en: 'Quoted based on document variety, extraction schema, and target destination—scoped after inspecting sample files.',
    },
    faq: [
      {
        question: { es: '¿Funciona si cada proveedor manda la factura con un formato diferente?', en: 'Does it work if every vendor uses a different invoice template?' },
        answer: {
          es: 'Sí. A diferencia de los sistemas antiguos basados en coordenadas fijas, la extracción inteligente interpreta la estructura del documento aunque cambie el diseño.',
          en: 'Yes. Unlike legacy fixed-coordinate templates, intelligent parsing interprets document meaning across differing layouts.',
        },
      },
      {
        question: { es: '¿Qué pasa si un escaneo llega borroso o cortado?', en: 'What happens if a scan is blurry or cropped?' },
        answer: {
          es: 'El flujo marca el campo dudoso para que un operador lo corrija en segundos en la pantalla de validación antes de exportar.',
          en: 'Uncertain fields are flagged so an operator can verify or correct them in seconds before exporting.',
        },
      },
      {
        question: { es: '¿A dónde se pueden enviar los datos ya extraídos?', en: 'Where can extracted data be exported?' },
        answer: {
          es: 'A Excel/CSV, Google Sheets, una base de datos propia o directamente a tu sistema de gestión mediante API.',
          en: 'To Excel/CSV, Google Sheets, a custom database, or directly into your management system via API.',
        },
      },
      {
        question: { es: '¿Podemos hacer una prueba acotada antes de implementarlo en toda el área?', en: 'Can we run a small pilot before rolling it out broadly?' },
        answer: {
          es: 'Sí, es la mejor forma de encararlo: validamos un tipo de documento principal primero y luego ampliamos.',
          en: 'Yes—starting with one primary document type is the best way to prove accuracy before expanding.',
        },
      },
    ],
    relatedServices: ['gestion-documental', 'control-vencimientos', 'automatizacion-procesos', 'asistentes-ia'],
    finalCtaTitle: {
      es: '¿Querés dejar de cargar a mano comprobantes, remitos o planillas en PDF?',
      en: 'Ready to stop manually retyping PDF invoices, slips, or forms?',
    },
    finalCtaDescription: {
      es: 'Contanos qué documentos procesás hoy y qué volumen mensual manejás para evaluar un piloto concreto.',
      en: 'Tell us which documents you process and your monthly volume so we can scope a focused pilot.',
    },
    finalCtaButton: {
      es: 'Evaluar procesamiento documental',
      en: 'Evaluate document processing',
    },
    seo: {
      title: {
        es: 'Procesamiento Inteligente de Documentos con IA y OCR | Vértice Web Studio',
        en: 'Intelligent Document Processing (OCR & AI) | Vértice Web Studio',
      },
      description: {
        es: 'Extraemos datos estructurados desde facturas, remitos, PDFs y formularios con validación humana rápida y exportación a planillas o sistemas.',
        en: 'Automated extraction of structured fields from invoices, delivery notes, PDFs, and forms with human verification and clean exports.',
      },
    },
  },
];
