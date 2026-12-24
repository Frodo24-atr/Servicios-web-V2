import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  FileText,
  Play,
  Plug,
  Sparkles,
} from 'lucide-react';
import { Language, ServiceId } from '../../types';

interface DemoProps {
  serviceId: ServiceId;
  lang: Language;
}

/* 11. AUTOMATIZACIÓN DE PROCESOS */
const ProcessAutomationDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const [step, setStep] = useState<number>(0);

  const nodes = [
    {
      title: lang === 'en' ? '01 Trigger' : '01 Evento',
      desc: lang === 'en' ? 'Web form submitted' : 'Consulta recibida en web',
    },
    {
      title: lang === 'en' ? '02 Validate' : '02 Validación',
      desc: lang === 'en' ? 'Check duplicates & route' : 'Controla duplicados y rubro',
    },
    {
      title: lang === 'en' ? '03 Sync' : '03 Registro',
      desc: lang === 'en' ? 'Saved to CRM + Sheet' : 'Alta automática en CRM / Planilla',
    },
    {
      title: lang === 'en' ? '04 Action' : '04 Aviso',
      desc: lang === 'en' ? 'Owner notified + welcome email' : 'Alerta interna + confirmación',
    },
  ];

  const runSimulation = () => {
    setStep((prev) => (prev >= 4 ? 1 : prev + 1));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-mono text-zinc-400">
          {lang === 'en' ? 'Step through automated workflow:' : 'Ejecutá paso a paso el flujo ilustrativo:'}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={runSimulation}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#d4af6a] text-[#09090b] text-xs font-semibold cursor-pointer hover:bg-[#e5c787]"
          >
            <Play className="w-3.5 h-3.5" />
            <span>
              {step === 0
                ? lang === 'en'
                  ? 'Run step 1'
                  : 'Simular evento'
                : step < 4
                ? lang === 'en'
                  ? `Next step (${step + 1}/4)`
                  : `Siguiente paso (${step + 1}/4)`
                : lang === 'en'
                ? 'Restart flow'
                : 'Reiniciar simulación'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setStep(4)}
            className="px-3 py-1.5 rounded bg-white/[0.08] text-xs text-zinc-200 hover:bg-white/[0.14] cursor-pointer"
          >
            {lang === 'en' ? 'Complete all' : 'Ejecutar todo'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {nodes.map((node, idx) => {
          const done = step >= idx + 1;
          return (
            <div
              key={node.title}
              className={`p-3.5 rounded-lg border transition-colors text-xs space-y-1.5 ${
                done
                  ? 'border-[#d4af6a]/60 bg-[#d4af6a]/10'
                  : 'border-white/[0.09] bg-[#121218]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[#e5c787]">{node.title}</span>
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
              </div>
              <p className="text-zinc-200 font-medium">{node.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* 12. CHATBOTS */
const ChatbotDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const presets = [
    {
      id: 'hours',
      q: lang === 'en' ? 'What are your hours & location?' : '¿Horarios y zona de atención?',
      a:
        lang === 'en'
          ? 'We attend Monday to Friday, 9:00–18:00, serving clients across Argentina & Latin America remotely. Would you like to schedule a brief intro call?'
          : 'Atendemos de lunes a viernes de 9 a 18 hs de forma remota para Argentina y LatAm. ¿Querés coordinar una consulta inicial?',
    },
    {
      id: 'quote',
      q: lang === 'en' ? 'How do I request a quote?' : '¿Cómo pido presupuesto?',
      a:
        lang === 'en'
          ? 'Tell me which service you need (Web, System, Automation, or Digitalization) and your email so a specialist prepares your scope.'
          : 'Indicame qué área te interesa (Web, Sistemas, Automatización o Digitalización) y un contacto para que un especialista evalúe tu caso.',
    },
    {
      id: 'human',
      q: lang === 'en' ? 'Speak with a human advisor' : 'Hablar con un asesor humano',
      a:
        lang === 'en'
          ? 'Transferring your context to our commercial team. You can also continue directly via our independent contact form or WhatsApp.'
          : 'Derivando tu consulta al equipo humano con el resumen previo. Siempre mantenemos salida directa a una persona real.',
    },
  ];

  const [history, setHistory] = useState<{ from: 'bot' | 'user'; text: string }[]>([
    {
      from: 'bot',
      text:
        lang === 'en'
          ? 'Hi! This is a local chatbot preview with predefined replies. Pick a question below:'
          : '¡Hola! Esta es una simulación local de chatbot con respuestas predefinidas. Probá una consulta:',
    },
  ]);

  const ask = (item: (typeof presets)[number]) => {
    setHistory((prev) => [...prev.slice(-4), { from: 'user', text: item.q }, { from: 'bot', text: item.a }]);
  };

  return (
    <div className="rounded-lg border border-white/[0.1] bg-[#0b0b0f] overflow-hidden">
      <div className="px-4 py-2.5 border-b border-white/[0.08] bg-[#121218] flex items-center gap-2 text-xs text-zinc-200">
        <Bot className="w-4 h-4 text-[#d4af6a]" />
        <span className="font-semibold">
          {lang === 'en' ? 'Local Chatbot Simulator' : 'Simulador local de chatbot'}
        </span>
      </div>

      <div className="p-4 space-y-2.5 max-h-52 overflow-y-auto text-xs">
        {history.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] px-3 py-2 rounded-lg leading-relaxed ${
                msg.from === 'user'
                  ? 'bg-[#d4af6a] text-[#09090b] font-medium'
                  : 'bg-[#15151d] text-zinc-200 border border-white/[0.08]'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="px-4 py-3 border-t border-white/[0.08] bg-[#101016] flex flex-wrap gap-2">
        {presets.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => ask(item)}
            className="px-2.5 py-1.5 rounded bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-xs text-zinc-200 cursor-pointer"
          >
            {item.q}
          </button>
        ))}
      </div>
    </div>
  );
};

/* 13. ASISTENTES DE IA */
const AiAssistantDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const queries = [
    {
      id: 'q1',
      prompt:
        lang === 'en'
          ? 'What spare filter does Compressor CP-14 use?'
          : '¿Qué filtro lleva el compresor CP-14 según manual?',
      answer:
        lang === 'en'
          ? 'According to the sample internal manual, Compressor CP-14 uses Air Filter element SKU FIL-112 with preventive inspection every 500 running hours.'
          : 'Según el manual interno de ejemplo, el compresor CP-14 utiliza el filtro de aire código FIL-112 con revisión preventiva cada 500 horas de marcha.',
      source:
        lang === 'en'
          ? 'Source (fictitious): Manual_CP14_v2.pdf · Section 4.2'
          : 'Fuente (ficticia): Manual_CP14_v2.pdf · Sección 4.2',
    },
    {
      id: 'q2',
      prompt:
        lang === 'en'
          ? 'What is the approval rule for purchases above USD 1,000?'
          : '¿Cuál es el circuito de aprobación para compras mayores a USD 1.000?',
      answer:
        lang === 'en'
          ? 'Internal purchasing policy requires two vendor quotes attached and sign-off by Operations Lead + Administration before issuing the PO.'
          : 'La política interna de ejemplo exige adjuntar dos presupuestos y aprobación conjunta de Jefatura Operativa + Administración antes de emitir la orden.',
      source:
        lang === 'en'
          ? 'Source (fictitious): SOP_Purchasing_2026.pdf · Page 3'
          : 'Fuente (ficticia): Procedimiento_Compras_2026.pdf · Pág. 3',
    },
  ];

  const [selectedId, setSelectedId] = useState('q1');
  const active = queries.find((q) => q.id === selectedId) ?? queries[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {queries.map((q) => (
          <button
            key={q.id}
            type="button"
            onClick={() => setSelectedId(q.id)}
            className={`px-3 py-1.5 rounded text-xs text-left cursor-pointer border transition-colors ${
              selectedId === q.id
                ? 'border-[#d4af6a] bg-[#d4af6a]/15 text-[#e5c787] font-semibold'
                : 'border-white/[0.1] bg-[#121218] text-zinc-300 hover:bg-white/[0.08]'
            }`}
          >
            {q.prompt}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-white/[0.1] bg-[#0b0b0f] p-4 space-y-3 text-xs">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#e5c787]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            {lang === 'en'
              ? 'SIMULATED GROUNDED RESPONSE (NO EXTERNAL AI API)'
              : 'RESPUESTA SIMULADA CON CITA DE FUENTE (SIN API EXTERNA)'}
          </span>
        </div>
        <p className="text-zinc-200 leading-relaxed">{active.answer}</p>
        <p className="font-mono text-[11px] text-zinc-400 pt-2 border-t border-white/[0.08]">
          {active.source}
        </p>
      </div>
    </div>
  );
};

/* 14. INTEGRACIONES */
const IntegrationsDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const connectors = [
    { id: 'web', label: lang === 'en' ? 'Website / Store' : 'Sitio Web / Tienda' },
    { id: 'pay', label: lang === 'en' ? 'Payment Gateway' : 'Pasarela de Pagos' },
    { id: 'crm', label: 'CRM' },
    { id: 'sheets', label: 'Google Sheets' },
    { id: 'erp', label: lang === 'en' ? 'Internal System' : 'Sistema Interno' },
  ];

  const [enabled, setEnabled] = useState<string[]>(['web', 'pay', 'crm', 'erp']);

  const toggle = (id: string) => {
    setEnabled((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {connectors.map((c) => {
          const isOn = enabled.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => toggle(c.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs cursor-pointer border transition-colors ${
                isOn
                  ? 'border-[#d4af6a]/60 bg-[#d4af6a]/15 text-[#e5c787] font-semibold'
                  : 'border-white/[0.1] bg-[#121218] text-zinc-400'
              }`}
            >
              <Plug className="w-3.5 h-3.5" />
              <span>{c.label}</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-white/[0.1] bg-[#0b0b0f] p-4 space-y-2 text-xs">
        <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
          <span>{lang === 'en' ? 'ACTIVE SYNC TOPOLOGY' : 'TOPOLOGÍA ACTIVA DE SINCRONIZACIÓN'}</span>
          <span className="text-[#e5c787]">
            {enabled.length} / {connectors.length} {lang === 'en' ? 'connected' : 'conectados'}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2 pt-2">
          {connectors
            .filter((c) => enabled.includes(c.id))
            .map((c, idx, arr) => (
              <React.Fragment key={c.id}>
                <span className="px-2.5 py-1 rounded bg-[#14141b] border border-white/[0.1] text-zinc-100 font-medium">
                  {c.label}
                </span>
                {idx < arr.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-[#d4af6a]" />}
              </React.Fragment>
            ))}
          {enabled.length === 0 && (
            <span className="text-zinc-500">
              {lang === 'en' ? 'Toggle at least one platform above.' : 'Activá al menos una herramienta arriba.'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

/* 15. PROCESAMIENTO DOCUMENTAL */
const DocumentProcessingDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const [docType, setDocType] = useState<'invoice' | 'delivery'>('invoice');
  const [approved, setApproved] = useState(false);

  const sample =
    docType === 'invoice'
      ? {
          file: 'Factura_A_0004-00018422_Ejemplo.pdf',
          fields: [
            { k: lang === 'en' ? 'Vendor' : 'Proveedor', v: 'Suministros Industriales Sur S.A. (Ej.)' },
            { k: lang === 'en' ? 'Document #' : 'Comprobante', v: 'FA-0004-00018422' },
            { k: lang === 'en' ? 'Issue Date' : 'Fecha', v: '2026-09-14' },
            { k: lang === 'en' ? 'Total Amount' : 'Total', v: 'ARS 1.482.500,00' },
          ],
        }
      : {
          file: 'Remito_Logistica_R-00921_Ejemplo.pdf',
          fields: [
            { k: lang === 'en' ? 'Carrier' : 'Transporte', v: 'Expreso Centro (Ej.)' },
            { k: lang === 'en' ? 'Delivery Note #' : 'Remito Nº', v: 'R-00921' },
            { k: lang === 'en' ? 'Packages' : 'Bultos', v: '12 cajas · 184 kg' },
            { k: lang === 'en' ? 'Destination' : 'Depósito', v: 'Planta Norte — Recepción' },
          ],
        };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {(['invoice', 'delivery'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setDocType(t);
              setApproved(false);
            }}
            className={`px-3 py-1.5 rounded text-xs cursor-pointer ${
              docType === t
                ? 'bg-[#d4af6a] text-[#09090b] font-semibold'
                : 'bg-white/[0.06] text-zinc-300'
            }`}
          >
            {t === 'invoice'
              ? lang === 'en'
                ? 'Sample Invoice PDF'
                : 'Factura de ejemplo (PDF)'
              : lang === 'en'
              ? 'Sample Delivery Note'
              : 'Remito de ejemplo (PDF)'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs">
        <div className="md:col-span-5 rounded-lg border border-white/[0.09] bg-[#121218] p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center gap-2 text-zinc-200 font-semibold">
            <FileText className="w-4 h-4 text-[#d4af6a] shrink-0" />
            <span className="truncate">{sample.file}</span>
          </div>
          <p className="text-zinc-400 leading-relaxed">
            {lang === 'en'
              ? 'Input file parsed into structured fields ready for human review and export.'
              : 'Archivo original interpretado en campos estructurados listos para revisar y exportar.'}
          </p>
        </div>

        <div className="md:col-span-7 rounded-lg border border-white/[0.1] bg-[#0b0b0f] p-4 space-y-2.5">
          {sample.fields.map((f) => (
            <div key={f.k} className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-1.5">
              <span className="font-mono text-zinc-400">{f.k}</span>
              <span className="text-zinc-100 font-medium text-right">{f.v}</span>
            </div>
          ))}
          <div className="pt-1 flex items-center justify-between gap-2">
            {approved ? (
              <span className="text-emerald-400 inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {lang === 'en' ? 'Verified & ready to export (demo)' : 'Validado y listo para exportar (demo)'}
              </span>
            ) : (
              <span className="text-zinc-500">
                {lang === 'en' ? 'Pending operator check' : 'Pendiente de revisión humana'}
              </span>
            )}
            <button
              type="button"
              onClick={() => setApproved(true)}
              className="px-3 py-1.5 rounded bg-[#d4af6a] text-[#09090b] font-semibold cursor-pointer hover:bg-[#e5c787]"
            >
              {lang === 'en' ? 'Approve extraction' : 'Aprobar datos'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const AutomationDemos: React.FC<DemoProps> = ({ serviceId, lang }) => {
  switch (serviceId) {
    case 'automatizacion-procesos':
      return <ProcessAutomationDemo lang={lang} />;
    case 'chatbots':
      return <ChatbotDemo lang={lang} />;
    case 'asistentes-ia':
      return <AiAssistantDemo lang={lang} />;
    case 'integraciones':
      return <IntegrationsDemo lang={lang} />;
    case 'procesamiento-documental':
      return <DocumentProcessingDemo lang={lang} />;
    default:
      return null;
  }
};

export default AutomationDemos;
