import { Language } from '../types';

export const translations = {
  es: {
    // SEO
    seo_title: 'Vértice Web Studio — Desarrollo Web, Sistemas y Automatización',
    seo_description:
      'Agencia de desarrollo web, sistemas a medida, automatización con IA y digitalización empresarial para emprendedores, profesionales y pymes.',

    // Accessibility & Navigation
    skip_to_content: 'Saltar al contenido principal',
    nav_services: 'Servicios',
    nav_portfolio: 'Portfolio',
    nav_methodology: 'Metodología',
    nav_calculator: 'Cotizador',
    nav_faq: 'FAQ',
    nav_contact: 'Contacto',
    nav_cta: 'Solicitar consulta',
    nav_open_menu: 'Abrir menú de navegación',
    nav_close_menu: 'Cerrar menú de navegación',
    theme_to_light: 'Cambiar a modo claro',
    theme_to_dark: 'Cambiar a modo oscuro',
    lang_switcher_label: 'Selector de idioma',

    // Hero
    hero_kicker: 'Vértice Web Studio · Argentina y Latinoamérica',
    hero_h1: 'Tecnología a medida para digitalizar, automatizar y hacer crecer tu negocio.',
    hero_value_prop:
      'Somos una agencia de desarrollo web y soluciones digitales para emprendedores, profesionales y pymes. Diseñamos sitios web, sistemas de gestión, automatizaciones con IA y herramientas internas enfocadas en resolver cuellos de botella reales.',
    hero_cta_primary: 'Solicitar una consulta',
    hero_cta_secondary: 'Explorar soluciones',
    hero_pillar_1_title: 'Desarrollo a medida',
    hero_pillar_1_desc: 'Arquitectura propia sin plantillas rígidas.',
    hero_pillar_2_title: 'Diagnóstico previo',
    hero_pillar_2_desc: 'Alcance técnico y presupuesto claro antes de empezar.',
    hero_pillar_3_title: 'Cobertura regional',
    hero_pillar_3_desc: 'Trabajo remoto para Argentina, LatAm y exterior.',
    hero_canvas_eyebrow: 'Arquitectura de soluciones integrales',
    hero_canvas_cta: 'Ver detalle del área',

    // Services
    services_kicker: 'Áreas de servicio · Soluciones a medida',
    services_headline: 'Cuatro áreas tecnológicas integradas para la etapa actual de tu negocio.',
    services_subhead:
      'Desarrollamos cada solución según la operación real de tu empresa, con base modular pensada para escalar hacia nuevas herramientas.',
    services_note_custom:
      'Actualmente trabajamos bajo modalidad de proyectos y servicios a medida, sin comercializar productos cerrados prearmados.',
    services_problem_label: 'Problema que resuelve',
    services_benefits_label: 'Beneficios concretos',
    services_examples_label: 'Ejemplos de aplicación',
    services_cta_calculator: 'Estimar en cotizador web',
    services_comparison_show: 'Ver comparativa orientativa de formatos web',
    services_comparison_hide: 'Ocultar comparativa de formatos web',
    services_table_feature: 'Aspecto',

    // Portfolio
    portfolio_kicker: 'Portfolio · Transparencia de alcance',
    portfolio_headline: 'Trabajos reales y demostraciones técnicas del estudio.',
    portfolio_subhead:
      'Separamos de forma explícita los proyectos implementados para clientes reales de los prototipos conceptuales desarrollados por Vértice para mostrar arquitectura e interfaz.',
    portfolio_filter_all: 'Todos',
    portfolio_filter_real: 'Trabajos reales',
    portfolio_filter_conceptual: 'Conceptuales / Demos',
    portfolio_real_heading: 'Trabajos reales',
    portfolio_real_desc: 'Proyectos implementados para clientes reales.',
    portfolio_conceptual_heading: 'Proyectos conceptuales y demos técnicas',
    portfolio_conceptual_disclaimer:
      'Los siguientes proyectos son demostraciones funcionales creadas por Vértice Web Studio para exhibir criterios de diseño, estructura e interactividad en distintos rubros. No corresponden a clientes contratados.',
    portfolio_badge_real: 'Proyecto real',
    portfolio_badge_conceptual: 'Conceptual / Demo',
    portfolio_btn_inspect: 'Ver ficha técnica',
    portfolio_btn_visit: 'Abrir sitio',
    portfolio_modal_close: 'Cerrar ficha del proyecto',
    portfolio_modal_context: 'Contexto y objetivo',
    portfolio_modal_implementation: 'Qué se implementó',
    portfolio_modal_stack: 'Tecnologías y enfoque',
    portfolio_modal_cta: 'Consultar por una solución similar',
    portfolio_modal_conceptual_note:
      'Proyecto conceptual / demo técnica desarrollada por Vértice Web Studio con fines demostrativos.',
    portfolio_banner_title: '¿Buscás llevar un sitio, sistema o proceso interno a este estándar?',
    portfolio_banner_desc:
      'Contanos qué necesitás resolver y definimos juntos una propuesta concreta acorde a tu etapa.',
    portfolio_banner_cta: 'Solicitar diagnóstico inicial',

    // Methodology
    method_kicker: 'Metodología de trabajo · 6 etapas',
    method_headline: 'Un proceso ordenado para reducir incertidumbre de principio a fin.',
    method_subhead:
      'Desde la primera consulta hasta la puesta en producción, cada etapa tiene entregables concretos y validación conjunta.',
    method_deliverable_label: 'Entregable de esta etapa',

    // Calculator
    calc_kicker: 'Cotizador web orientativo · Desarrollo web y e-commerce',
    calc_headline: 'Estimá una referencia inicial para tu proyecto web.',
    calc_subhead:
      'Seleccioná el formato base, módulos complementarios y prioridad de entrega para obtener un desglose orientativo en USD.',
    calc_disclaimer_title: 'Estimación orientativa y no vinculante',
    calc_disclaimer_body:
      'Los valores expresados en USD son referenciales. El presupuesto final, plazos exactos y condiciones comerciales se confirman por escrito tras relevar el alcance real de tu proyecto.',
    calc_step1: '01. Formato web base',
    calc_step2: '02. Módulos complementarios compatibles',
    calc_step3: '03. Prioridad de entrega',
    calc_preview_show: 'Ver referencia',
    calc_preview_hide: 'Ocultar referencia',
    calc_timeline_std_title: 'Entrega estándar',
    calc_timeline_std_desc: 'Cronograma habitual con instancias de revisión y control de calidad.',
    calc_timeline_exp_title: 'Entrega prioritaria',
    calc_timeline_exp_desc: 'Dedicación intensiva sujeta a disponibilidad y materiales listos.',
    calc_summary_title: 'Desglose orientativo',
    calc_summary_currency: 'Valores orientativos en USD',
    calc_summary_total: 'Referencia estimada',
    calc_summary_timeline: 'Plazo orientativo',
    calc_summary_transfer: 'Llevar estimación al formulario',
    calc_summary_whatsapp: 'Consultar desglose por WhatsApp',
    calc_summary_pdf: 'Descargar resumen en PDF',
    calc_summary_pdf_loading: 'Generando PDF...',
    calc_summary_copy: 'Copiar enlace',
    calc_summary_copied: 'Enlace copiado',
    calc_summary_reset: 'Restablecer',
    calc_shared_notice: 'Cotización cargada desde un enlace compartido.',
    calc_bridge_kicker: 'Sistemas · Automatización · Digitalización',
    calc_bridge_title: '¿Necesitás un sistema a medida, automatización con IA o digitalización empresarial?',
    calc_bridge_desc:
      'Este simulador cubre únicamente proyectos de Desarrollo Web y E-commerce. Las soluciones de software interno, integraciones y digitalización se presupuestan según arquitectura real tras un diagnóstico inicial.',
    calc_bridge_cta: 'Solicitar diagnóstico a medida',
    calc_mobile_bar_cta: 'Ver resumen',

    // FAQ
    faq_kicker: 'Preguntas frecuentes · Condiciones transparentes',
    faq_headline: 'Respuestas claras sobre plazos, presupuestos y forma de trabajo.',
    faq_subhead:
      'Reunimos las consultas más habituales antes de iniciar un proyecto. Las condiciones particulares se definen por escrito en cada propuesta.',
    faq_flexible_note: 'Condición acordada según cada proyecto',

    // Contact
    contact_kicker: 'Contacto · Canales independientes',
    contact_headline: 'Contanos qué necesitás construir o mejorar.',
    contact_subhead:
      'Elegí el canal que te resulte más cómodo. El formulario web y WhatsApp funcionan de forma totalmente independiente.',
    contact_channels_title: 'Canales directos',
    contact_channels_desc:
      'Trabajamos de forma remota con empresas y profesionales de Argentina, Latinoamérica y el exterior.',
    contact_whatsapp_label: 'WhatsApp comercial',
    contact_whatsapp_provisional: 'Número provisional · sujeto a verificación pre-lanzamiento',
    contact_whatsapp_btn: 'Escribir por WhatsApp',
    contact_email_label: 'Correo electrónico',
    contact_email_pending:
      'El correo corporativo definitivo se habilitará junto con el dominio propio. Mientras tanto podés escribirnos por el formulario o WhatsApp.',
    contact_form_title: 'Enviar consulta por formulario',
    contact_form_desc:
      'Completá los datos esenciales. Este formulario solo envía tu consulta por correo/endpoint y nunca abre otras aplicaciones automáticamente.',
    contact_prefilled_title: 'Estimación precargada del cotizador',
    contact_prefilled_edit: 'Editar en cotizador',
    contact_prefilled_clear: 'Quitar',
    contact_field_name: 'Nombre completo',
    contact_field_email: 'Correo electrónico',
    contact_field_phone: 'Teléfono / WhatsApp',
    contact_field_optional: 'Opcional',
    contact_field_service: 'Área o servicio de interés',
    contact_field_budget: 'Presupuesto aproximado (USD o moneda local)',
    contact_field_message: 'Contanos sobre tu proyecto o necesidad',
    contact_placeholder_name: 'Ej. Martín Gómez',
    contact_placeholder_email: 'nombre@empresa.com',
    contact_placeholder_phone: '+54 9 11 ...',
    contact_placeholder_budget: 'Ej. USD 800 - 1.500 o a definir según diagnóstico',
    contact_placeholder_message:
      'Contanos brevemente a qué se dedica tu negocio, qué problema querés resolver y si tenés alguna fecha objetivo.',
    contact_opt_undecided: 'Aún no lo tengo definido / Necesito diagnóstico',
    contact_opt_web: 'Desarrollo Web y E-commerce',
    contact_opt_systems: 'Sistemas y Aplicaciones Personalizadas',
    contact_opt_automation: 'Automatización e Inteligencia Artificial',
    contact_opt_digitalization: 'Digitalización y Optimización Empresarial',
    contact_btn_submit: 'Enviar consulta',
    contact_btn_submitting: 'Enviando consulta...',
    contact_btn_retry: 'Reintentar envío',
    contact_btn_send_another: 'Enviar otra consulta',
    contact_btn_copy_summary: 'Copiar resumen de consulta',
    contact_btn_copied_summary: 'Resumen copiado',
    contact_btn_use_whatsapp: 'Enviar estos datos por WhatsApp (opcional)',
    contact_success_title: 'Consulta recibida correctamente',
    contact_success_desc:
      'Confirmamos la recepción de tu mensaje en nuestro servidor. Te responderemos a la brevedad al correo indicado.',
    contact_error_title: 'No se pudo confirmar el envío del formulario',
    contact_error_desc:
      'Ocurrió un inconveniente al conectar con el servicio de recepción. Tus datos siguen cargados para que puedas reintentar o usar WhatsApp de forma voluntaria.',
    contact_unconfigured_title: 'Formulario web pendiente de vinculación de correo definitivo',
    contact_unconfigured_desc:
      'En este entorno previo al lanzamiento aún no se vinculó un endpoint de correo definitivo, por lo que no simulamos envíos falsos. Podés copiar el resumen de tu consulta o enviarlo voluntariamente por WhatsApp.',
    contact_err_name: 'Ingresá tu nombre completo.',
    contact_err_email_req: 'El correo electrónico es obligatorio.',
    contact_err_email_invalid: 'Ingresá un correo electrónico válido.',
    contact_err_message_req: 'Describí brevemente tu proyecto o necesidad.',
    contact_err_message_min: 'El mensaje debe tener al menos 10 caracteres.',

    // Footer & Legal
    footer_tagline:
      'Agencia de desarrollo web, sistemas a medida, automatización con IA y digitalización empresarial.',
    footer_areas_title: 'Áreas de servicio',
    footer_nav_title: 'Navegación',
    footer_contact_title: 'Contacto y alcance',
    footer_legal_privacy: 'Privacidad y datos',
    footer_legal_terms: 'Condiciones comerciales',
    footer_rights: 'Todos los derechos reservados.',
    legal_close: 'Cerrar ventana legal',
    legal_draft_notice:
      'Borrador operativo editable — documento base sujeto a revisión y validación legal/comercial definitiva antes del lanzamiento comercial.',
    toast_close: 'Cerrar notificación',
    whatsapp_fab_label: 'Abrir chat de WhatsApp con Vértice Web Studio',
  },
  en: {
    // SEO
    seo_title: 'Vértice Web Studio — Web Development, Systems & Automation',
    seo_description:
      'Digital solutions agency building custom websites, web applications, AI automations, and business digitalization for SMEs and professionals.',

    // Accessibility & Navigation
    skip_to_content: 'Skip to main content',
    nav_services: 'Services',
    nav_portfolio: 'Portfolio',
    nav_methodology: 'Process',
    nav_calculator: 'Estimator',
    nav_faq: 'FAQ',
    nav_contact: 'Contact',
    nav_cta: 'Request Consultation',
    nav_open_menu: 'Open navigation menu',
    nav_close_menu: 'Close navigation menu',
    theme_to_light: 'Switch to light mode',
    theme_to_dark: 'Switch to dark mode',
    lang_switcher_label: 'Language switcher',

    // Hero
    hero_kicker: 'Vértice Web Studio · Argentina & Latin America',
    hero_h1: 'Custom technology to digitalize, automate, and grow your business.',
    hero_value_prop:
      'We are a web development and digital solutions agency for entrepreneurs, independent professionals, and SMEs. We build custom websites, management systems, AI automations, and internal tools focused on solving real operational bottlenecks.',
    hero_cta_primary: 'Request a Consultation',
    hero_cta_secondary: 'Explore Solutions',
    hero_pillar_1_title: 'Custom engineering',
    hero_pillar_1_desc: 'Tailored architecture without rigid templates.',
    hero_pillar_2_title: 'Discovery first',
    hero_pillar_2_desc: 'Clear technical scope and formal quote before kickoff.',
    hero_pillar_3_title: 'Regional & remote',
    hero_pillar_3_desc: 'Serving Argentina, Latin America, and international clients.',
    hero_canvas_eyebrow: 'Integrated Digital Architecture',
    hero_canvas_cta: 'Inspect service area',

    // Services
    services_kicker: 'Service areas · Bespoke solutions',
    services_headline: 'Four integrated technology areas tailored to your current stage.',
    services_subhead:
      'Every project is built around your actual operational needs, using modular foundations ready to scale into future tools.',
    services_note_custom:
      'We currently deliver custom projects and tailored implementations rather than off-the-shelf packaged products.',
    services_problem_label: 'Problem solved',
    services_benefits_label: 'Practical benefits',
    services_examples_label: 'Application examples',
    services_cta_calculator: 'Estimate in web calculator',
    services_comparison_show: 'Show indicative web format comparison',
    services_comparison_hide: 'Hide web format comparison',
    services_table_feature: 'Aspect',

    // Portfolio
    portfolio_kicker: 'Portfolio · Transparent classification',
    portfolio_headline: 'Real client work and studio technical demos.',
    portfolio_subhead:
      'We explicitly separate live projects delivered for real clients from conceptual demos built by Vértice to showcase architecture and interface craft.',
    portfolio_filter_all: 'All',
    portfolio_filter_real: 'Real work',
    portfolio_filter_conceptual: 'Conceptual / Demos',
    portfolio_real_heading: 'Real client work',
    portfolio_real_desc: 'Projects implemented for real clients.',
    portfolio_conceptual_heading: 'Conceptual projects & technical demos',
    portfolio_conceptual_disclaimer:
      'The following projects are functional demonstrations created by Vértice Web Studio to showcase design direction, structure, and interactivity across industries. They are not contracted client engagements.',
    portfolio_badge_real: 'Real project',
    portfolio_badge_conceptual: 'Conceptual / Demo',
    portfolio_btn_inspect: 'View technical brief',
    portfolio_btn_visit: 'Open site',
    portfolio_modal_close: 'Close project brief',
    portfolio_modal_context: 'Context & objective',
    portfolio_modal_implementation: 'What was implemented',
    portfolio_modal_stack: 'Technology & approach',
    portfolio_modal_cta: 'Inquire about a similar solution',
    portfolio_modal_conceptual_note:
      'Conceptual / technical demo built by Vértice Web Studio for demonstration purposes.',
    portfolio_banner_title: 'Looking to bring a website, system, or workflow to this standard?',
    portfolio_banner_desc:
      'Tell us what you need to solve and we will outline a clear, realistic proposal for your stage.',
    portfolio_banner_cta: 'Request initial diagnosis',

    // Methodology
    method_kicker: 'Work methodology · 6 stages',
    method_headline: 'A structured process designed to remove uncertainty.',
    method_subhead:
      'From initial conversation to production handover, every stage produces concrete deliverables validated together.',
    method_deliverable_label: 'Stage deliverable',

    // Calculator
    calc_kicker: 'Indicative web estimator · Web development & e-commerce',
    calc_headline: 'Estimate a starting reference for your web project.',
    calc_subhead:
      'Select your base web format, compatible modules, and delivery priority to generate an indicative USD breakdown.',
    calc_disclaimer_title: 'Indicative, non-binding estimate',
    calc_disclaimer_body:
      'All USD values shown are indicative references. Final pricing, exact schedules, and commercial terms are confirmed in writing after scoping your project.',
    calc_step1: '01. Base web format',
    calc_step2: '02. Compatible complementary modules',
    calc_step3: '03. Delivery priority',
    calc_preview_show: 'View reference',
    calc_preview_hide: 'Hide reference',
    calc_timeline_std_title: 'Standard delivery',
    calc_timeline_std_desc: 'Regular structured schedule with review checkpoints and QA.',
    calc_timeline_exp_title: 'Priority delivery',
    calc_timeline_exp_desc: 'Focused sprint subject to availability and ready materials.',
    calc_summary_title: 'Indicative breakdown',
    calc_summary_currency: 'Indicative values in USD',
    calc_summary_total: 'Indicative estimate',
    calc_summary_timeline: 'Estimated timeline',
    calc_summary_transfer: 'Transfer estimate to contact form',
    calc_summary_whatsapp: 'Discuss breakdown on WhatsApp',
    calc_summary_pdf: 'Download PDF summary',
    calc_summary_pdf_loading: 'Generating PDF...',
    calc_summary_copy: 'Copy link',
    calc_summary_copied: 'Link copied',
    calc_summary_reset: 'Reset',
    calc_shared_notice: 'Estimate loaded from a shared link.',
    calc_bridge_kicker: 'Systems · Automation · Digitalization',
    calc_bridge_title: 'Need a custom system, AI automation, or business digitalization?',
    calc_bridge_desc:
      'This estimator covers Web Development & E-commerce only. Internal software, integrations, and operational digitalization are scoped and quoted after an initial technical discovery.',
    calc_bridge_cta: 'Request tailored diagnosis',
    calc_mobile_bar_cta: 'View summary',

    // FAQ
    faq_kicker: 'Frequently asked questions · Transparent terms',
    faq_headline: 'Clear answers on timelines, pricing, and how we work.',
    faq_subhead:
      'Key questions answered honestly before kickoff. Specific commercial terms are documented per project in each formal proposal.',
    faq_flexible_note: 'Terms agreed per project',

    // Contact
    contact_kicker: 'Contact · Independent channels',
    contact_headline: 'Tell us what you need to build or streamline.',
    contact_subhead:
      'Choose whichever channel suits you best. The web form and WhatsApp operate as completely independent channels.',
    contact_channels_title: 'Direct channels',
    contact_channels_desc:
      'Working remotely with businesses and professionals across Argentina, Latin America, and internationally.',
    contact_whatsapp_label: 'Business WhatsApp',
    contact_whatsapp_provisional: 'Provisional number · pending pre-launch verification',
    contact_whatsapp_btn: 'Message on WhatsApp',
    contact_email_label: 'Email address',
    contact_email_pending:
      'Our definitive corporate email will be published alongside our custom domain. In the meantime, feel free to use the inquiry form or WhatsApp.',
    contact_form_title: 'Send inquiry via form',
    contact_form_desc:
      'Fill in the essentials below. Submitting this form only contacts our submission endpoint and never opens other apps automatically.',
    contact_prefilled_title: 'Preloaded estimate from calculator',
    contact_prefilled_edit: 'Edit in estimator',
    contact_prefilled_clear: 'Clear',
    contact_field_name: 'Full name',
    contact_field_email: 'Email address',
    contact_field_phone: 'Phone / WhatsApp',
    contact_field_optional: 'Optional',
    contact_field_service: 'Service area of interest',
    contact_field_budget: 'Approximate budget (USD or local currency)',
    contact_field_message: 'Tell us about your project or challenge',
    contact_placeholder_name: 'e.g. Alex Rivera',
    contact_placeholder_email: 'name@company.com',
    contact_placeholder_phone: '+54 9 11 ...',
    contact_placeholder_budget: 'e.g. USD 800 - 1,500 or to be defined after discovery',
    contact_placeholder_message:
      'Briefly share what your business does, the main challenge you want to solve, and any target timeline.',
    contact_opt_undecided: 'Not sure yet / Need initial diagnosis',
    contact_opt_web: 'Web Development & E-commerce',
    contact_opt_systems: 'Custom Systems & Web Applications',
    contact_opt_automation: 'Automation & Applied AI',
    contact_opt_digitalization: 'Business Digitalization & Optimization',
    contact_btn_submit: 'Send inquiry',
    contact_btn_submitting: 'Sending inquiry...',
    contact_btn_retry: 'Retry submission',
    contact_btn_send_another: 'Send another inquiry',
    contact_btn_copy_summary: 'Copy inquiry summary',
    contact_btn_copied_summary: 'Summary copied',
    contact_btn_use_whatsapp: 'Send these details via WhatsApp (optional)',
    contact_success_title: 'Inquiry received',
    contact_success_desc:
      'Your submission was confirmed by our server. We will reply to your email address shortly.',
    contact_error_title: 'Could not confirm form delivery',
    contact_error_desc:
      'There was an issue reaching the submission endpoint. Your details remain intact so you can retry or optionally send them via WhatsApp.',
    contact_unconfigured_title: 'Form endpoint pending final email setup',
    contact_unconfigured_desc:
      'In this pre-launch environment no live submission endpoint is linked yet, so we do not fake a success message. You can copy your inquiry summary or send it voluntarily via WhatsApp.',
    contact_err_name: 'Please enter your full name.',
    contact_err_email_req: 'Email address is required.',
    contact_err_email_invalid: 'Please enter a valid email address.',
    contact_err_message_req: 'Please briefly describe your project or goal.',
    contact_err_message_min: 'Message must be at least 10 characters long.',

    // Footer & Legal
    footer_tagline:
      'Digital solutions agency specializing in custom web development, internal systems, AI automation, and business digitalization.',
    footer_areas_title: 'Service areas',
    footer_nav_title: 'Navigation',
    footer_contact_title: 'Contact & reach',
    footer_legal_privacy: 'Privacy & data notice',
    footer_legal_terms: 'Commercial terms',
    footer_rights: 'All rights reserved.',
    legal_close: 'Close legal modal',
    legal_draft_notice:
      'Editable operational draft — baseline notice pending final legal and commercial validation prior to commercial launch.',
    toast_close: 'Close notification',
    whatsapp_fab_label: 'Open WhatsApp chat with Vértice Web Studio',
  },
} as const;

export type TranslationKey = keyof typeof translations.es;

export function translate(lang: Language, key: TranslationKey): string {
  return translations[lang][key];
}
