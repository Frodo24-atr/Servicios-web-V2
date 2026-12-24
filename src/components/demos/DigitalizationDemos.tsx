import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  QrCode,
  Wrench,
} from 'lucide-react';
import { Language, ServiceId } from '../../types';

interface DemoProps {
  serviceId: ServiceId;
  lang: Language;
}

/* 16. GESTIÓN DOCUMENTAL */
const DocumentManagementDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const [cat, setCat] = useState<'all' | 'staff' | 'fleet' | 'plant'>('all');

  const docs = [
    {
      id: 'DOC-104',
      title: lang === 'en' ? 'Contractor Safety Insurance (Sample)' : 'Póliza ART Contratistas (Ej.)',
      cat: 'staff' as const,
      version: 'v3',
      status: lang === 'en' ? 'Valid' : 'Vigente',
      ok: true,
    },
    {
      id: 'DOC-211',
      title: lang === 'en' ? 'Fleet Inspection Certificate Unit 04' : 'Habilitación VTV Unidad 04 (Ej.)',
      cat: 'fleet' as const,
      version: 'v2',
      status: lang === 'en' ? 'Review needed' : 'Por actualizar',
      ok: false,
    },
    {
      id: 'DOC-309',
      title: lang === 'en' ? 'Electrical Panel Layout — Line B' : 'Plano Tablero Eléctrico — Línea B (Ej.)',
      cat: 'plant' as const,
      version: 'v4',
      status: lang === 'en' ? 'Valid' : 'Vigente',
      ok: true,
    },
  ];

  const visible = cat === 'all' ? docs : docs.filter((d) => d.cat === cat);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: 'all' as const, label: lang === 'en' ? 'All Files' : 'Todos' },
          { id: 'staff' as const, label: lang === 'en' ? 'Staff' : 'Personal' },
          { id: 'fleet' as const, label: lang === 'en' ? 'Fleet' : 'Flota' },
          { id: 'plant' as const, label: lang === 'en' ? 'Plant' : 'Planta' },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setCat(f.id)}
            className={`px-3 py-1.5 rounded text-xs cursor-pointer ${
              cat === f.id ? 'bg-[#d4af6a] text-[#09090b] font-semibold' : 'bg-white/[0.06] text-zinc-300'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {visible.map((doc) => (
          <div
            key={doc.id}
            className="p-3.5 rounded-lg border border-white/[0.09] bg-[#121218] flex flex-wrap items-center justify-between gap-2 text-xs"
          >
            <div className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-[#d4af6a] shrink-0" />
              <div>
                <p className="font-semibold text-white">{doc.title}</p>
                <p className="font-mono text-[11px] text-zinc-400">
                  {doc.id} · {doc.version}
                </p>
              </div>
            </div>
            <span
              className={`px-2.5 py-1 rounded font-mono text-[11px] ${
                doc.ok
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                  : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
              }`}
            >
              {doc.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 17. CONTROL DE VENCIMIENTOS */
const ExpirationControlDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const [items, setItems] = useState([
    {
      id: 'exp1',
      name: lang === 'en' ? 'Fire Extinguisher Recharge — Bay 2' : 'Recarga Matafuegos — Nave 2 (Ej.)',
      owner: 'Seguridad / Op.',
      daysLeft: 6,
      renewed: false,
    },
    {
      id: 'exp2',
      name: lang === 'en' ? 'Commercial Vehicle Insurance #07' : 'Seguro Flota Camión #07 (Ej.)',
      owner: 'Administración',
      daysLeft: 18,
      renewed: false,
    },
    {
      id: 'exp3',
      name: lang === 'en' ? 'Scale Calibration Certificate' : 'Calibración Balanza Planta (Ej.)',
      owner: 'Calidad',
      daysLeft: 64,
      renewed: false,
    },
  ]);

  const markRenewed = (id: string) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, renewed: true, daysLeft: 365 } : it))
    );
  };

  return (
    <div className="space-y-2.5">
      {items.map((it) => {
        const level =
          it.daysLeft <= 10
            ? { cls: 'text-red-300 bg-red-500/15 border-red-500/30', tag: lang === 'en' ? 'Urgent' : 'Crítico' }
            : it.daysLeft <= 30
            ? { cls: 'text-amber-300 bg-amber-500/15 border-amber-500/30', tag: lang === 'en' ? 'Due soon' : 'Próximo' }
            : { cls: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30', tag: lang === 'en' ? 'Valid' : 'Vigente' };

        return (
          <div
            key={it.id}
            className="p-3.5 rounded-lg border border-white/[0.09] bg-[#121218] flex flex-wrap items-center justify-between gap-3 text-xs"
          >
            <div>
              <p className="font-semibold text-white">{it.name}</p>
              <p className="text-zinc-400 mt-0.5">
                {it.owner} ·{' '}
                <span className="font-mono">
                  {it.daysLeft} {lang === 'en' ? 'days left' : 'días restantes'}
                </span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 rounded border font-mono text-[11px] ${level.cls}`}>
                {level.tag}
              </span>
              {!it.renewed && it.daysLeft <= 30 && (
                <button
                  type="button"
                  onClick={() => markRenewed(it.id)}
                  className="px-2.5 py-1 rounded bg-[#d4af6a] text-[#09090b] font-semibold cursor-pointer hover:bg-[#e5c787]"
                >
                  {lang === 'en' ? 'Log renewal' : 'Registrar renovación'}
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* 18. MANTENIMIENTO INDUSTRIAL (DEMO ESPECIALIZADA) */
const IndustrialMaintenanceDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const machines = [
    {
      code: 'EQ-CP14',
      name: lang === 'en' ? 'Screw Air Compressor 30HP' : 'Compresor a Tornillo 30HP',
      area: lang === 'en' ? 'Utilities Room' : 'Sala de Servicios',
      status: 'preventive' as const,
      hours: '4.820 hs',
      spares: lang === 'en' ? 'Oil Filter FIL-112 · Belt B-48' : 'Filtro Aceite FIL-112 · Correa B-48',
      lastOrder: lang === 'en' ? 'Preventive service scheduled (500h cycle)' : 'Preventivo programado (ciclo 500 hs)',
    },
    {
      code: 'EQ-TN02',
      name: lang === 'en' ? 'CNC Lathe — Bay A' : 'Torno CNC — Nave A',
      area: lang === 'en' ? 'Machining' : 'Mecanizado',
      status: 'corrective' as const,
      hours: '11.340 hs',
      spares: lang === 'en' ? 'Limit Switch SW-09 · Seal Kit' : 'Fin de carrera SW-09 · Kit retenes',
      lastOrder: lang === 'en' ? 'Open corrective WO #OT-284 · Assigned: J. Morales' : 'OT Correctiva #OT-284 abierta · Resp: J. Morales',
    },
    {
      code: 'EQ-PG01',
      name: lang === 'en' ? 'Overhead Crane 5T' : 'Puente Grúa 5 Ton',
      area: lang === 'en' ? 'Dispatch Bay' : 'Expedición',
      status: 'operational' as const,
      hours: '2.190 hs',
      spares: lang === 'en' ? 'Brake Pads FR-50 · Pendant Cable' : 'Pastillas Freno FR-50 · Botonera',
      lastOrder: lang === 'en' ? 'Monthly inspection completed & signed' : 'Checklist mensual completo y aprobado',
    },
  ];

  const [selectedCode, setSelectedCode] = useState('EQ-CP14');
  const [closedCodes, setClosedCodes] = useState<string[]>([]);

  const active = machines.find((m) => m.code === selectedCode) ?? machines[0];
  const isClosedNow = closedCodes.includes(active.code);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-5 space-y-2">
        {machines.map((m) => {
          const isSelected = m.code === selectedCode;
          const closed = closedCodes.includes(m.code);
          const badge =
            closed || m.status === 'operational'
              ? { txt: lang === 'en' ? 'Operational' : 'Operativo', cls: 'text-emerald-300' }
              : m.status === 'corrective'
              ? { txt: lang === 'en' ? 'Corrective WO' : 'OT Correctiva', cls: 'text-red-300' }
              : { txt: lang === 'en' ? 'Preventive Due' : 'Preventivo', cls: 'text-amber-300' };

          return (
            <button
              key={m.code}
              type="button"
              onClick={() => setSelectedCode(m.code)}
              className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer text-xs ${
                isSelected
                  ? 'border-[#d4af6a] bg-[#d4af6a]/12'
                  : 'border-white/[0.09] bg-[#121218] hover:bg-white/[0.06]'
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#e5c787]">{m.code}</span>
                <span className={badge.cls}>{badge.txt}</span>
              </div>
              <p className="font-semibold text-white mt-1">{m.name}</p>
              <p className="text-zinc-400 text-[11px]">{m.area}</p>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7 rounded-lg border border-white/[0.1] bg-[#0b0b0f] p-4 space-y-3 text-xs">
        <div className="flex items-start justify-between gap-3 border-b border-white/[0.08] pb-3">
          <div>
            <span className="font-mono text-[11px] text-[#e5c787]">
              {active.code} · {active.area}
            </span>
            <h4 className="text-sm font-bold text-white mt-0.5">{active.name}</h4>
          </div>
          <div className="p-2 rounded bg-[#14141b] border border-[#d4af6a]/35 text-[#e5c787] flex items-center gap-1.5 font-mono text-[10px]">
            <QrCode className="w-4 h-4" />
            <span>QR ID</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="p-2.5 rounded bg-[#121218] border border-white/[0.07]">
            <span className="block text-[10px] font-mono text-zinc-400">
              {lang === 'en' ? 'RUNNING HOURS (SAMPLE)' : 'HORAS DE MARCHA (EJ.)'}
            </span>
            <span className="font-mono font-semibold text-white">{active.hours}</span>
          </div>
          <div className="p-2.5 rounded bg-[#121218] border border-white/[0.07]">
            <span className="block text-[10px] font-mono text-zinc-400">
              {lang === 'en' ? 'LINKED SPARE PARTS' : 'REPUESTOS ASOCIADOS'}
            </span>
            <span className="text-zinc-200">{active.spares}</span>
          </div>
        </div>

        <div className="p-3 rounded bg-[#13131b] border border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-zinc-200">
            <Wrench className="w-4 h-4 text-[#d4af6a] shrink-0" />
            <span>
              {isClosedNow
                ? lang === 'en'
                  ? 'Work order logged as completed (local demo)'
                  : 'Orden registrada como finalizada (simulación local)'
                : active.lastOrder}
            </span>
          </div>
          {!isClosedNow && active.status !== 'operational' && (
            <button
              type="button"
              onClick={() => setClosedCodes((prev) => [...prev, active.code])}
              className="px-3 py-1.5 rounded bg-[#d4af6a] text-[#09090b] font-semibold cursor-pointer hover:bg-[#e5c787]"
            >
              {lang === 'en' ? 'Close work order' : 'Cerrar orden (demo)'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

/* 19. PROCESOS OPERATIVOS */
const OperationalProcessDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const initialChecks = [
    lang === 'en' ? 'Inbound quantity matches delivery slip' : 'Control de bultos contra remito',
    lang === 'en' ? 'Packaging integrity photo uploaded' : 'Registro fotográfico de recepción',
    lang === 'en' ? 'Batch & location assigned in warehouse' : 'Ubicación y lote asignados en depósito',
  ];

  const [checked, setChecked] = useState<number[]>([0, 1]);
  const [flagged, setFlagged] = useState(false);
  const [approved, setApproved] = useState(false);

  const toggleIdx = (i: number) => {
    setApproved(false);
    setChecked((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  };

  return (
    <div className="rounded-lg border border-white/[0.1] bg-[#0b0b0f] p-4 space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-semibold text-white">
          <ClipboardCheck className="w-4 h-4 text-[#d4af6a]" />
          {lang === 'en' ? 'Digital Receiving Checklist (Sample)' : 'Checklist Digital de Recepción (Ejemplo)'}
        </span>
        <span className="font-mono text-[#e5c787]">
          {checked.length}/{initialChecks.length} {lang === 'en' ? 'verified' : 'verificados'}
        </span>
      </div>

      <div className="space-y-2">
        {initialChecks.map((label, idx) => {
          const isChecked = checked.includes(idx);
          return (
            <button
              key={label}
              type="button"
              onClick={() => toggleIdx(idx)}
              className="w-full text-left p-2.5 rounded border border-white/[0.08] bg-[#121218] hover:bg-white/[0.06] flex items-center gap-2.5 cursor-pointer"
            >
              <span
                className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                  isChecked ? 'bg-[#d4af6a] border-[#d4af6a] text-[#09090b]' : 'border-zinc-500'
                }`}
              >
                {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
              </span>
              <span className={isChecked ? 'text-white' : 'text-zinc-400'}>{label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/[0.08]">
        <button
          type="button"
          onClick={() => setFlagged((f) => !f)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded border cursor-pointer ${
            flagged
              ? 'border-amber-400/50 bg-amber-500/15 text-amber-200'
              : 'border-white/[0.1] bg-white/[0.04] text-zinc-300'
          }`}
        >
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>{flagged ? (lang === 'en' ? 'Deviation flagged' : 'Desvío reportado') : lang === 'en' ? 'Flag issue' : 'Reportar desvío'}</span>
        </button>

        {approved ? (
          <span className="text-emerald-400 inline-flex items-center gap-1.5 font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            {lang === 'en' ? 'Approved by Supervisor (demo)' : 'Aprobado por Jefatura (demo)'}
          </span>
        ) : (
          <button
            type="button"
            disabled={checked.length < initialChecks.length}
            onClick={() => setApproved(true)}
            className="px-3.5 py-1.5 rounded bg-[#d4af6a] text-[#09090b] font-semibold cursor-pointer hover:bg-[#e5c787] disabled:opacity-40"
          >
            {lang === 'en' ? 'Submit for approval' : 'Enviar a aprobación'}
          </button>
        )}
      </div>
    </div>
  );
};

/* 20. DASHBOARDS E INTELIGENCIA DE NEGOCIO */
const DashboardsDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const [branch, setBranch] = useState<'all' | 'north' | 'central'>('all');

  const datasets = {
    all: {
      bars: [48, 62, 55, 74, 68, 82],
      orders: '142',
      onTime: '94%',
      open: '09',
    },
    north: {
      bars: [32, 40, 38, 46, 44, 52],
      orders: '86',
      onTime: '96%',
      open: '04',
    },
    central: {
      bars: [16, 22, 17, 28, 24, 30],
      orders: '56',
      onTime: '91%',
      open: '05',
    },
  };

  const months = lang === 'en' ? ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'] : ['Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep'];
  const current = datasets[branch];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-mono text-zinc-400">
          {lang === 'en' ? 'Filter fictitious sample data:' : 'Filtrar datos demostrativos:'}
        </span>
        <div className="flex gap-1.5">
          {[
            { id: 'all' as const, label: lang === 'en' ? 'All Sites' : 'Todas las sedes' },
            { id: 'north' as const, label: lang === 'en' ? 'North Plant' : 'Planta Norte' },
            { id: 'central' as const, label: lang === 'en' ? 'Central Branch' : 'Sede Centro' },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBranch(b.id)}
              className={`px-2.5 py-1 rounded cursor-pointer ${
                branch === b.id ? 'bg-[#d4af6a] text-[#09090b] font-semibold' : 'bg-white/[0.06] text-zinc-300'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-lg border border-white/[0.09] bg-[#121218]">
          <span className="block text-[10px] font-mono text-zinc-400">
            {lang === 'en' ? 'ORDERS CLOSED (SAMPLE)' : 'ÓRDENES CERRADAS (EJ.)'}
          </span>
          <span className="text-lg font-bold font-mono text-white tabular-nums">{current.orders}</span>
        </div>
        <div className="p-3 rounded-lg border border-white/[0.09] bg-[#121218]">
          <span className="block text-[10px] font-mono text-zinc-400">
            {lang === 'en' ? 'ON-TIME COMPLIANCE (EJ.)' : 'CUMPLIMIENTO EN FECHA (EJ.)'}
          </span>
          <span className="text-lg font-bold font-mono text-[#e5c787] tabular-nums">{current.onTime}</span>
        </div>
        <div className="p-3 rounded-lg border border-white/[0.09] bg-[#121218]">
          <span className="block text-[10px] font-mono text-zinc-400">
            {lang === 'en' ? 'PENDING ITEMS (SAMPLE)' : 'PENDIENTES ACTIVOS (EJ.)'}
          </span>
          <span className="text-lg font-bold font-mono text-zinc-200 tabular-nums">{current.open}</span>
        </div>
      </div>

      <div className="rounded-lg border border-white/[0.09] bg-[#0b0b0f] p-4">
        <div className="grid grid-cols-6 gap-3 items-end h-32">
          {current.bars.map((val, idx) => (
            <div key={months[idx]} className="flex flex-col items-center gap-1.5 h-full justify-end">
              <span className="text-[10px] font-mono text-zinc-400 tabular-nums">{val}</span>
              <div
                style={{ height: `${Math.round((val / 90) * 100)}%` }}
                className="w-full max-w-[36px] rounded-t bg-gradient-to-t from-[#9a6f26] to-[#e5c787] transition-all duration-300"
              />
              <span className="text-[10px] font-mono text-zinc-400">{months[idx]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const DigitalizationDemos: React.FC<DemoProps> = ({ serviceId, lang }) => {
  switch (serviceId) {
    case 'gestion-documental':
      return <DocumentManagementDemo lang={lang} />;
    case 'control-vencimientos':
      return <ExpirationControlDemo lang={lang} />;
    case 'mantenimiento-industrial':
      return <IndustrialMaintenanceDemo lang={lang} />;
    case 'procesos-operativos':
      return <OperationalProcessDemo lang={lang} />;
    case 'dashboards':
      return <DashboardsDemo lang={lang} />;
    default:
      return null;
  }
};

export default DigitalizationDemos;
