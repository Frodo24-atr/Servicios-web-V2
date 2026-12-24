import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
} from 'lucide-react';
import { Language, ServiceId } from '../../types';

interface DemoProps {
  serviceId: ServiceId;
  lang: Language;
}

/* 01. LANDING PAGES */
const LandingPageDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const [variant, setVariant] = useState<'clinic' | 'remodel'>('clinic');
  const [visitorName, setVisitorName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const content =
    variant === 'clinic'
      ? {
          brand: lang === 'en' ? 'Norte Dental Clinic (Sample)' : 'Clínica Odontológica Norte (Ejemplo)',
          headline:
            lang === 'en'
              ? 'Dental implants & orthodontics with clear upfront evaluation.'
              : 'Implantes y ortodoncia con evaluación clara desde la primera consulta.',
          cta: lang === 'en' ? 'Request evaluation' : 'Solicitar turno de evaluación',
          bullets:
            lang === 'en'
              ? ['Clear treatment guide', 'Direct mobile contact', 'Verified location & hours']
              : ['Guía clara de tratamientos', 'Contacto directo desde móvil', 'Ubicación y horarios visibles'],
        }
      : {
          brand: lang === 'en' ? 'Sur Renovations Studio (Sample)' : 'Estudio Sur Reformas (Ejemplo)',
          headline:
            lang === 'en'
              ? 'Kitchen and home renovations with structured scope and timeline.'
              : 'Reformas integrales de cocinas y viviendas con alcance claro por etapas.',
          cta: lang === 'en' ? 'Request project estimate' : 'Pedir presupuesto estimado',
          bullets:
            lang === 'en'
              ? ['Organized before/after gallery', 'Fast quote intake form', 'Service coverage map']
              : ['Galería ordenada de obras', 'Formulario breve de calificación', 'Zona de cobertura clara'],
        };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-mono text-zinc-400">
          {lang === 'en' ? 'Switch sample offer:' : 'Cambiar rubro ilustrativo:'}
        </span>
        <div className="flex gap-2">
          {(['clinic', 'remodel'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setVariant(key);
                setSubmitted(false);
              }}
              className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer transition-colors ${
                variant === key
                  ? 'bg-[#d4af6a] text-[#09090b] font-semibold'
                  : 'bg-white/[0.06] text-zinc-300 hover:bg-white/[0.12]'
              }`}
            >
              {key === 'clinic'
                ? lang === 'en'
                  ? 'Healthcare Clinic'
                  : 'Clínica / Salud'
                : lang === 'en'
                ? 'Renovations'
                : 'Reformas / Obra'}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-white/[0.1] bg-[#0b0b0f] overflow-hidden">
        <div className="px-4 py-2.5 border-b border-white/[0.08] flex items-center justify-between text-xs text-zinc-400">
          <span className="font-semibold text-zinc-200">{content.brand}</span>
          <span className="font-mono text-[11px] text-[#e5c787]">HTTPS · MOBILE-FIRST</span>
        </div>

        <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-7 space-y-3">
            <h4 className="text-lg font-bold text-white leading-snug">{content.headline}</h4>
            <ul className="space-y-1.5 text-xs text-zinc-300">
              {content.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#d4af6a] shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5 rounded-md border border-white/[0.1] bg-[#131319] p-4 space-y-3">
            {submitted ? (
              <div className="space-y-2 text-xs">
                <p className="font-semibold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  {lang === 'en' ? 'Simulated lead captured' : 'Consulta simulada registrada'}
                </p>
                <p className="text-zinc-400">
                  {lang === 'en'
                    ? `Sample submission for "${visitorName || 'Visitor'}". No real message was sent.`
                    : `Ejemplo para "${visitorName || 'Visitante'}". Simulación local sin envío real.`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setVisitorName('');
                  }}
                  className="text-[#e5c787] underline cursor-pointer"
                >
                  {lang === 'en' ? 'Reset preview' : 'Probar de nuevo'}
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-2.5"
              >
                <label className="block text-[11px] font-mono text-zinc-400">
                  {lang === 'en' ? 'Quick lead capture (simulation)' : 'Formulario directo (simulación)'}
                </label>
                <input
                  type="text"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder={lang === 'en' ? 'Your sample name' : 'Nombre de ejemplo'}
                  className="w-full px-3 py-2 rounded bg-[#09090b] border border-white/[0.12] text-xs text-white focus:outline-none focus:border-[#d4af6a]"
                />
                <button
                  type="submit"
                  className="w-full py-2 px-3 rounded bg-[#d4af6a] text-[#09090b] text-xs font-semibold cursor-pointer hover:bg-[#e5c787] transition-colors"
                >
                  {content.cta}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* 02. WEB CORPORATIVA */
const CorporateWebDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const [tab, setTab] = useState<'home' | 'units' | 'cases' | 'contact'>('home');
  const tabs: { id: 'home' | 'units' | 'cases' | 'contact'; label: string }[] = [
    { id: 'home', label: lang === 'en' ? 'Home' : 'Inicio' },
    { id: 'units', label: lang === 'en' ? 'Business Units' : 'Unidades' },
    { id: 'cases', label: lang === 'en' ? 'Case Studies' : 'Obras y Casos' },
    { id: 'contact', label: lang === 'en' ? 'RFQ Contact' : 'Cotización B2B' },
  ];

  return (
    <div className="rounded-lg border border-white/[0.1] bg-[#0b0b0f] overflow-hidden">
      <div className="px-4 py-3 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-3 bg-[#111116]">
        <span className="text-xs font-bold tracking-wide text-white">
          {lang === 'en' ? 'ANDES INDUSTRIAL ENGINEERING (SAMPLE)' : 'INGENIERÍA ANDES S.R.L. (EJEMPLO)'}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-2.5 py-1 rounded text-xs cursor-pointer transition-colors ${
                tab === item.id
                  ? 'bg-[#d4af6a] text-[#09090b] font-semibold'
                  : 'text-zinc-300 hover:bg-white/[0.08]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 min-h-[195px]">
        {tab === 'home' && (
          <div className="space-y-3">
            <span className="text-[11px] font-mono text-[#e5c787]">/inicio · URL SEO #1</span>
            <h4 className="text-base font-bold text-white">
              {lang === 'en'
                ? 'Institutional overview for B2B buyers and procurement teams.'
                : 'Presentación institucional clara para áreas de compras y licitaciones B2B.'}
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              {lang === 'en'
                ? 'Each service unit links to its own indexable page with technical specifications and direct inquiry routes.'
                : 'Cada unidad de negocio se enlaza a su propia página indexable con especificaciones técnicas y contacto segmentado.'}
            </p>
          </div>
        )}
        {tab === 'units' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {(lang === 'en'
              ? ['Metal Structures', 'Industrial Piping', 'Turnkey Assembly']
              : ['Estructuras Metálicas', 'Cañerías Industriales', 'Montajes Llave en Mano']
            ).map((unit, idx) => (
              <div key={unit} className="p-3 rounded border border-white/[0.09] bg-[#131319] space-y-1">
                <span className="text-[11px] font-mono text-[#d4af6a]">0{idx + 1}</span>
                <p className="text-xs font-semibold text-white">{unit}</p>
                <p className="text-[11px] text-zinc-400">
                  {lang === 'en' ? 'Dedicated SEO URL & spec sheet' : 'URL SEO propia y ficha técnica'}
                </p>
              </div>
            ))}
          </div>
        )}
        {tab === 'cases' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded border border-white/[0.09] bg-[#131319]">
              <p className="font-semibold text-white">
                {lang === 'en' ? 'Logistics Warehouse Expansion (Sample)' : 'Nave Logística Parque Sur (Ejemplo)'}
              </p>
              <p className="text-zinc-400 mt-1">
                {lang === 'en' ? 'Structured scope summary, technical milestones, and photo gallery.' : 'Resumen técnico de alcance, etapas y galería fotográfica ordenada.'}
              </p>
            </div>
            <div className="p-3.5 rounded border border-white/[0.09] bg-[#131319]">
              <p className="font-semibold text-white">
                {lang === 'en' ? 'Process Line Upgrade (Sample)' : 'Adecuación de Línea Productiva (Ejemplo)'}
              </p>
              <p className="text-zinc-400 mt-1">
                {lang === 'en' ? 'Clear documentation ready to share with new corporate prospects.' : 'Documentación limpia lista para compartir con nuevos clientes corporativos.'}
              </p>
            </div>
          </div>
        )}
        {tab === 'contact' && (
          <div className="space-y-2 text-xs">
            <span className="font-mono text-[#e5c787]">/contacto-b2b</span>
            <p className="text-zinc-200 font-semibold">
              {lang === 'en'
                ? 'Segmented inquiry form routing by business unit.'
                : 'Formulario segmentado por unidad de negocio y adjunto de especificaciones.'}
            </p>
            <p className="text-zinc-400">
              {lang === 'en'
                ? 'Prevents generic inbox clutter and directs procurement requests to the right engineer.'
                : 'Evita correos genéricos desordenados y dirige cada pedido al responsable técnico correcto.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

/* 03. E-COMMERCE */
const EcommerceDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const products = [
    {
      id: 'p1',
      name: lang === 'en' ? 'Heavy-Duty Work Lamp' : 'Lámpara de Taller LED',
      variant: lang === 'en' ? '24W · Matte Black' : '24W · Negro Mate',
      price: 45,
    },
    {
      id: 'p2',
      name: lang === 'en' ? 'Modular Tool Organizer' : 'Organizador Modular Pro',
      variant: lang === 'en' ? '6-Tray Steel' : 'Acero · 6 Bandejas',
      price: 78,
    },
    {
      id: 'p3',
      name: lang === 'en' ? 'Thermal Bottle 1L' : 'Termo Acero Inox 1L',
      variant: lang === 'en' ? 'Sandstone Finish' : 'Terminación Arena',
      price: 39,
    },
  ];

  const [cart, setCart] = useState<Record<string, number>>({ p1: 1 });
  const [checkedOut, setCheckedOut] = useState(false);

  const updateQty = (id: string, delta: number) => {
    setCheckedOut(false);
    setCart((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const total = products.reduce((sum, p) => sum + (cart[p.id] ?? 0) * p.price, 0);
  const itemCount = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-7 space-y-2.5">
        {products.map((p) => {
          const qty = cart[p.id] ?? 0;
          return (
            <div
              key={p.id}
              className="p-3.5 rounded-lg border border-white/[0.09] bg-[#121218] flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-sm font-semibold text-white">{p.name}</p>
                <p className="text-xs text-zinc-400">
                  {p.variant} · <span className="font-mono text-[#e5c787]">${p.price} USD</span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Restar"
                  onClick={() => updateQty(p.id, -1)}
                  className="p-1.5 rounded bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-6 text-center text-xs font-mono text-white tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Sumar"
                  onClick={() => updateQty(p.id, 1)}
                  className="p-1.5 rounded bg-[#d4af6a] text-[#09090b] hover:bg-[#e5c787] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="lg:col-span-5 rounded-lg border border-white/[0.1] bg-[#0b0b0f] p-4 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
            <span className="inline-flex items-center gap-1.5 text-zinc-200">
              <ShoppingCart className="w-3.5 h-3.5 text-[#d4af6a]" />
              {lang === 'en' ? 'Sample Cart' : 'Carrito ilustrativo'}
            </span>
            <span>
              {itemCount} {lang === 'en' ? 'items' : 'ítems'}
            </span>
          </div>
          <div className="pt-2 border-t border-white/[0.08] flex items-baseline justify-between">
            <span className="text-xs text-zinc-400">
              {lang === 'en' ? 'Estimated subtotal' : 'Subtotal ilustrativo'}
            </span>
            <span className="text-xl font-bold font-mono text-white tabular-nums">
              ${total} USD
            </span>
          </div>
        </div>

        {checkedOut ? (
          <div className="p-3 rounded bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 space-y-1">
            <p className="font-semibold">
              {lang === 'en' ? 'Simulated order summary ready' : 'Resumen de pedido simulado'}
            </p>
            <p className="text-emerald-200/80">
              {lang === 'en'
                ? 'Local demo only—no payment gateway was charged.'
                : 'Demostración local: no se realizó ningún cobro real.'}
            </p>
          </div>
        ) : (
          <button
            type="button"
            disabled={itemCount === 0}
            onClick={() => setCheckedOut(true)}
            className="w-full py-2.5 px-4 rounded bg-[#d4af6a] text-[#09090b] text-xs font-semibold cursor-pointer hover:bg-[#e5c787] disabled:opacity-40"
          >
            {lang === 'en' ? 'Simulate checkout step' : 'Simular paso de compra'}
          </button>
        )}
      </div>
    </div>
  );
};

/* 04. REDISEÑO WEB */
const RedesignDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const [mode, setMode] = useState<'before' | 'after'>('after');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-mono text-zinc-400">
          {lang === 'en' ? 'Compare conceptual layout:' : 'Comparar ejemplo conceptual:'}
        </span>
        <div className="inline-flex rounded-md border border-white/[0.12] p-0.5 bg-[#0b0b0f]">
          <button
            type="button"
            onClick={() => setMode('before')}
            className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer transition-colors ${
              mode === 'before' ? 'bg-red-500/20 text-red-200' : 'text-zinc-400 hover:text-white'
            }`}
          >
            {lang === 'en' ? 'Before (Outdated)' : 'Antes (Web desactualizada)'}
          </button>
          <button
            type="button"
            onClick={() => setMode('after')}
            className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer transition-colors ${
              mode === 'after' ? 'bg-[#d4af6a] text-[#09090b]' : 'text-zinc-400 hover:text-white'
            }`}
          >
            {lang === 'en' ? 'After (Redesigned)' : 'Después (Rediseño limpio)'}
          </button>
        </div>
      </div>

      {mode === 'before' ? (
        <div className="rounded-lg border border-red-500/30 bg-[#141012] p-5 space-y-3 text-xs">
          <div className="flex flex-wrap gap-2 text-[11px] font-mono text-red-300">
            <span>{lang === 'en' ? '• Tiny mobile text' : '• Texto ilegible en móvil'}</span>
            <span>{lang === 'en' ? '• Heavy uncompressed images' : '• Imágenes pesadas sin optimizar'}</span>
            <span>{lang === 'en' ? '• Hidden contact button' : '• Botón de contacto oculto'}</span>
          </div>
          <div className="p-4 rounded border border-dashed border-red-400/30 bg-black/30 space-y-2">
            <p className="text-zinc-400 text-[11px] uppercase tracking-widest">
              {lang === 'en' ? 'WELCOME TO OUR COMPANY SINCE 2004...' : 'BIENVENIDOS A NUESTRA PÁGINA WEB...'}
            </p>
            <p className="text-zinc-500 text-[11px] leading-tight">
              {lang === 'en'
                ? 'Generic wall of text without value proposition, slow carousel banners, and a 12-field form buried at the bottom.'
                : 'Bloque extenso sin propuesta clara, banners lentos rotando y un formulario de 12 campos escondido al final.'}
            </p>
          </div>
        </div>
      ) : (
        <div className="rounded-lg border border-[#d4af6a]/40 bg-[#0b0b0f] p-5 space-y-3 text-xs">
          <div className="flex flex-wrap gap-3 text-[11px] font-mono text-[#e5c787]">
            <span>{lang === 'en' ? '✓ Clear value headline' : '✓ Propuesta clara arriba'}</span>
            <span>{lang === 'en' ? '✓ Optimized WebP assets' : '✓ Imágenes WebP livianas'}</span>
            <span>{lang === 'en' ? '✓ Direct mobile CTA' : '✓ Contacto visible en 1 toque'}</span>
          </div>
          <div className="p-4 rounded border border-white/[0.1] bg-[#131319] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-bold text-white">
                {lang === 'en'
                  ? 'Clear offer, structured services, fast mobile loading.'
                  : 'Oferta directa, servicios claros y navegación ágil desde el celular.'}
              </p>
              <p className="text-zinc-400">
                {lang === 'en'
                  ? 'Hierarchy built for buyers to understand scope and reach out immediately.'
                  : 'Jerarquía pensada para que el cliente entienda qué hacés y te escriba sin fricción.'}
              </p>
            </div>
            <span className="px-3 py-2 rounded bg-[#d4af6a] text-[#09090b] font-semibold whitespace-nowrap text-center">
              {lang === 'en' ? 'Request Quote' : 'Pedir presupuesto'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

/* 05. MANTENIMIENTO WEB */
const MaintenanceDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const [checked, setChecked] = useState(false);

  const items = [
    {
      label: lang === 'en' ? 'SSL / HTTPS Certificate' : 'Certificado SSL / HTTPS',
      status: lang === 'en' ? 'Active · Auto-renew' : 'Activo · Renovación controlada',
    },
    {
      label: lang === 'en' ? 'Contact Form Delivery Check' : 'Prueba de envío de formulario',
      status: checked
        ? lang === 'en'
          ? 'Verified just now (simulated)'
          : 'Verificado recién (simulado)'
        : lang === 'en'
        ? 'Scheduled weekly test'
        : 'Control semanal programado',
    },
    {
      label: lang === 'en' ? 'Code & Config Backup' : 'Respaldo de código y configuración',
      status: lang === 'en' ? 'Up to date' : 'Al día',
    },
    {
      label: lang === 'en' ? 'Dependency Security Audit' : 'Revisión de dependencias',
      status: lang === 'en' ? 'Clean · No critical alerts' : 'Sin alertas críticas',
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400">
          <ShieldCheck className="w-4 h-4" />
          {lang === 'en' ? 'Sample Site Care Console' : 'Panel ilustrativo de estado web'}
        </span>
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/[0.08] hover:bg-white/[0.14] text-xs text-zinc-100 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5 text-[#d4af6a]" />
          <span>{lang === 'en' ? 'Simulate preventive check' : 'Simular chequeo preventivo'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {items.map((item) => (
          <div
            key={item.label}
            className="p-3.5 rounded-lg border border-white/[0.09] bg-[#121218] space-y-1"
          >
            <p className="text-xs font-semibold text-white">{item.label}</p>
            <p className="text-[11px] font-mono text-emerald-300/90">{item.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const WebDemos: React.FC<DemoProps> = ({ serviceId, lang }) => {
  switch (serviceId) {
    case 'landing-pages':
      return <LandingPageDemo lang={lang} />;
    case 'web-corporativa':
      return <CorporateWebDemo lang={lang} />;
    case 'ecommerce':
      return <EcommerceDemo lang={lang} />;
    case 'rediseno-web':
      return <RedesignDemo lang={lang} />;
    case 'mantenimiento-web':
      return <MaintenanceDemo lang={lang} />;
    default:
      return null;
  }
};

export default WebDemos;
