import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Layers, Workflow, Globe, Cpu } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/ThemeLanguageContext';
import { Language, ServiceAreaId } from '../types';
import { getCategoryPath } from '../data/solutions/index';
import { AppLink } from './AppLink';

interface HeroProps {
  onSelectArea: (area: ServiceAreaId) => void;
  onOpenContact: () => void;
}

interface HeroLens {
  id: ServiceAreaId;
  index: string;
  label: string;
  title: string;
  scope: string;
  deliverables: string[];
  icon: React.ElementType;
}

function getHeroLenses(lang: Language): HeroLens[] {
  if (lang === 'en') {
    return [
      {
        id: 'web',
        index: '01',
        label: 'Web & E-commerce',
        title: 'Commercial Websites & Online Stores',
        scope:
          'Responsive frontends, clear service architecture, technical SEO foundations, and direct client capture.',
        deliverables: ['Landing & corporate sites', 'Online catalogs & stores', 'WhatsApp & lead forms'],
        icon: Globe,
      },
      {
        id: 'systems',
        index: '02',
        label: 'Systems & Apps',
        title: 'Custom Web Applications & Control Panels',
        scope:
          'Modular web software tailored to your internal workflow—centralizing clients, inventory, bookings, and roles.',
        deliverables: ['Role-based access', 'Client, stock & booking modules', 'Scalable database design'],
        icon: Layers,
      },
      {
        id: 'automation',
        index: '03',
        label: 'Automation & AI',
        title: 'Connected Workflows & Applied AI',
        scope:
          'Practical bridges between forms, messaging, spreadsheets, CRMs, and AI-assisted inquiry routing.',
        deliverables: ['Platform integrations', 'Inquiry routing & sync', 'Grounded AI assistants'],
        icon: Cpu,
      },
      {
        id: 'digitalization',
        index: '04',
        label: 'Digitalization',
        title: 'Operational Digitalization & Traceability',
        scope:
          'Structured digital circuits replacing loose files and manual follow-ups for documents, renewals, and maintenance.',
        deliverables: ['Document & renewal alerts', 'Maintenance & incident logs', 'Purchasing tracking'],
        icon: Workflow,
      },
    ];
  }

  return [
    {
      id: 'web',
      index: '01',
      label: 'Web y E-commerce',
      title: 'Sitios Comerciales, Portales y Tiendas Online',
      scope:
        'Interfaces rápidas y adaptables pensadas para presentar tu propuesta con claridad, posicionar en buscadores y recibir consultas.',
      deliverables: ['Landings y sitios corporativos', 'Tiendas y catálogos digitales', 'Formularios y WhatsApp directo'],
      icon: Globe,
    },
    {
      id: 'systems',
      index: '02',
      label: 'Sistemas y Apps',
      title: 'Aplicaciones Web y Sistemas de Gestión a Medida',
      scope:
        'Software modular construido alrededor de tu operativa para ordenar clientes, inventario, reservas y permisos de equipo.',
      deliverables: ['Roles y paneles internos', 'Stock, CRM y turnos', 'Base de datos escalable'],
      icon: Layers,
    },
    {
      id: 'automation',
      index: '03',
      label: 'Automatización e IA',
      title: 'Flujos Conectados e Inteligencia Artificial Aplicada',
      scope:
        'Integraciones entre formularios, mensajería, planillas, CRM y asistentes con IA para eliminar tareas administrativas repetitivas.',
      deliverables: ['Integración de plataformas', 'Clasificación de consultas', 'Asistentes basados en tus datos'],
      icon: Cpu,
    },
    {
      id: 'digitalization',
      index: '04',
      label: 'Digitalización',
      title: 'Trazabilidad Operativa y Control Documental',
      scope:
        'Circuitos digitales ordenados para reemplazar planillas sueltas en mantenimientos, incidencias, vencimientos y compras.',
      deliverables: ['Alertas de vencimientos', 'Mantenimiento e incidencias', 'Historial de compras y proveedores'],
      icon: Workflow,
    },
  ];
}

/**
 * Esquema arquitectónico vectorial por área de negocio.
 * Evita la estética genérica de "dashboard administrativo" y comunica visualmente
 * arquitectura digital, capas de software, conexiones entre sistemas y automatización.
 */
