import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Monitor,
  Smartphone,
  Tablet,
} from 'lucide-react';
import { Language, ServiceId } from '../../types';

interface DemoProps {
  serviceId: ServiceId;
  lang: Language;
}

/* 06. SISTEMAS DE GESTIÓN */
const ManagementSystemDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const [view, setView] = useState<'inventory' | 'orders'>('inventory');
  const [stock, setStock] = useState<Record<string, number>>({
    'VAL-204': 14,
    'MOT-088': 3,
    'FIL-112': 28,
  });

  const rows = [
    { sku: 'VAL-204', name: lang === 'en' ? 'Hydraulic Valve 1/2"' : 'Válvula Hidráulica 1/2"', min: 10 },
    { sku: 'MOT-088', name: lang === 'en' ? 'Three-Phase Motor 3HP' : 'Motor Trifásico 3HP', min: 5 },
    { sku: 'FIL-112', name: lang === 'en' ? 'Compressor Air Filter' : 'Filtro Aire Compresor', min: 12 },
  ];

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {(['inventory', 'orders'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setView(k)}
            className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer ${
              view === k ? 'bg-[#d4af6a] text-[#09090b] font-semibold' : 'bg-white/[0.06] text-zinc-300'
            }`}
          >
            {k === 'inventory'
              ? lang === 'en'
                ? 'Stock Control'
                : 'Control de Stock'
              : lang === 'en'
              ? 'Active Orders'
              : 'Pedidos Activos'}
          </button>
        ))}
      </div>

      {view === 'inventory' ? (
        <div className="space-y-2">
          {rows.map((row) => {
            const qty = stock[row.sku];
            const isLow = qty <= row.min;
            return (
              <div
                key={row.sku}
                className="p-3 rounded-lg border border-white/[0.09] bg-[#121218] flex flex-wrap items-center justify-between gap-3 text-xs"
              >
                <div>
                  <span className="font-mono text-[#d4af6a] mr-2">{row.sku}</span>
                  <span className="font-semibold text-white">{row.name}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span
                    className={`px-2 py-0.5 rounded font-mono text-[11px] ${
                      isLow
                        ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                        : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                    }`}
                  >
                    {qty} u. · {isLow ? (lang === 'en' ? 'Low' : 'Reponer') : 'OK'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStock((s) => ({ ...s, [row.sku]: Math.max(0, s[row.sku] - 1) }))}
                    className="px-2 py-1 rounded bg-white/[0.08] text-white cursor-pointer hover:bg-white/[0.15]"
                  >
                    -1
                  </button>
                  <button
                    type="button"
                    onClick={() => setStock((s) => ({ ...s, [row.sku]: s[row.sku] + 5 }))}
                    className="px-2 py-1 rounded bg-white/[0.08] text-white cursor-pointer hover:bg-white/[0.15]"
                  >
                    +5
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          {[
            { id: '#OC-401', client: 'Metalúrgica Sur (Ej.)', status: lang === 'en' ? 'Picking' : 'En preparación' },
            { id: '#OC-402', client: 'Distribuidora Este (Ej.)', status: lang === 'en' ? 'Ready to ship' : 'Listo para despacho' },
            { id: '#OC-403', client: 'Taller Norte (Ej.)', status: lang === 'en' ? 'Delivered' : 'Entregado' },
          ].map((ord) => (
            <div key={ord.id} className="p-3.5 rounded-lg border border-white/[0.09] bg-[#121218] space-y-1">
              <span className="font-mono text-[#e5c787]">{ord.id}</span>
              <p className="font-semibold text-white">{ord.client}</p>
              <p className="text-zinc-400">{ord.status}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* 07. CRM */
const CrmDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  type Stage = 'lead' | 'quote' | 'won';
  const [deals, setDeals] = useState<{ id: string; company: string; owner: string; stage: Stage }[]>([
    { id: 'd1', company: 'Constructora Delta (Ej.)', owner: 'M. Paz', stage: 'lead' },
    { id: 'd2', company: 'Clínica Litoral (Ej.)', owner: 'L. Ríos', stage: 'quote' },
    { id: 'd3', company: 'Logística Pampa (Ej.)', owner: 'M. Paz', stage: 'won' },
  ]);

  const advanceDeal = (id: string) => {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const next: Stage = d.stage === 'lead' ? 'quote' : d.stage === 'quote' ? 'won' : 'lead';
        return { ...d, stage: next };
      })
    );
  };

  const stages: { id: Stage; label: string }[] = [
    { id: 'lead', label: lang === 'en' ? '01 Inquiry' : '01 Consulta' },
    { id: 'quote', label: lang === 'en' ? '02 Proposal Sent' : '02 Presupuesto' },
    { id: 'won', label: lang === 'en' ? '03 Confirmed' : '03 Cerrado' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      {stages.map((st) => {
        const items = deals.filter((d) => d.stage === st.id);
        return (
          <div key={st.id} className="rounded-lg border border-white/[0.09] bg-[#0b0b0f] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-[#e5c787]">
              <span>{st.label}</span>
              <span className="text-zinc-400">{items.length}</span>
            </div>
            {items.length === 0 ? (
              <p className="text-[11px] text-zinc-500 py-3">
                {lang === 'en' ? 'No sample deals in stage' : 'Sin oportunidades en etapa'}
              </p>
            ) : (
              items.map((deal) => (
                <div
                  key={deal.id}
                  className="p-3 rounded border border-white/[0.08] bg-[#14141b] space-y-2 text-xs"
                >
                  <p className="font-semibold text-white">{deal.company}</p>
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span>{deal.owner}</span>
                    <button
                      type="button"
                      onClick={() => advanceDeal(deal.id)}
                      className="inline-flex items-center gap-1 text-[#e5c787] hover:underline cursor-pointer"
                    >
                      <span>{lang === 'en' ? 'Move' : 'Avanzar'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        );
      })}
    </div>
  );
};

/* 08. TURNOS Y RESERVAS */
const BookingDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const days =
    lang === 'en'
      ? ['Tue 14', 'Wed 15', 'Thu 16']
      : ['Mar 14', 'Mié 15', 'Jue 16'];
  const slots = ['09:30', '11:00', '14:30', '16:00'];

  const [selectedDay, setSelectedDay] = useState(days[0]);
  const [selectedSlot, setSelectedSlot] = useState('11:00');
  const [booked, setBooked] = useState(false);

  return (
    <div className="rounded-lg border border-white/[0.09] bg-[#0b0b0f] p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 font-mono text-[#e5c787]">
          <Calendar className="w-3.5 h-3.5" />
          {lang === 'en' ? 'Sample Consultation · 45 min' : 'Consulta de Evaluación · 45 min'}
        </span>
        <div className="flex gap-1.5">
          {days.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => {
                setSelectedDay(d);
                setBooked(false);
              }}
              className={`px-2.5 py-1 rounded cursor-pointer ${
                selectedDay === d
                  ? 'bg-[#d4af6a] text-[#09090b] font-semibold'
                  : 'bg-white/[0.06] text-zinc-300'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {slots.map((slot) => (
          <button
            key={slot}
            type="button"
            onClick={() => {
              setSelectedSlot(slot);
              setBooked(false);
            }}
            className={`py-2 rounded text-xs font-mono cursor-pointer border transition-colors ${
              selectedSlot === slot
                ? 'border-[#d4af6a] bg-[#d4af6a]/15 text-[#e5c787] font-semibold'
                : 'border-white/[0.09] bg-[#131319] text-zinc-300 hover:border-white/25'
            }`}
          >
            {slot} hs
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/[0.08]">
        {booked ? (
          <p className="text-xs text-emerald-400 inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {lang === 'en'
              ? `Simulated booking confirmed for ${selectedDay} at ${selectedSlot}.`
              : `Reserva simulada confirmada para ${selectedDay} a las ${selectedSlot} hs.`}
          </p>
        ) : (
          <p className="text-xs text-zinc-400">
            {lang === 'en'
              ? `Selected slot: ${selectedDay} · ${selectedSlot}`
              : `Horario elegido: ${selectedDay} · ${selectedSlot} hs`}
          </p>
        )}
        <button
          type="button"
          onClick={() => setBooked(true)}
          className="px-4 py-2 rounded bg-[#d4af6a] text-[#09090b] text-xs font-semibold cursor-pointer hover:bg-[#e5c787]"
        >
          {lang === 'en' ? 'Confirm sample slot' : 'Confirmar turno (demo)'}
        </button>
      </div>
    </div>
  );
};

/* 09. APLICACIONES WEB */
const WebAppDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const containerWidth =
    device === 'desktop' ? 'w-full' : device === 'tablet' ? 'max-w-md mx-auto' : 'max-w-[270px] mx-auto';

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="text-xs font-mono text-zinc-400">
          {lang === 'en' ? 'Adaptive viewport preview:' : 'Previsualización adaptable:'}
        </span>
        <div className="inline-flex gap-1 bg-[#0b0b0f] p-1 rounded border border-white/[0.1]">
          {[
            { id: 'desktop' as const, icon: Monitor, label: lang === 'en' ? 'Desktop' : 'Escritorio' },
            { id: 'tablet' as const, icon: Tablet, label: 'Tablet' },
            { id: 'mobile' as const, icon: Smartphone, label: lang === 'en' ? 'Mobile' : 'Celular' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setDevice(item.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs cursor-pointer ${
                  device === item.id
                    ? 'bg-[#d4af6a] text-[#09090b] font-semibold'
                    : 'text-zinc-300 hover:bg-white/[0.08]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={`transition-all duration-200 ${containerWidth}`}>
        <div className="rounded-lg border border-white/[0.12] bg-[#0b0b0f] p-4 space-y-3">
          <div className="flex items-center justify-between text-xs border-b border-white/[0.08] pb-2">
            <span className="font-semibold text-white">
              {lang === 'en' ? 'Client & Field Portal' : 'Portal de Clientes / Campo'}
            </span>
            <span className="font-mono text-[11px] text-[#e5c787]">PWA</span>
          </div>
          <div className={`grid gap-2.5 ${device === 'mobile' ? 'grid-cols-1' : 'grid-cols-2'}`}>
            <div className="p-3 rounded bg-[#131319] border border-white/[0.08] text-xs">
              <p className="text-zinc-400 text-[11px]">
                {lang === 'en' ? 'Active Requests' : 'Trámites activos'}
              </p>
              <p className="text-base font-bold font-mono text-white mt-0.5">04</p>
            </div>
            <div className="p-3 rounded bg-[#131319] border border-white/[0.08] text-xs">
              <p className="text-zinc-400 text-[11px]">
                {lang === 'en' ? 'Ready Reports (PDF)' : 'Informes listos (PDF)'}
              </p>
              <p className="text-base font-bold font-mono text-[#e5c787] mt-0.5">12</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 10. PLATAFORMAS Y MVP */
const MvpPlatformDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const [phase, setPhase] = useState<'v1' | 'v2' | 'v3'>('v1');

  const phases = {
    v1: {
      title: lang === 'en' ? 'Phase 1 — Launchable MVP Core' : 'Etapa 1 — Núcleo MVP Lanzable',
      goal:
        lang === 'en'
          ? 'Validate core user value quickly without bloated scope.'
          : 'Validar el valor central con primeros usuarios reales sin sobredimensionar.',
      modules:
        lang === 'en'
          ? ['Authentication & roles', 'Core problem workflow', 'Essential admin console']
          : ['Registro, acceso y roles', 'Flujo principal del producto', 'Panel administrativo base'],
    },
    v2: {
      title: lang === 'en' ? 'Phase 2 — Commercial Growth' : 'Etapa 2 — Crecimiento Comercial',
      goal:
        lang === 'en'
          ? 'Layer billing, analytics, and automated onboarding once traction is confirmed.'
          : 'Incorporar pagos recurrentes, métricas de uso y mejoras guiadas por feedback real.',
      modules:
        lang === 'en'
          ? ['Recurring subscriptions', 'Automated email triggers', 'Usage reporting']
          : ['Suscripciones y cobros', 'Notificaciones automáticas', 'Reportes de actividad'],
    },
    v3: {
      title: lang === 'en' ? 'Phase 3 — Scale & Ecosystem' : 'Etapa 3 — Escala e Integraciones',
      goal:
        lang === 'en'
          ? 'Expand into multi-tenant accounts, public APIs, and enterprise permissions.'
          : 'Escalar a arquitectura multi-empresa, API pública y módulos avanzados.',
      modules:
        lang === 'en'
          ? ['Multi-tenant workspaces', 'External API & webhooks', 'Advanced role audit']
          : ['Espacios multi-empresa', 'API y webhooks externos', 'Auditoría avanzada'],
    },
  };

  const active = phases[phase];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        {(['v1', 'v2', 'v3'] as const).map((p, idx) => (
          <button
            key={p}
            type="button"
            onClick={() => setPhase(p)}
            className={`py-2 px-3 rounded text-xs font-mono cursor-pointer transition-colors ${
              phase === p
                ? 'bg-[#d4af6a] text-[#09090b] font-semibold'
                : 'bg-white/[0.06] text-zinc-300 hover:bg-white/[0.12]'
            }`}
          >
            V{idx + 1} · {p === 'v1' ? 'MVP' : p === 'v2' ? (lang === 'en' ? 'Growth' : 'Evolución') : (lang === 'en' ? 'Scale' : 'Escala')}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-white/[0.09] bg-[#0b0b0f] p-4 space-y-3">
        <div>
          <h4 className="text-sm font-bold text-white">{active.title}</h4>
          <p className="text-xs text-zinc-400 mt-1">{active.goal}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {active.modules.map((mod) => (
            <div key={mod} className="p-2.5 rounded bg-[#14141b] border border-white/[0.08] text-xs text-zinc-200 flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af6a] shrink-0" />
              <span>{mod}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const SystemsDemos: React.FC<DemoProps> = ({ serviceId, lang }) => {
  switch (serviceId) {
    case 'sistemas-gestion':
      return <ManagementSystemDemo lang={lang} />;
    case 'crm':
      return <CrmDemo lang={lang} />;
    case 'turnos-reservas':
      return <BookingDemo lang={lang} />;
    case 'aplicaciones-web':
      return <WebAppDemo lang={lang} />;
    case 'plataformas-mvp':
      return <MvpPlatformDemo lang={lang} />;
    default:
      return null;
  }
};

export default SystemsDemos;
