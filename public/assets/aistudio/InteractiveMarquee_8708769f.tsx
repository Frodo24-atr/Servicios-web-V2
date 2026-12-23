import React from 'react';
import {
  Zap,
  ShieldCheck,
  Code2,
  Sparkles,
  CreditCard,
  TrendingUp,
  Globe2,
  Award,
} from 'lucide-react';
import { useApp } from '../context/ThemeLanguageContext';

export const InteractiveMarquee: React.FC = () => {
  const { lang } = useApp();

  const items =
    lang === 'en'
      ? [
          { icon: Zap, label: 'Ultra-Fast Load < 0.8s', tag: '98+ PageSpeed', href: '#servicios' },
          { icon: Code2, label: '100% Proprietary Code', tag: 'Zero Lock-In', href: '#servicios' },
          { icon: Sparkles, label: 'Bespoke Boutique UI/UX', tag: 'Tailored Design', href: '#portfolio' },
          { icon: CreditCard, label: 'Stripe & Mercado Pago Ready', tag: '24/7 Checkout', href: '#servicios' },
          { icon: TrendingUp, label: 'Conversion-Engineered Architecture', tag: 'Real Leads', href: '#portfolio' },
          { icon: ShieldCheck, label: '50/50 Milestone Guarantee', tag: 'Risk-Free', href: '#metodologia' },
          { icon: Globe2, label: 'Technical Schema & Organic SEO', tag: 'Google Ready', href: '#cotizador' },
          { icon: Award, label: 'Self-Managed Admin Panel', tag: 'Full Autonomy', href: '#cotizador' },
        ]
      : [
          { icon: Zap, label: 'Carga Ultrarrápida < 0.8s', tag: '98+ PageSpeed', href: '#servicios' },
          { icon: Code2, label: '100% Propiedad del Código', tag: 'Sin Alquileres', href: '#servicios' },
          { icon: Sparkles, label: 'Diseño Boutique a Medida', tag: 'Cero Plantillas', href: '#portfolio' },
          { icon: CreditCard, label: 'Pasarelas Stripe & Mercado Pago', tag: 'Cobros 24/7', href: '#servicios' },
          { icon: TrendingUp, label: 'Arquitectura de Alta Conversión', tag: 'Clientes Reales', href: '#portfolio' },
          { icon: ShieldCheck, label: 'Garantía por Hitos 50/50', tag: 'Cero Riesgo', href: '#metodologia' },
          { icon: Globe2, label: 'SEO Técnico & Schema.org', tag: 'Indexación Pro', href: '#cotizador' },
          { icon: Award, label: 'Panel Autogestionable Simple', tag: 'Autonomía Total', href: '#cotizador' },
        ];

  const duplicated = [...items, ...items];

  return (
    <div className="relative py-5 bg-stone-100/90 dark:bg-[#09090c] border-y border-stone-200/80 dark:border-amber-500/15 overflow-hidden group/marquee select-none transition-colors">
      {/* Left & Right Luxury Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 z-10 bg-gradient-to-r from-stone-100 dark:from-[#09090c] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 z-10 bg-gradient-to-l from-stone-100 dark:from-[#09090c] to-transparent"
      />

      <div className="animate-marquee flex items-center gap-4 px-2">
        {duplicated.map((item, idx) => {
          const Icon = item.icon;
          return (
            <a
              key={idx}
              href={item.href}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/85 dark:bg-neutral-900/75 backdrop-blur-md border border-stone-200/90 dark:border-white/[0.08] hover:border-amber-500/60 dark:hover:border-amber-400/50 hover:bg-amber-50/60 dark:hover:bg-amber-500/[0.08] transition-all duration-300 shadow-2xs hover:shadow-md hover:shadow-amber-500/10 group/pill shrink-0"
            >
              <span className="p-1.5 rounded-full bg-amber-500/15 dark:bg-amber-400/15 text-amber-700 dark:text-amber-300 group-hover/pill:scale-110 transition-transform">
                <Icon className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-stone-800 dark:text-neutral-200 group-hover/pill:text-stone-950 dark:group-hover/pill:text-amber-100 transition-colors whitespace-nowrap">
                {item.label}
              </span>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-stone-100 dark:bg-neutral-800/90 text-amber-700 dark:text-amber-300/90 border border-stone-200 dark:border-amber-400/20">
                {item.tag}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
};