const ArchitecturalBlueprint: React.FC<{ activeArea: ServiceAreaId; lang: Language }> = ({
  activeArea,
  lang,
}) => {
  if (activeArea === 'web') {
    return (
      <svg
        viewBox="0 0 520 260"
        className="w-full h-full"
        role="img"
        aria-label={
          lang === 'en'
            ? 'Web and e-commerce responsive architecture diagram'
            : 'Esquema arquitectónico de desarrollo web y e-commerce'
        }
      >
        <defs>
          <pattern id="bp-grid-web" width="26" height="26" patternUnits="userSpaceOnUse">
            <path d="M 26 0 L 0 0 0 26" fill="none" stroke="currentColor" strokeOpacity="0.07" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="520" height="260" fill="url(#bp-grid-web)" />

        {/* Desktop Browser Architectural Frame */}
        <rect
          x="26"
          y="26"
          width="308"
          height="196"
          rx="8"
          fill="#111116"
          stroke="#D4AF6A"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <line x1="26" y1="50" x2="334" y2="50" stroke="#ffffff" strokeOpacity="0.1" />
        <circle cx="42" cy="38" r="3" fill="#D4AF6A" fillOpacity="0.7" />
        <circle cx="53" cy="38" r="3" fill="#ffffff" fillOpacity="0.22" />
        <circle cx="64" cy="38" r="3" fill="#ffffff" fillOpacity="0.22" />
        <rect x="86" y="33" width="128" height="10" rx="3" fill="#ffffff" fillOpacity="0.06" />

        {/* Wireframe Content Architecture inside Desktop */}
        <rect x="44" y="68" width="136" height="10" rx="2" fill="#D4AF6A" fillOpacity="0.75" />
        <rect x="44" y="86" width="172" height="6" rx="2" fill="#ffffff" fillOpacity="0.22" />
        <rect x="44" y="98" width="140" height="6" rx="2" fill="#ffffff" fillOpacity="0.14" />
        <rect x="44" y="114" width="74" height="20" rx="4" fill="#D4AF6A" fillOpacity="0.9" />
        <rect x="126" y="114" width="68" height="20" rx="4" fill="#ffffff" fillOpacity="0.07" stroke="#ffffff" strokeOpacity="0.18" />

        {/* Modular Cards Row */}
        <rect x="44" y="150" width="84" height="54" rx="5" fill="#18181F" stroke="#ffffff" strokeOpacity="0.12" />
        <rect x="138" y="150" width="84" height="54" rx="5" fill="#18181F" stroke="#D4AF6A" strokeOpacity="0.3" />
        <rect x="232" y="150" width="84" height="54" rx="5" fill="#18181F" stroke="#ffffff" strokeOpacity="0.12" />
        <rect x="54" y="162" width="44" height="5" rx="1.5" fill="#D4AF6A" fillOpacity="0.65" />
        <rect x="148" y="162" width="52" height="5" rx="1.5" fill="#D4AF6A" fillOpacity="0.85" />
        <rect x="242" y="162" width="46" height="5" rx="1.5" fill="#D4AF6A" fillOpacity="0.65" />

        {/* Connection Vectors to Mobile & Conversion Nodes */}
        <path d="M 334 86 H 374" stroke="#D4AF6A" strokeOpacity="0.65" strokeWidth="1.3" strokeDasharray="4 4" />
        <path d="M 334 156 H 374" stroke="#D4AF6A" strokeOpacity="0.45" strokeWidth="1.3" />

        {/* Mobile Viewport Frame */}
        <rect x="374" y="34" width="118" height="114" rx="8" fill="#13131A" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1.1" />
        <text x="388" y="54" fill="#D4AF6A" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          {lang === 'en' ? 'MOBILE-FIRST' : 'ADAPTABLE MÓVIL'}
        </text>
        <rect x="388" y="66" width="88" height="7" rx="2" fill="#ffffff" fillOpacity="0.28" />
        <rect x="388" y="79" width="70" height="5" rx="2" fill="#ffffff" fillOpacity="0.14" />
        <rect x="388" y="94" width="88" height="18" rx="4" fill="#D4AF6A" fillOpacity="0.22" stroke="#D4AF6A" strokeOpacity="0.55" />
        <text x="401" y="106" fill="#F5E1B5" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          {lang === 'en' ? 'DIRECT LEAD' : 'CONTACTO 1-CLIC'}
        </text>
        <rect x="388" y="120" width="88" height="16" rx="4" fill="#ffffff" fillOpacity="0.05" />

        {/* Technical SEO + SSL Node */}
        <rect x="374" y="162" width="118" height="60" rx="8" fill="#13131A" stroke="#D4AF6A" strokeOpacity="0.35" strokeWidth="1.1" />
        <text x="388" y="182" fill="#D4AF6A" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          SEO · SSL · CDN
        </text>
        <text x="388" y="198" fill="#A1A1AA" fontSize="9" fontFamily="DM Sans, sans-serif">
          {lang === 'en' ? 'Structured metadata' : 'Estructura indexable'}
        </text>
        <text x="388" y="211" fill="#A1A1AA" fontSize="9" fontFamily="DM Sans, sans-serif">
          {lang === 'en' ? '& clean checkout' : 'y catálogo escalable'}
        </text>
      </svg>
    );
  }

  if (activeArea === 'systems') {
    return (
      <svg
        viewBox="0 0 520 260"
        className="w-full h-full"
        role="img"
        aria-label={
          lang === 'en'
            ? 'Custom software and modular systems architecture diagram'
            : 'Esquema de arquitectura modular de sistemas y aplicaciones'
        }
      >
        <defs>
          <pattern id="bp-grid-sys" width="26" height="26" patternUnits="userSpaceOnUse">
            <path d="M 26 0 L 0 0 0 26" fill="none" stroke="currentColor" strokeOpacity="0.07" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="520" height="260" fill="url(#bp-grid-sys)" />

        {/* Layer 1: Roles & Access */}
        <rect x="30" y="24" width="460" height="44" rx="7" fill="#121218" stroke="#D4AF6A" strokeOpacity="0.4" />
        <text x="46" y="44" fill="#D4AF6A" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          {lang === 'en' ? '01 · INTERFACE & ROLE ACCESS' : '01 · INTERFAZ WEB Y PERMISOS POR ROL'}
        </text>
        <text x="46" y="58" fill="#A1A1AA" fontSize="9.5" fontFamily="DM Sans, sans-serif">
          {lang === 'en' ? 'Admin · Operations · Sales · Client Portal' : 'Dirección · Administración · Equipo operativo · Clientes'}
        </text>

        {/* Vertical connectors */}
        <line x1="108" y1="68" x2="108" y2="96" stroke="#D4AF6A" strokeOpacity="0.6" strokeWidth="1.2" />
        <line x1="260" y1="68" x2="260" y2="96" stroke="#D4AF6A" strokeOpacity="0.6" strokeWidth="1.2" />
        <line x1="412" y1="68" x2="412" y2="96" stroke="#D4AF6A" strokeOpacity="0.6" strokeWidth="1.2" />

        {/* Layer 2: Core Business Modules */}
        <rect x="30" y="96" width="142" height="72" rx="7" fill="#15151D" stroke="#ffffff" strokeOpacity="0.16" />
        <text x="44" y="117" fill="#F4F4F5" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          {lang === 'en' ? 'CRM & Clients' : 'Clientes y CRM'}
        </text>
        <text x="44" y="135" fill="#A1A1AA" fontSize="9" fontFamily="DM Sans, sans-serif">
          {lang === 'en' ? 'History & accounts' : 'Historial y seguimiento'}
        </text>
        <rect x="44" y="147" width="96" height="5" rx="2" fill="#D4AF6A" fillOpacity="0.45" />

        <rect x="189" y="96" width="142" height="72" rx="7" fill="#15151D" stroke="#D4AF6A" strokeOpacity="0.48" />
        <text x="203" y="117" fill="#F5E1B5" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          {lang === 'en' ? 'Stock & Orders' : 'Inventario y Pedidos'}
        </text>
        <text x="203" y="135" fill="#A1A1AA" fontSize="9" fontFamily="DM Sans, sans-serif">
          {lang === 'en' ? 'Movements & alerts' : 'Altas, bajas y control'}
        </text>
        <rect x="203" y="147" width="110" height="5" rx="2" fill="#D4AF6A" fillOpacity="0.8" />

        <rect x="348" y="96" width="142" height="72" rx="7" fill="#15151D" stroke="#ffffff" strokeOpacity="0.16" />
        <text x="362" y="117" fill="#F4F4F5" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          {lang === 'en' ? 'Bookings' : 'Turnos y Agenda'}
        </text>
        <text x="362" y="135" fill="#A1A1AA" fontSize="9" fontFamily="DM Sans, sans-serif">
          {lang === 'en' ? 'Slots & availability' : 'Disponibilidad y estados'}
        </text>
        <rect x="362" y="147" width="88" height="5" rx="2" fill="#D4AF6A" fillOpacity="0.45" />

        {/* Connectors to Data Layer */}
        <line x1="108" y1="168" x2="108" y2="194" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1.2" />
        <line x1="260" y1="168" x2="260" y2="194" stroke="#D4AF6A" strokeOpacity="0.65" strokeWidth="1.2" />
        <line x1="412" y1="168" x2="412" y2="194" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1.2" />

        {/* Layer 3: Relational API & Data Core */}
        <rect x="30" y="194" width="460" height="44" rx="7" fill="#101015" stroke="#ffffff" strokeOpacity="0.18" />
        <text x="46" y="214" fill="#D4AF6A" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          {lang === 'en' ? '03 · API & CENTRALIZED DATABASE' : '03 · API SEGURA Y BASE DE DATOS CENTRALIZADA'}
        </text>
        <text x="46" y="228" fill="#A1A1AA" fontSize="9.5" fontFamily="DM Sans, sans-serif">
          {lang === 'en' ? 'Modular architecture ready to evolve into SaaS or new internal tools' : 'Arquitectura modular lista para incorporar nuevos módulos o herramientas'}
        </text>
      </svg>
    );
  }

  if (activeArea === 'automation') {
    return (
      <svg
        viewBox="0 0 520 260"
        className="w-full h-full"
        role="img"
        aria-label={
          lang === 'en'
            ? 'Automation and applied AI integration pipeline diagram'
            : 'Esquema de flujos de automatización e inteligencia artificial aplicada'
        }
      >
        <defs>
          <pattern id="bp-grid-auto" width="26" height="26" patternUnits="userSpaceOnUse">
            <path d="M 26 0 L 0 0 0 26" fill="none" stroke="currentColor" strokeOpacity="0.07" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="520" height="260" fill="url(#bp-grid-auto)" />

        {/* Left Inputs */}
        <rect x="24" y="34" width="124" height="48" rx="7" fill="#14141B" stroke="#ffffff" strokeOpacity="0.16" />
        <text x="38" y="55" fill="#F4F4F5" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          {lang === 'en' ? 'Web Forms' : 'Formularios Web'}
        </text>
        <text x="38" y="70" fill="#A1A1AA" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          {lang === 'en' ? 'INBOUND EVENT' : 'ENTRADA'}
        </text>

        <rect x="24" y="106" width="124" height="48" rx="7" fill="#14141B" stroke="#ffffff" strokeOpacity="0.16" />
        <text x="38" y="127" fill="#F4F4F5" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          WhatsApp / Mail
        </text>
        <text x="38" y="142" fill="#A1A1AA" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          {lang === 'en' ? 'INQUIRIES' : 'CONSULTAS'}
        </text>

        <rect x="24" y="178" width="124" height="48" rx="7" fill="#14141B" stroke="#ffffff" strokeOpacity="0.16" />
        <text x="38" y="199" fill="#F4F4F5" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          {lang === 'en' ? 'Files & Sheets' : 'Planillas / Docs'}
        </text>
        <text x="38" y="214" fill="#A1A1AA" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          {lang === 'en' ? 'DATA SOURCE' : 'DATOS'}
        </text>

        {/* Flow Curves Left -> Center */}
        <path d="M 148 58 C 175 58, 172 130, 198 130" fill="none" stroke="#D4AF6A" strokeOpacity="0.55" strokeWidth="1.4" />
        <path d="M 148 130 H 198" fill="none" stroke="#D4AF6A" strokeOpacity="0.85" strokeWidth="1.6" />
        <path d="M 148 202 C 175 202, 172 130, 198 130" fill="none" stroke="#D4AF6A" strokeOpacity="0.55" strokeWidth="1.4" />

        {/* Center Orchestration + AI Core */}
        <rect x="198" y="70" width="126" height="120" rx="10" fill="#171512" stroke="#D4AF6A" strokeOpacity="0.7" strokeWidth="1.4" />
        <text x="214" y="96" fill="#D4AF6A" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          {lang === 'en' ? 'ORCHESTRATION' : 'ORQUESTACIÓN'}
        </text>
        <text x="214" y="116" fill="#F5E1B5" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          {lang === 'en' ? 'Rules & AI' : 'Reglas + IA'}
        </text>
        <text x="214" y="135" fill="#D4D4D8" fontSize="9" fontFamily="DM Sans, sans-serif">
          {lang === 'en' ? 'Validate, classify,' : 'Valida, clasifica,'}
        </text>
        <text x="214" y="148" fill="#D4D4D8" fontSize="9" fontFamily="DM Sans, sans-serif">
          {lang === 'en' ? 'structure & route' : 'extrae y deriva'}
        </text>
        <line x1="214" y1="164" x2="308" y2="164" stroke="#D4AF6A" strokeOpacity="0.3" />
        <text x="214" y="178" fill="#A1A1AA" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          API · WEBHOOKS
        </text>

        {/* Flow Curves Center -> Right */}
        <path d="M 324 130 C 350 130, 348 58, 372 58" fill="none" stroke="#D4AF6A" strokeOpacity="0.6" strokeWidth="1.4" />
        <path d="M 324 130 H 372" fill="none" stroke="#D4AF6A" strokeOpacity="0.85" strokeWidth="1.6" />
        <path d="M 324 130 C 350 130, 348 202, 372 202" fill="none" stroke="#D4AF6A" strokeOpacity="0.6" strokeWidth="1.4" />

        {/* Right Outputs */}
        <rect x="372" y="34" width="124" height="48" rx="7" fill="#14141B" stroke="#D4AF6A" strokeOpacity="0.32" />
        <text x="386" y="55" fill="#F4F4F5" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          CRM / Sheets
        </text>
        <text x="386" y="70" fill="#A1A1AA" fontSize="8.5" fontFamily="DM Sans, sans-serif">
          {lang === 'en' ? 'Auto-logged records' : 'Registro automático'}
        </text>

        <rect x="372" y="106" width="124" height="48" rx="7" fill="#14141B" stroke="#D4AF6A" strokeOpacity="0.32" />
        <text x="386" y="127" fill="#F4F4F5" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          {lang === 'en' ? 'Guided Reply' : 'Respuesta Ágil'}
        </text>
        <text x="386" y="142" fill="#A1A1AA" fontSize="8.5" fontFamily="DM Sans, sans-serif">
          {lang === 'en' ? 'Initial triage' : 'Atención ordenada'}
        </text>

        <rect x="372" y="178" width="124" height="48" rx="7" fill="#14141B" stroke="#D4AF6A" strokeOpacity="0.32" />
        <text x="386" y="199" fill="#F4F4F5" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          {lang === 'en' ? 'Team Alerts' : 'Alertas Internas'}
        </text>
        <text x="386" y="214" fill="#A1A1AA" fontSize="8.5" fontFamily="DM Sans, sans-serif">
          {lang === 'en' ? 'Follow-up tasks' : 'Seguimiento continuo'}
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 520 260"
      className="w-full h-full"
      role="img"
      aria-label={
        lang === 'en'
          ? 'Business operational digitalization and document control workflow'
          : 'Esquema de digitalización empresarial y control operativo'
      }
    >
      <defs>
        <pattern id="bp-grid-dig" width="26" height="26" patternUnits="userSpaceOnUse">
          <path d="M 26 0 L 0 0 0 26" fill="none" stroke="currentColor" strokeOpacity="0.07" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="520" height="260" fill="url(#bp-grid-dig)" />

      {/* Horizontal Spine */}
      <line x1="60" y1="130" x2="460" y2="130" stroke="#D4AF6A" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 4" />

      {/* 4 Connected Operational Circuit Nodes */}
      {[
        {
          x: 24,
          y: 34,
          num: 'A',
          title: lang === 'en' ? 'Documents' : 'Control Documental',
          sub: lang === 'en' ? 'Centralized files' : 'Legajos y archivos',
        },
        {
          x: 272,
          y: 34,
          num: 'B',
          title: lang === 'en' ? 'Expirations' : 'Vencimientos',
          sub: lang === 'en' ? 'Renewal reminders' : 'Alertas preventivas',
        },
        {
          x: 24,
          y: 164,
          num: 'C',
          title: lang === 'en' ? 'Maintenance' : 'Mantenimientos',
          sub: lang === 'en' ? 'Incidents & logs' : 'Incidencias y órdenes',
        },
        {
          x: 272,
          y: 164,
          num: 'D',
          title: lang === 'en' ? 'Purchasing' : 'Compras y Proveedores',
          sub: lang === 'en' ? 'Clear approval trail' : 'Circuito trazable',
        },
      ].map((node) => (
        <g key={node.num}>
          <rect
            x={node.x}
            y={node.y}
            width="224"
            height="64"
            rx="8"
            fill="#14141B"
            stroke="#ffffff"
            strokeOpacity="0.16"
          />
          <rect
            x={node.x + 14}
            y={node.y + 18}
            width="28"
            height="28"
            rx="6"
            fill="#D4AF6A"
            fillOpacity="0.14"
            stroke="#D4AF6A"
            strokeOpacity="0.45"
          />
          <text
            x={node.x + 28}
            y={node.y + 36}
            textAnchor="middle"
            fill="#E5C787"
            fontSize="11"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            {node.num}
          </text>
          <text
            x={node.x + 54}
            y={node.y + 31}
            fill="#F4F4F5"
            fontSize="11"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {node.title}
          </text>
          <text
            x={node.x + 54}
            y={node.y + 47}
            fill="#A1A1AA"
            fontSize="9.5"
            fontFamily="DM Sans, sans-serif"
          >
            {node.sub}
          </text>
        </g>
      ))}

      {/* Vertical links to central audit spine */}
      <line x1="136" y1="98" x2="136" y2="164" stroke="#D4AF6A" strokeOpacity="0.5" strokeWidth="1.2" />
      <line x1="384" y1="98" x2="384" y2="164" stroke="#D4AF6A" strokeOpacity="0.5" strokeWidth="1.2" />

      {/* Center Traceability Pill Label */}
      <rect x="178" y="116" width="164" height="28" rx="6" fill="#09090B" stroke="#D4AF6A" strokeOpacity="0.65" />
      <text
        x="260"
        y="134"
        textAnchor="middle"
        fill="#E5C787"
        fontSize="9.5"
        fontWeight="600"
        fontFamily="JetBrains Mono, monospace"
      >
        {lang === 'en' ? 'AUDITABLE HISTORY' : 'TRAZABILIDAD OPERATIVA'}
      </text>
    </svg>
  );
};

export const Hero: React.FC<HeroProps> = ({ onSelectArea, onOpenContact }) => {
  const { lang, t } = useApp();
  const [activeLens, setActiveLens] = useState<ServiceAreaId>('web');

  const lenses = getHeroLenses(lang);
  const current = lenses.find((item) => item.id === activeLens) ?? lenses[0];
  const ActiveIcon = current.icon;

  return (
    <section
      id="inicio"
      className="relative pt-24 pb-16 md:pt-30 md:pb-24 bg-[#fafaf8] dark:bg-[#09090b] bg-architectural-grid border-b border-zinc-200/80 dark:border-white/[0.07]"
    >
      {/* Subtle top-to-bottom fade so architectural grid melts cleanly into canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#fafaf8] dark:to-[#09090b]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <p className="text-xs font-mono tracking-wide text-[#9a6f26] dark:text-[#d4af6a]">
                {t('hero_kicker')}
              </p>

              <h1 className="text-[2.15rem] sm:text-5xl lg:text-[3.35rem] font-extrabold text-zinc-950 dark:text-zinc-50 leading-[1.08] tracking-tight [text-wrap:balance]">
                {lang === 'es' ? (
                  <>
                    Tecnología a medida para{' '}
                    <span className="text-[#9a6f26] dark:text-[#d4af6a]">
                      digitalizar, automatizar
                    </span>{' '}
                    y hacer crecer tu negocio.
                  </>
                ) : (
                  <>
                    Custom technology to{' '}
                    <span className="text-[#9a6f26] dark:text-[#d4af6a]">
                      digitalize, automate,
                    </span>{' '}
                    and grow your business.
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-[60ch]">
                {t('hero_value_prop')}
              </p>

              {/* 2 Clear CTAs: 1 Primary, 1 Secondary */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="btn-gold-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#d4af6a] dark:focus-visible:ring-offset-[#09090b]"
                >
                  <span>{t('hero_cta_primary')}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <a
                  href="#servicios"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 bg-white dark:bg-[#111115] hover:bg-zinc-50 dark:hover:bg-[#17171d] border border-zinc-300 dark:border-white/[0.12] hover:border-[#9a6f26]/60 dark:hover:border-[#d4af6a]/45 rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a]"
                >
                  <span>{t('hero_cta_secondary')}</span>
                </a>
              </div>
            </div>

            {/* 3 Honest Operational Pillars (hairline separated, zero invented metrics) */}
            <div className="pt-6 border-t border-zinc-200 dark:border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                  {t('hero_pillar_1_title')}
                </p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                  {t('hero_pillar_1_desc')}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                  {t('hero_pillar_2_title')}
                </p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                  {t('hero_pillar_2_desc')}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                  {t('hero_pillar_3_title')}
                </p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                  {t('hero_pillar_3_desc')}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Bespoke Interactive Architectural System Explorer */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="h-full rounded-xl border border-zinc-200 dark:border-white/[0.1] bg-[#0e0e13] text-zinc-100 flex flex-col justify-between overflow-hidden shadow-xl shadow-black/10 dark:shadow-black/50">
              {/* Top Selector Header */}
              <div className="px-4 sm:px-5 pt-4 pb-3 border-b border-white/[0.08] space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-mono text-[#d4af6a]">
                    {t('hero_canvas_eyebrow')}
                  </span>
                  <span className="text-xs font-mono text-zinc-400 tabular-nums">
                    {current.index} / 04
                  </span>
                </div>

                {/* 4 Area Tabs (manual selection, never hijacks focus with auto-rotation) */}
                <div
                  role="tablist"
                  aria-label={t('hero_canvas_eyebrow')}
                  className="grid grid-cols-2 gap-2"
                >
                  {lenses.map((lens) => {
                    const isActive = lens.id === activeLens;
                    return (
                      <button
                        key={lens.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveLens(lens.id)}
                        className={`px-3 py-2 text-left rounded-md text-xs transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] ${
                          isActive
                            ? 'bg-[#d4af6a] text-[#09090b] font-semibold'
                            : 'bg-white/[0.04] text-zinc-300 hover:bg-white/[0.08] hover:text-white font-medium'
                        }`}
                      >
                        <span className="font-mono opacity-80 shrink-0">{lens.index}</span>
                        <span className="truncate">{lens.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Architectural Schematic Viewport */}
              <div className="relative bg-[#0a0a0e] text-white px-2 py-3 sm:px-4 sm:py-4 flex-1 flex items-center justify-center min-h-[230px] sm:min-h-[260px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <ArchitecturalBlueprint activeArea={current.id} lang={lang} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Scope Brief */}
              <div className="px-5 py-4 border-t border-white/[0.08] bg-[#111116] space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="p-2 rounded-md bg-[#d4af6a]/12 border border-[#d4af6a]/30 text-[#e5c787] shrink-0 mt-0.5">
                      <ActiveIcon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-sm sm:text-base font-semibold text-white leading-snug">
                        {current.title}
                      </h2>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                        {current.scope}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/[0.06]">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400">
                    {current.deliverables.map((item, idx) => (
                      <React.Fragment key={item}>
                        <span>{item}</span>
                        {idx < current.deliverables.length - 1 && (
                          <span aria-hidden="true" className="text-zinc-600">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectArea(current.id)}
                      className="text-xs font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] rounded-sm"
                    >
                      {lang === 'en' ? 'Explore below' : 'Explorar aquí'}
                    </button>
                    <AppLink
                      href={getCategoryPath(current.id, lang)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#e5c787] hover:text-white transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] rounded-sm"
                    >
                      <span>{t('hero_canvas_cta')}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </AppLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
