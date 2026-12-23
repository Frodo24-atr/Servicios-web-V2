import { Language, MethodologyStep } from '../types';

export function getMethodologySteps(lang: Language): MethodologyStep[] {
  if (lang === 'en') {
    return [
      {
        id: 'initial-consultation',
        number: '01',
        title: 'Initial Consultation',
        shortDescription: 'We listen to your goals, context, and current bottlenecks.',
        details:
          'A direct conversation to understand your business model, what you need to solve first, and whether a website, custom system, automation, or digitalization stage makes the most sense.',
        deliverable: 'Clear problem framing and initial direction',
      },
      {
        id: 'discovery-diagnosis',
        number: '02',
        title: 'Discovery & Diagnosis',
        shortDescription: 'We map processes, technical constraints, and integrations.',
        details:
          'We review existing tools, content, operational flows, and user roles so decisions are grounded in how your business actually works before writing code.',
        deliverable: 'Functional requirements & technical criteria',
      },
      {
        id: 'proposal-planning',
        number: '03',
        title: 'Proposal & Planning',
        shortDescription: 'Scope, milestones, estimate, and commercial terms in writing.',
        details:
          'You receive a structured proposal detailing deliverables, stages, estimated timeline, and tailored payment/support terms agreed specifically for your project.',
        deliverable: 'Formal scope document & work schedule',
      },
      {
        id: 'design-development',
        number: '04',
        title: 'Design & Development',
        shortDescription: 'Iterative interface design and clean software engineering.',
        details:
          'We design and build in structured stages with preview checkpoints so you can review real progress early and validate functional details without surprises.',
        deliverable: 'Working preview builds at each milestone',
      },
      {
        id: 'testing-validation',
        number: '05',
        title: 'Testing & Validation',
        shortDescription: 'Joint verification across devices, forms, and workflows.',
        details:
          'Before going live, we verify mobile responsiveness, accessibility, loading behavior, forms, integrations, and operational edge cases together with you.',
        deliverable: 'Validated release candidate approved by you',
      },
      {
        id: 'delivery-support',
        number: '06',
        title: 'Delivery & Support',
        shortDescription: 'Production launch, handover, and optional ongoing evolution.',
        details:
          'We publish on your infrastructure, hand over credentials and documentation, and define optional maintenance or future phases if your operation keeps growing.',
        deliverable: 'Live deployment, handover & optional support plan',
      },
    ];
  }

  return [
    {
      id: 'consulta-inicial',
      number: '01',
      title: 'Consulta inicial',
      shortDescription: 'Escuchamos tu situación actual, objetivos y prioridades reales.',
      details:
        'Mantenemos una primera conversación sin tecnicismos innecesarios para entender tu negocio, identificar qué traba querés resolver primero y validar si somos el equipo adecuado para encararlo.',
      deliverable: 'Encuadre claro del objetivo y viabilidad inicial',
    },
    {
      id: 'relevamiento-diagnostico',
      number: '02',
      title: 'Relevamiento y diagnóstico',
      shortDescription: 'Analizamos procesos, herramientas actuales e integraciones.',
      details:
        'Relevamos flujos de trabajo, contenidos, roles de usuario y sistemas existentes para definir la solución técnica adecuada antes de escribir una línea de código.',
      deliverable: 'Definición funcional y criterios técnicos del proyecto',
    },
    {
      id: 'propuesta-planificacion',
      number: '03',
      title: 'Propuesta y planificación',
      shortDescription: 'Alcance detallado, etapas, plazos y condiciones por escrito.',
      details:
        'Presentamos una propuesta transparente con entregables concretos, cronograma estimado, presupuesto formal y modalidades de pago y soporte acordadas según el proyecto.',
      deliverable: 'Propuesta técnica-comercial y plan de etapas',
    },
    {
      id: 'diseno-desarrollo',
      number: '04',
      title: 'Diseño y desarrollo',
      shortDescription: 'Construcción iterativa con avances visibles y validaciones.',
      details:
        'Diseñamos la experiencia y desarrollamos la arquitectura con entregas parciales revisables para que puedas validar decisiones sobre piezas reales durante el proceso.',
      deliverable: 'Avances funcionales en entorno de pruebas',
    },
    {
      id: 'pruebas-validacion',
      number: '05',
      title: 'Pruebas y validación',
      shortDescription: 'Control integral en móviles, formularios, flujos y rendimiento.',
      details:
        'Verificamos compatibilidad responsive, accesibilidad, formularios, integraciones y escenarios operativos junto a vos antes de pasar a producción.',
      deliverable: 'Versión validada y aprobada para lanzamiento',
    },
    {
      id: 'entrega-soporte',
      number: '06',
      title: 'Entrega y soporte',
      shortDescription: 'Publicación en producción, traspaso y evolución opcional.',
      details:
        'Realizamos la puesta en marcha, entregamos accesos y documentación esencial, y dejamos abierta la opción de mantenimiento o nuevas fases a medida que tu negocio evolucione.',
      deliverable: 'Solución publicada, accesos y esquema de soporte acordado',
    },
  ];
}
