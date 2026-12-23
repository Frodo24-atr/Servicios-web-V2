import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Sparkles,
  Layers,
  ShoppingBag,
  Calculator,
  ArrowUpRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/ThemeLanguageContext';
import { ServiceTierId } from '../types';
import { SpotlightCard } from './SpotlightCard';

interface HeroProps {
  onSelectService: (serviceId: ServiceTierId) => void;
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectService, onOpenContact }) => {
  const { lang, t } = useApp();
  const [activePreview, setActivePreview] = useState<ServiceTierId>('basic');
  const [isPaused, setIsPaused] = useState(false);

  const showcaseItems: {
    id: ServiceTierId;
    tabLabel: string;
    title: string;
    subtitle: string;
    price: string;
    metricValue: string;
    metricLabel: string;
    image: string;
    domain: string;
    icon: React.ElementType;
  }[] =
    lang === 'en'
      ? [
          {
            id: 'basic',
            tabLabel: '01 · One-Page',
            title: 'High-Conversion Landing',
            subtitle: 'Delivered in 5–7 days · Direct WhatsApp & Lead Funnel',
            price: 'From $390 USD',
            metricValue: '+190%',
            metricLabel: 'Lead Conversion Lift',
            image: '/images/showcase_landing_1793241157971.jpg',
            domain: 'studio.vertice/one-page',
            icon: Sparkles,
          },
          {
            id: 'multipage',
            tabLabel: '02 · Corporate',
            title: 'Multi-Page Authority Portal',
            subtitle: '5 to 10 Sections · Self-Managed CMS & Organic SEO',
            price: 'From $890 USD',
            metricValue: '99/100',
            metricLabel: 'Core Web Vitals Score',
            image: '/images/showcase_corporate_1793241157904.jpg',
            domain: 'studio.vertice/corporate',
            icon: Layers,
          },
          {
            id: 'ecommerce',
            tabLabel: '03 · E-Commerce',
            title: 'Bespoke 24/7 Online Store',
            subtitle: '1-Step Checkout · Stripe & Mercado Pago · 0% Royalties',
            price: 'From $1,490 USD',
            metricValue: '0% Fees',
            metricLabel: '100% Margin Ownership',
            image: '/images/showcase_ecommerce_1793241157395.jpg',
            domain: 'studio.vertice/commerce',
            icon: ShoppingBag,
          },
        ]
      : [
          {
            id: 'basic',
            tabLabel: '01 · One-Page',
            title: 'Landing de Alta Conversión',
            subtitle: 'Entrega en 5–7 días · Captación directa & WhatsApp 1-Clic',
            price: 'Desde $390 USD',
            metricValue: '+190%',
            metricLabel: 'Consultas generadas',
            image: '/images/showcase_landing_1793241157971.jpg',
            domain: 'studio.vertice/one-page',
            icon: Sparkles,
          },
          {
            id: 'multipage',
            tabLabel: '02 · Corporativa',
            title: 'Portal Corporativo Multi-Página',
            subtitle: '5 a 10 secciones · Panel autogestionable & SEO Avanzado',
            price: 'Desde $890 USD',
            metricValue: '99/100',
            metricLabel: 'Rendimiento Google',
            image: '/images/showcase_corporate_1793241157904.jpg',
            domain: 'studio.vertice/corporativa',
            icon: Layers,
          },
          {
            id: 'ecommerce',
            tabLabel: '03 · E-Commerce',
            title: 'Tienda Online 24/7 a Medida',
            subtitle: 'Checkout en 1 paso · Mercado Pago & Stripe · 0% Comisiones',
            price: 'Desde $1,490 USD',
            metricValue: '0% Canon',
            metricLabel: '100% Margen propio',
            image: '/images/showcase_ecommerce_1793241157395.jpg',
            domain: 'studio.vertice/ecommerce',
            icon: ShoppingBag,
          },
        ];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActivePreview((prev) =>
        prev === 'basic' ? 'multipage' : prev === 'multipage' ? 'ecommerce' : 'basic'
      );
    }, 5200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentShowcase = showcaseItems.find((s) => s.id === activePreview) || showcaseItems[0];
  const CurrentIcon = currentShowcase.icon;

  return (
    <section className="relative overflow-hidden pt-10 pb-18 md:pt-16 md:pb-26 bg-[#faf8f5] dark:bg-[#070709] bg-luxury-grid transition-colors">
      {/* Ambient Obsidian & Warm Gold Light Pools */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 w-[540px] h-[540px] bg-amber-500/12 dark:bg-amber-500/12 rounded-full blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-24 w-[420px] h-[420px] bg-yellow-600/10 dark:bg-amber-600/10 rounded-full blur-[120px]"
      />
      {/* Radial vignette to blend grid softly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#faf8f5] dark:to-[#070709]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Column: Boutique Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Editorial Luxury Kicker */}
            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-amber-800 dark:text-amber-200/90 bg-amber-500/10 dark:bg-amber-400/[0.08] px-3.5 py-1.5 rounded-full border border-amber-600/25 dark:border-amber-300/25 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-amber-500 dark:bg-amber-300 animate-pulse" />
              <span>{t('hero_kicker_title')}</span>
              <span aria-hidden="true" className="text-amber-500/60">
                ·
              </span>
              <span className="text-stone-700 dark:text-amber-100/80">{t('hero_kicker_subtitle')}</span>
            </div>

            {/* Main Headline mixing Geometric Sans + Editorial Champagne Gold Italic */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.65rem] font-extrabold text-stone-950 dark:text-white tracking-tight leading-[1.08] [text-wrap:balance] break-words">
              {t('hero_headline_1')}{' '}
              <span className="font-editorial italic font-bold text-gold-gradient text-[1.16em] px-1">
                {t('hero_headline_highlight')}
              </span>{' '}
              {t('hero_headline_2')}
            </h1>

            {/* Concrete Value Proposition */}
            <p className="text-base sm:text-lg text-stone-600 dark:text-neutral-300/90 leading-relaxed max-w-xl break-words">
              {t('hero_value_prop')}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={onOpenContact}
                className="btn-liquid-gold inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm sm:text-base font-bold rounded-xl active:scale-[0.99] cursor-pointer"
              >
                <span>{t('hero_cta_quote')}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <a
                href="#cotizador"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm sm:text-base font-semibold text-stone-800 dark:text-neutral-100 bg-white/80 dark:bg-white/[0.04] hover:bg-amber-50/70 dark:hover:bg-amber-400/[0.08] border border-stone-300/80 dark:border-white/12 hover:border-amber-500/50 dark:hover:border-amber-300/40 rounded-xl backdrop-blur-md transition-all shadow-xs"
              >
                <Calculator className="w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0" />
                <span>{t('hero_cta_calc')}</span>
              </a>
            </div>

            {/* Interactive Spotlight Metric Tiles */}
            <div className="pt-4 grid grid-cols-3 gap-3 sm:gap-4">
              <SpotlightCard className="p-3.5 sm:p-4 rounded-2xl bg-white/80 dark:bg-neutral-900/65 backdrop-blur-xl border border-stone-200/90 dark:border-white/[0.08] hover:border-amber-500/40 dark:hover:border-amber-400/35 transition-colors">
                <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gold-gradient font-mono tabular-nums">
                  {t('hero_metric_load')}
                </p>
                <p className="text-[11px] sm:text-xs text-stone-600 dark:text-neutral-400 mt-1 break-words">
                  {t('hero_metric_load_desc')}
                </p>
              </SpotlightCard>

              <SpotlightCard className="p-3.5 sm:p-4 rounded-2xl bg-white/80 dark:bg-neutral-900/65 backdrop-blur-xl border border-stone-200/90 dark:border-white/[0.08] hover:border-amber-500/40 dark:hover:border-amber-400/35 transition-colors">
                <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-stone-900 dark:text-amber-100 font-mono tabular-nums">
                  {t('hero_metric_code')}
                </p>
                <p className="text-[11px] sm:text-xs text-stone-600 dark:text-neutral-400 mt-1 break-words">
                  {t('hero_metric_code_desc')}
                </p>
              </SpotlightCard>

              <SpotlightCard className="p-3.5 sm:p-4 rounded-2xl bg-white/80 dark:bg-neutral-900/65 backdrop-blur-xl border border-stone-200/90 dark:border-white/[0.08] hover:border-amber-500/40 dark:hover:border-amber-400/35 transition-colors">
                <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-amber-700 dark:text-amber-300 font-mono tabular-nums">
                  {t('hero_metric_proposal')}
                </p>
                <p className="text-[11px] sm:text-xs text-stone-600 dark:text-neutral-400 mt-1 break-words">
                  {t('hero_metric_proposal_desc')}
                </p>
              </SpotlightCard>
            </div>
          </motion.div>

          {/* Right Column: Interactive Live Architecture Explorer (3D Smoked-Crystal Deck) */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Interactive Architecture Switcher Tabs */}
            <div className="flex items-center justify-between gap-2 mb-3 px-1">
              <span className="text-[11px] font-mono uppercase tracking-widest text-stone-500 dark:text-amber-200/80 hidden sm:inline">
                {lang === 'en' ? 'Interactive Preview' : 'Explora Soluciones'}
              </span>
              <div className="flex items-center gap-1 p-1 rounded-xl bg-stone-200/75 dark:bg-neutral-900/90 border border-stone-300/80 dark:border-white/[0.12] backdrop-blur-xl w-full sm:w-auto justify-between sm:justify-end">
                {showcaseItems.map((item) => {
                  const isActive = activePreview === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActivePreview(item.id)}
                      className={`relative px-3 py-1.5 text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap flex-1 sm:flex-initial text-center ${
                        isActive
                          ? 'text-stone-950 dark:text-stone-950 font-extrabold'
                          : 'text-stone-700 dark:text-neutral-200 hover:text-stone-950 dark:hover:text-white font-semibold'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-preview-pill"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                          className="absolute inset-0 rounded-lg bg-white dark:bg-amber-100 border border-amber-500/40 dark:border-amber-300/60 -z-10 shadow-sm"
                        />
                      )}
                      {item.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3D Tilting Smoked-Crystal Showcase Window */}
            <SpotlightCard
              tilt
              maxTilt={3.5}
              className="rounded-3xl bg-white/90 dark:bg-[#0d0d12]/90 backdrop-blur-2xl border border-stone-300/80 dark:border-amber-400/20 shadow-2xl shadow-black/15 dark:shadow-black/70"
            >
              {/* Smoked Browser Top Chrome */}
              <div className="px-4 py-3 border-b border-stone-200/80 dark:border-white/[0.08] bg-stone-100/80 dark:bg-black/40 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-300 dark:bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <div className="px-3 py-1 rounded-full bg-white/90 dark:bg-white/[0.05] border border-stone-200 dark:border-white/[0.07] text-[11px] font-mono text-stone-600 dark:text-amber-100/75 truncate">
                  https://{currentShowcase.domain}
                </div>
                <span className="text-[11px] font-mono font-bold text-amber-700 dark:text-amber-300 shrink-0">
                  {currentShowcase.price}
                </span>
              </div>

              {/* Animated Visual Viewport */}
              <div className="relative h-[300px] sm:h-[370px] lg:h-[410px] overflow-hidden bg-neutral-950">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentShowcase.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <img
                      src={currentShowcase.image}
                      alt={currentShowcase.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/45 to-transparent" />

                    {/* Top Floating KPI Glass Chip */}
                    <div className="absolute top-4 right-4 px-3.5 py-2 rounded-xl bg-black/70 backdrop-blur-xl border border-amber-300/30 text-right shadow-lg">
                      <span className="block text-base sm:text-lg font-extrabold font-mono text-amber-300 leading-none">
                        {currentShowcase.metricValue}
                      </span>
                      <span className="block text-[10px] text-neutral-300 mt-0.5">
                        {currentShowcase.metricLabel}
                      </span>
                    </div>

                    {/* Bottom Interactive Card Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 p-4 sm:p-5 rounded-2xl bg-[#0b0b0f]/88 backdrop-blur-xl border border-amber-400/25 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="p-2.5 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-300 shrink-0">
                          <CurrentIcon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm sm:text-base font-bold text-white truncate">
                            {currentShowcase.title}
                          </h3>
                          <p className="text-xs text-neutral-300 mt-0.5 line-clamp-2">
                            {currentShowcase.subtitle}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectService(currentShowcase.id)}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-extrabold transition-all shrink-0 cursor-pointer shadow-md shadow-amber-500/20"
                      >
                        <span>{lang === 'en' ? 'Inspect Plan' : 'Explorar Plan'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </SpotlightCard>

            {/* Guarantee & Trust Callout Strip Below Visual */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 dark:text-neutral-400 px-2">
              <span className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0" />
                {t('hero_guarantee_title')}
              </span>
              <span aria-hidden="true" className="text-stone-300 dark:text-neutral-700 hidden sm:inline">
                ·
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <Zap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-300 shrink-0" />
                {t('hero_callout_seo')}
              </span>
              <span aria-hidden="true" className="text-stone-300 dark:text-neutral-700 hidden sm:inline">
                ·
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                {t('hero_callout_nofees')}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
