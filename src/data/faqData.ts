import { FaqItem, Language } from '../types';

/**
 * 10 temas requeridos en FAQ.
 * Nota editorial: Las respuestas relacionadas con formas de pago, soporte post-entrega
 * y mantenimiento están redactadas como políticas transparentes y editables, indicando
 * que las condiciones definitivas se acuerdan por proyecto en la propuesta formal.
 */
export function getFaqItems(lang: Language): FaqItem[] {
  if (lang === 'en') {
    return [
      {
        id: 'timelines',
        topic: 'Timelines',
        question: 'How long does it take to develop a website, system, or automation?',
        answer:
          'Timelines depend directly on scope, integrations, and content readiness. Focused websites are typically delivered faster, while custom management systems, automations, or digitalization phases are planned in staged milestones. You always receive an estimated schedule in the formal proposal before starting.',
      },
      {
        id: 'budgets',
        topic: 'Budgets',
        question: 'How are budgets calculated?',
        answer:
          'For web development and e-commerce, our interactive calculator provides an indicative USD reference. For custom systems, AI automations, and business digitalization, we prepare a tailored quote after an initial discovery session so pricing reflects actual technical scope without hidden surprises.',
      },
      {
        id: 'payment-methods',
        topic: 'Payment terms',
        question: 'What payment methods and schedules do you work with?',
        answer:
          'Payment methods (bank transfer or agreed local/international options) and installment schedules are defined per project based on scope and duration, and documented clearly in the formal proposal prior to kickoff.',
        isFlexiblePolicy: true,
      },
      {
        id: 'maintenance',
        topic: 'Maintenance',
        question: 'Is ongoing maintenance mandatory after launch?',
        answer:
          'No. You are not locked into a mandatory monthly fee to keep your site or system online. If you want regular updates, technical monitoring, or continuous improvements, we can agree on an optional maintenance plan or on-demand support scheme.',
        isFlexiblePolicy: true,
      },
      {
        id: 'hosting',
        topic: 'Hosting',
        question: 'How is hosting handled for websites and systems?',
        answer:
          'We advise you on the best infrastructure for your project (such as Vercel, managed cloud servers, or dedicated databases) and help set it up under accounts owned by your business so you retain full administrative control.',
      },
      {
        id: 'domain',
        topic: 'Domain',
        question: 'Who owns the domain name, and do you help configure it?',
        answer:
          'The domain should always be registered in the client’s name—we never hold client domains hostage. If you do not have one yet, we guide you through purchasing it and handle DNS records and SSL security configuration.',
      },
      {
        id: 'support',
        topic: 'Support',
        question: 'What kind of support is included after delivery?',
        answer:
          'Every project includes launch accompaniment and handover guidance. The exact post-launch support window, response terms, and scope of adjustments are agreed in writing within each project’s proposal according to its complexity.',
        isFlexiblePolicy: true,
      },
      {
        id: 'code-ownership',
        topic: 'Code ownership',
        question: 'Will I own the source code of my custom project?',
        answer:
          'Yes. Upon project completion and settlement under the agreed commercial terms, your business receives access to the custom source code repository and project assets without vendor lock-in.',
      },
      {
        id: 'custom-development',
        topic: 'Custom development',
        question: 'Why choose custom development instead of a generic template?',
        answer:
          'Templates work for very basic use cases, but quickly create friction when you need specific commercial flows, speed, integrations, or internal operational rules. Custom engineering lets us build only what your business needs and extend it cleanly over time.',
      },
      {
        id: 'automations',
        topic: 'Automations & AI',
        question: 'What processes can be automated, and how do you approach AI?',
        answer:
          'Common candidates include inquiry intake, syncing forms with CRM or spreadsheets, internal alerts, document tracking, and AI assistants grounded in your business rules. We first audit whether automation will genuinely save time or reduce errors before recommending any implementation.',
      },
    ];
  }

  return [
    {
      id: 'tiempos',
      topic: 'Tiempos de desarrollo',
      question: '¿Cuánto tiempo lleva desarrollar una web, un sistema o una automatización?',
      answer:
        'El plazo depende del alcance técnico, la cantidad de integraciones y la disponibilidad de contenidos. Un sitio web acotado suele requerir menos semanas, mientras que sistemas a medida, automatizaciones o procesos de digitalización se planifican por etapas. Siempre definimos un cronograma estimado por escrito antes de comenzar.',
    },
    {
      id: 'presupuestos',
      topic: 'Presupuestos',
      question: '¿Cómo se calculan los presupuestos?',
      answer:
        'Para desarrollo web y e-commerce podés usar nuestro cotizador interactivo como referencia orientativa en USD. Para sistemas a medida, automatizaciones con IA o digitalización empresarial, realizamos un relevamiento previo y armamos un presupuesto formal según el alcance real de cada proyecto.',
    },
    {
      id: 'formas-de-pago',
      topic: 'Formas de pago',
      question: '¿Con qué modalidades y medios de pago trabajan?',
      answer:
        'Las modalidades de pago (por etapas o hitos) y los medios disponibles (transferencia local o alternativas acordadas para el exterior) se definen según el tipo y duración de cada proyecto, quedando especificados con claridad en la propuesta comercial previa al inicio.',
      isFlexiblePolicy: true,
    },
    {
      id: 'mantenimiento',
      topic: 'Mantenimiento',
      question: '¿Es obligatorio contratar mantenimiento mensual?',
      answer:
        'No. No exigimos abonos mensuales forzosos para que tu sitio o herramienta siga funcionando. Si deseás actualizaciones periódicas, monitoreo técnico o evolución continua, podemos acordar un esquema de mantenimiento opcional adaptado a tus necesidades.',
      isFlexiblePolicy: true,
    },
    {
      id: 'hosting',
      topic: 'Hosting',
      question: '¿Cómo se gestiona el hosting o la infraestructura en la nube?',
      answer:
        'Te asesoramos sobre la infraestructura más conveniente según el proyecto (por ejemplo, Vercel o servidores cloud gestionados) y realizamos la configuración técnica procurando que las cuentas queden a nombre de tu negocio para que mantengas control total.',
    },
    {
      id: 'dominio',
      topic: 'Dominio',
      question: '¿A nombre de quién queda el dominio y quién lo configura?',
      answer:
        'El dominio siempre pertenece al cliente; nunca retenemos dominios a nombre de la agencia. Si todavía no tenés dominio propio, te orientamos en la compra y nos encargamos de la configuración DNS y del certificado SSL para que opere con seguridad.',
    },
    {
      id: 'soporte',
      topic: 'Soporte',
      question: '¿Qué soporte incluye el proyecto después de la entrega?',
      answer:
        'Todos los proyectos incluyen acompañamiento en la puesta en marcha y traspaso operativo. El alcance y período específico de soporte o cobertura de ajustes post-lanzamiento se acuerdan por escrito en la propuesta de cada proyecto según su complejidad.',
      isFlexiblePolicy: true,
    },
    {
      id: 'propiedad-codigo',
      topic: 'Propiedad del código',
      question: '¿El código fuente del desarrollo queda a mi nombre?',
      answer:
        'Sí. Una vez finalizado el proyecto y cumplidas las condiciones acordadas en la propuesta, el cliente recibe acceso al repositorio y a los archivos de su solución a medida, sin quedar atado a un proveedor único.',
    },
    {
      id: 'desarrollo-medida',
      topic: 'Desarrollo a medida',
      question: '¿Cuál es la diferencia entre un desarrollo a medida y una plantilla genérica?',
      answer:
        'Las plantillas cerradas suelen volverse rígidas cuando tu negocio necesita flujos propios, integraciones específicas, mejor rendimiento o escalabilidad. El desarrollo a medida permite construir exactamente lo que necesitás hoy con una base preparada para crecer mañana.',
    },
    {
      id: 'automatizaciones',
      topic: 'Automatizaciones e IA',
      question: '¿Qué tareas conviene automatizar y cómo aplican inteligencia artificial?',
      answer:
        'Suelen aportar mayor valor la recepción y derivación de consultas, la sincronización entre formularios/CRM/planillas, alertas de vencimientos, gestión documental y asistentes con IA entrenados con información del negocio. Antes de proponer tecnología, evaluamos si realmente ahorra tiempo o reduce errores en tu operación.',
    },
  ];
}
