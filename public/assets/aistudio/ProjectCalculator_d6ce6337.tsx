import React, { useState, useEffect, useRef } from 'react';
import { ServiceTierId } from '../types';
import {
  Calculator,
  Check,
  ArrowRight,
  ArrowDown,
  Clock,
  Zap,
  Sparkles,
  MessageSquare,
  FileDown,
  ChevronDown,
  Link2,
  RotateCcw,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { jsPDF } from 'jspdf';
import { useApp } from '../context/ThemeLanguageContext';
import { Language } from '../i18n/translations';
import { Reveal } from './Reveal';
import { triggerQuotePopConfetti } from '../utils/confetti';
import { SpotlightCard } from './SpotlightCard';
import { AccordionPreviewPanel } from './AccordionPreviewPanel';
import {
  CalculatorPreviewKey,
  getCalculatorPreviews,
  preloadCalculatorPreviewImages,
} from '../data/calculatorPreviews';
import {
  toggleAccordionPreview,
  reconcileExpandedPreview,
} from '../utils/accordionHover';
import {
  DEFAULT_QUOTE_CONFIG,
  buildShareableQuoteUrl,
  isDefaultQuoteConfig,
  resolveInitialQuote,
  saveQuoteToStorage,
} from '../utils/quoteStorage';

interface ProjectCalculatorProps {
  onApplyEstimate: (service: ServiceTierId, budgetString: string, details: string) => void;
}

interface AddonOption {
  id: string;
  name: string;
  description: string;
  price: number;
  applicableTiers: ServiceTierId[];
}

const getAddonOptions = (lang: Language): AddonOption[] => {
  if (lang === 'en') {
    return [
      {
        id: 'cms',
        name: 'Content Management Panel (CMS)',
        description: 'Edit copy, photos, and news easily without touching code.',
        price: 180,
        applicableTiers: ['basic'],
      },
      {
        id: 'seo_pro',
        name: 'Advanced SEO & Keyword Strategy',
        description: 'Local search audit and technical Google indexing optimization.',
        price: 150,
        applicableTiers: ['basic', 'multipage', 'ecommerce'],
      },
      {
        id: 'multilingual',
        name: 'Multilingual Support (EN / ES)',
        description: 'Bilingual switcher fully structured for search rankings.',
        price: 190,
        applicableTiers: ['basic', 'multipage', 'ecommerce'],
      },
      {
        id: 'crm_sync',
        name: 'CRM & Google Sheets Automation',
        description: 'Automatic sync of inquiries directly to your spreadsheet or CRM.',
        price: 120,
        applicableTiers: ['basic', 'multipage', 'ecommerce'],
      },
      {
        id: 'booking',
        name: 'Online Booking & Appointment System',
        description: 'Interactive calendar for clients to select dates and times.',
        price: 140,
        applicableTiers: ['basic', 'multipage'],
      },
      {
        id: 'extra_gateway',
        name: 'Extra International Gateway (Stripe + MP)',
        description: 'Accept local currency and international payments in USD/EUR.',
        price: 130,
        applicableTiers: ['ecommerce'],
      },
    ];
  }

  return [
    {
      id: 'cms',
      name: 'Panel Autogestionable (CMS)',
      description: 'Edita textos y fotos fácilmente sin tocar código.',
      price: 180,
      applicableTiers: ['basic'],
    },
    {
      id: 'seo_pro',
      name: 'SEO Avanzado & Palabras Clave',
      description: 'Optimización técnica y posicionamiento en Google.',
      price: 150,
      applicableTiers: ['basic', 'multipage', 'ecommerce'],
    },
    {
      id: 'multilingual',
      name: 'Soporte Multi-idioma (ES / EN)',
      description: 'Sitio bilingüe con selector de idioma nativo.',
      price: 190,
      applicableTiers: ['basic', 'multipage', 'ecommerce'],
    },
    {
      id: 'crm_sync',
      name: 'Automatización con CRM / Sheets',
      description: 'Guarda consultas directo en hojas de cálculo o CRM.',
      price: 120,
      applicableTiers: ['basic', 'multipage', 'ecommerce'],
    },
    {
      id: 'booking',
      name: 'Sistema de Reservas / Turnos',
      description: 'Calendario para que tus clientes elijan día y hora.',
      price: 140,
      applicableTiers: ['basic', 'multipage'],
    },
    {
      id: 'extra_gateway',
      name: 'Pasarela Internacional (Stripe + MP)',
      description: 'Cobra en tu moneda local y en USD/EUR del exterior.',
      price: 130,
      applicableTiers: ['ecommerce'],
    },
  ];
};

export const ProjectCalculator: React.FC<ProjectCalculatorProps> = ({ onApplyEstimate }) => {
  const initialQuote = useRef(
    typeof window !== 'undefined'
      ? resolveInitialQuote(window.location.search, window.localStorage)
      : { config: DEFAULT_QUOTE_CONFIG, source: 'default' as const }
  ).current;

  const [selectedTier, setSelectedTier] = useState<ServiceTierId>(initialQuote.config.tier);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(initialQuote.config.addons);
  const [isExpress, setIsExpress] = useState<boolean>(initialQuote.config.isExpress);
  const [loadedFromSharedLink, setLoadedFromSharedLink] = useState<boolean>(
    initialQuote.source === 'url'
  );
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [expandedPreviewId, setExpandedPreviewId] = useState<CalculatorPreviewKey | null>(null);
  const [isSmUp, setIsSmUp] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 640px)').matches : true
  );
  const [isSectionInView, setIsSectionInView] = useState<boolean>(false);
  const [isSummaryInView, setIsSummaryInView] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const summaryRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const { lang, t } = useApp();

  useEffect(() => {
    preloadCalculatorPreviewImages();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    saveQuoteToStorage(
      { tier: selectedTier, addons: selectedAddons, isExpress },
      window.localStorage
    );
  }, [selectedTier, selectedAddons, isExpress]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(min-width: 640px)');
    const handleChange = (event: MediaQueryListEvent) => setIsSmUp(event.matches);
    setIsSmUp(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;
    const sectionEl = sectionRef.current;
    const summaryEl = summaryRef.current;
    if (!sectionEl || !summaryEl) return;

    const sectionObserver = new IntersectionObserver(
      ([entry]) => setIsSectionInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    const summaryObserver = new IntersectionObserver(
      ([entry]) => setIsSummaryInView(entry.isIntersecting),
      { threshold: 0.15 }
    );

    sectionObserver.observe(sectionEl);
    summaryObserver.observe(summaryEl);

    return () => {
      sectionObserver.disconnect();
      summaryObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const addonOptions = getAddonOptions(lang);

  const basePrices: Record<
    ServiceTierId,
    { price: number; name: string; time: string; expressTime: string; expressPrice: number }
  > = {
    basic: {
      price: 390,
      name: lang === 'en' ? 'Basic Web (One-Page)' : 'Web Básica (Una Página)',
      time: lang === 'en' ? '5-7 business days' : '5-7 días hábiles',
      expressTime: t('calc_timeline_express_basic'),
      expressPrice: 120,
    },
    multipage: {
      price: 890,
      name: lang === 'en' ? 'Corporate Multi-Page Web' : 'Web Multi-Página Corporativa',
      time: lang === 'en' ? '12-18 business days' : '12-18 días hábiles',
      expressTime: t('calc_timeline_express_multipage'),
      expressPrice: 240,
    },
    ecommerce: {
      price: 1490,
      name: lang === 'en' ? 'Custom E-Commerce' : 'E-Commerce Personalizado',
      time: lang === 'en' ? '3-4 weeks' : '3-4 semanas',
      expressTime: t('calc_timeline_express_ecommerce'),
      expressPrice: 350,
    },
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const currentBase = basePrices[selectedTier];
  const previews = getCalculatorPreviews(lang, currentBase.expressTime);
  const expandedTierId: ServiceTierId | null =
    expandedPreviewId === 'basic' ||
    expandedPreviewId === 'multipage' ||
    expandedPreviewId === 'ecommerce'
      ? expandedPreviewId
      : null;
  const expandedTimelineId: 'timeline_standard' | 'timeline_express' | null =
    expandedPreviewId === 'timeline_standard' || expandedPreviewId === 'timeline_express'
      ? expandedPreviewId
      : null;
  const expandedAddonId: string | null =
    expandedPreviewId && !expandedTierId && !expandedTimelineId ? expandedPreviewId : null;
  const addonsTotal = selectedAddons.reduce((acc, id) => {
    const addon = addonOptions.find((a) => a.id === id);
    return acc + (addon ? addon.price : 0);
  }, 0);
  const expressSurcharge = isExpress ? currentBase.expressPrice : 0;
  const grandTotal = currentBase.price + addonsTotal + expressSurcharge;

  const handleTransferToContact = () => {
    triggerQuotePopConfetti();
    const addonsList = selectedAddons
      .map((id) => addonOptions.find((a) => a.id === id)?.name)
      .filter(Boolean)
      .join(', ');
    const chosenTimeline = isExpress
      ? `${currentBase.expressTime} (${lang === 'en' ? 'Express Priority' : 'Entrega Express'})`
      : `${currentBase.time} (${lang === 'en' ? 'Standard Timeline' : 'Plazo Estándar'})`;
    const details =
      lang === 'en'
        ? `Estimated budget: $${grandTotal} USD. Solution: ${currentBase.name}. Timeline: ${chosenTimeline}. Selected add-ons: ${addonsList || 'None'}.`
        : `Presupuesto estimado: $${grandTotal} USD. Tipo de web: ${currentBase.name}. Plazo: ${chosenTimeline}. Extras seleccionados: ${addonsList || 'Ninguno'}.`;
    onApplyEstimate(selectedTier, `$${grandTotal} USD`, details);
  };

  const getCalculatorWhatsAppUrl = () => {
    const selectedAddonItems = selectedAddons
      .map((id) => addonOptions.find((a) => a.id === id))
      .filter(Boolean) as AddonOption[];

    const chosenTimeline = isExpress
      ? `${currentBase.expressTime} (${lang === 'en' ? `Express Priority +$${currentBase.expressPrice} USD` : `Prioridad Express +$${currentBase.expressPrice} USD`})`
      : `${currentBase.time} (${lang === 'en' ? 'Standard Delivery' : 'Entrega Estándar'})`;

    if (lang === 'en') {
      const addonsText =
        selectedAddonItems.length > 0
          ? selectedAddonItems.map((a) => `  - ${a.name} (+$${a.price} USD)`).join('\n')
          : '  - None selected';

      const msg = [
        `Hello Vértice Web Studio! I built this project quote on your website calculator and would like to move forward:`,
        ``,
        `• *Base Solution:* ${currentBase.name} ($${currentBase.price} USD)`,
        `• *Complementary Modules:*`,
        addonsText,
        `• *Delivery Timeline:* ${chosenTimeline}`,
        `• *Total Estimated Investment:* $${grandTotal} USD`,
      ].join('\n');

      return `https://wa.me/5491150977425?text=${encodeURIComponent(msg)}`;
    }

    const addonsText =
      selectedAddonItems.length > 0
        ? selectedAddonItems.map((a) => `  - ${a.name} (+$${a.price} USD)`).join('\n')
        : '  - Ninguno seleccionado';

    const msg = [
      `¡Hola Vértice Web Studio! Armé este presupuesto en su cotizador online y me gustaría recibir asesoramiento:`,
      ``,
      `• *Solución Base:* ${currentBase.name} ($${currentBase.price} USD)`,
      `• *Módulos Adicionales:*`,
      addonsText,
      `• *Plazo de Entrega:* ${chosenTimeline}`,
      `• *Inversión Total Estimada:* $${grandTotal} USD`,
    ].join('\n');

    return `https://wa.me/5491150977425?text=${encodeURIComponent(msg)}`;
  };

  const handleDownloadQuotePdf = () => {
    triggerQuotePopConfetti();
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const now = new Date();
    const dateStr = now.toLocaleDateString(lang === 'en' ? 'en-US' : 'es-AR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    const quoteCode = `VWS-${now.getFullYear()}-${String(grandTotal).padStart(4, '0')}`;

    // Dark luxury header banner
    doc.setFillColor(12, 12, 16);
    doc.rect(0, 0, 210, 44, 'F');
    doc.setFillColor(245, 158, 11);
    doc.rect(0, 44, 210, 1.5, 'F');

    doc.setTextColor(245, 208, 138);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.text('VERTICE WEB STUDIO', 16, 20);

    doc.setTextColor(210, 210, 215);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(
      lang === 'en'
        ? 'Bespoke Web Engineering, Corporate Portals & E-Commerce'
        : 'Ingenieria & Desarrollo Web Profesional a Medida',
      16,
      28
    );

    doc.setTextColor(245, 158, 11);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text(`${lang === 'en' ? 'QUOTE REF' : 'PRESUPUESTO'}: ${quoteCode}`, 194, 19, {
      align: 'right',
    });
    doc.setTextColor(180, 180, 190);
    doc.setFont('helvetica', 'normal');
    doc.text(`${lang === 'en' ? 'Date' : 'Fecha'}: ${dateStr}`, 194, 26, { align: 'right' });
    doc.text(
      lang === 'en' ? 'Validity: 15 calendar days' : 'Validez: 15 dias corridos',
      194,
      33,
      { align: 'right' }
    );

    // Title section
    let y = 58;
    doc.setTextColor(20, 20, 24);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.text(
      lang === 'en'
        ? 'Technical & Economic Project Estimate'
        : 'Cotizacion Tecnica y Presupuesto Estimado',
      16,
      y
    );

    y += 9;
    doc.setDrawColor(225, 220, 210);
    doc.line(16, y, 194, y);

    // 1. Base tier box
    y += 9;
    doc.setFillColor(250, 248, 245);
    doc.setDrawColor(235, 225, 205);
    doc.roundedRect(16, y, 178, 24, 3, 3, 'FD');

    doc.setTextColor(180, 83, 9);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text(
      lang === 'en' ? '01. BASE WEB ARCHITECTURE' : '01. SOLUCION WEB BASE SELECCIONADA',
      22,
      y + 8
    );

    doc.setTextColor(20, 20, 24);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text(currentBase.name, 22, y + 16);

    doc.setTextColor(20, 20, 24);
    doc.setFontSize(12);
    doc.text(`$${currentBase.price} USD`, 188, y + 15, { align: 'right' });

    // 2. Selected Add-ons
    y += 34;
    doc.setTextColor(180, 83, 9);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text(
      lang === 'en' ? '02. COMPLEMENTARY MODULES' : '02. MODULOS Y FUNCIONALIDADES ADICIONALES',
      16,
      y
    );

    y += 5;
    const selectedAddonItems = selectedAddons
      .map((id) => addonOptions.find((a) => a.id === id))
      .filter(Boolean) as AddonOption[];

    if (selectedAddonItems.length === 0) {
      y += 6;
      doc.setTextColor(110, 110, 115);
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(10);
      doc.text(
        lang === 'en'
          ? 'No additional modules selected (Base architecture only).'
          : 'Sin modulos adicionales seleccionados (Incluye alcance completo del plan base).',
        16,
        y
      );
      y += 6;
    } else {
      selectedAddonItems.forEach((addon) => {
        y += 8;
        doc.setFillColor(253, 252, 250);
        doc.setDrawColor(235, 232, 225);
        doc.roundedRect(16, y - 5, 178, 13, 2, 2, 'FD');

        doc.setTextColor(25, 25, 30);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.text(`+ ${addon.name}`, 21, y + 2.5);

        doc.setTextColor(146, 64, 14);
        doc.text(`+$${addon.price} USD`, 188, y + 2.5, { align: 'right' });
        y += 8;
      });
    }

    // 3. Delivery Timeline
    y += 10;
    doc.setTextColor(180, 83, 9);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text(
      lang === 'en' ? '03. DELIVERY TIMELINE & PRIORITY' : '03. PLAZO Y PRIORIDAD DE ENTREGA',
      16,
      y
    );

    y += 8;
    doc.setTextColor(30, 30, 35);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    const timelineTitle = isExpress
      ? lang === 'en'
        ? `Express Priority Sprint (${currentBase.expressTime})`
        : `Entrega Express Prioritaria (${currentBase.expressTime})`
      : lang === 'en'
      ? `Standard Quality Timeline (${currentBase.time})`
      : `Entrega Estandar (${currentBase.time})`;
    doc.text(timelineTitle, 16, y);

    doc.text(
      isExpress ? `+$${currentBase.expressPrice} USD` : lang === 'en' ? 'Included' : 'Incluido',
      188,
      y,
      { align: 'right' }
    );

    // Total investment box
    y += 12;
    doc.setFillColor(14, 14, 18);
    doc.roundedRect(16, y, 178, 28, 3, 3, 'F');

    doc.setTextColor(245, 208, 138);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(
      lang === 'en' ? 'TOTAL ESTIMATED INVESTMENT' : 'INVERSION TOTAL ESTIMADA',
      24,
      y + 11
    );

    doc.setTextColor(190, 190, 200);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    const halfAdvance = Math.round(grandTotal / 2);
    const halfBalance = grandTotal - halfAdvance;
    doc.text(
      lang === 'en'
        ? `Payment terms: 50% advance ($${halfAdvance} USD) · 50% upon final approval ($${halfBalance} USD)`
        : `Modalidad: 50% anticipo ($${halfAdvance} USD) · 50% al aprobar el sitio terminado ($${halfBalance} USD)`,
      24,
      y + 20
    );

    doc.setTextColor(245, 158, 11);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text(`$${grandTotal} USD`, 186, y + 17, { align: 'right' });

    // Guarantees & Footer
    y += 40;
    doc.setTextColor(40, 40, 45);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(
      lang === 'en'
        ? 'Every Vértice Web Studio project includes:'
        : 'Todo proyecto de Vértice Web Studio incluye:',
      16,
      y
    );

    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(75, 75, 85);
    const guarantees =
      lang === 'en'
        ? [
            '• 100% bespoke design & proprietary source code ownership (no forced monthly fees).',
            '• Mobile-first responsive engineering, Core Web Vitals speed optimization & On-Page SEO.',
            '• Direct WhatsApp integration, SSL security setup, and deployment on your domain.',
          ]
        : [
            '• Diseno 100% a medida y propiedad total del codigo (sin mensualidades forzosas).',
            '• Optimizacion movil, alta velocidad de carga y configuracion SEO On-Page para Google.',
            '• Integracion con WhatsApp, certificado de seguridad SSL y puesta en marcha en tu dominio.',
          ];
    guarantees.forEach((line) => {
      doc.text(line, 18, y);
      y += 6;
    });

    // Bottom contact strip
    doc.setDrawColor(225, 220, 210);
    doc.line(16, 270, 194, 270);
    doc.setTextColor(90, 90, 100);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text(
      'Vértice Web Studio  |  WhatsApp: +54 9 11 5097-7425  |  contacto@verticestudio.com',
      105,
      278,
      { align: 'center' }
    );

    doc.save(`Presupuesto_Vertice_Studio_${selectedTier}_${grandTotal}USD.pdf`);
  };

  const handleCopyShareableLink = async () => {
    if (typeof window === 'undefined') return;
    const shareUrl = buildShareableQuoteUrl(
      { tier: selectedTier, addons: selectedAddons, isExpress },
      window.location.origin,
      window.location.pathname
    );

    let copied = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(shareUrl);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = shareUrl;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedLink(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedLink(false);
      }, 2600);
    }
  };

  const handleResetQuote = () => {
    setSelectedTier(DEFAULT_QUOTE_CONFIG.tier);
    setSelectedAddons([]);
    setIsExpress(false);
    setLoadedFromSharedLink(false);
  };

  const scrollToQuoteSummary = () => {
    summaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const isCustomized = !isDefaultQuoteConfig({
    tier: selectedTier,
    addons: selectedAddons,
    isExpress,
  });

  const showMobileQuoteBar = isSectionInView && !isSummaryInView;

  const availableAddons = addonOptions.filter((opt) =>
    opt.applicableTiers.includes(selectedTier)
  );

  return (
    <section
      id="cotizador"
      ref={sectionRef}
      className="py-20 md:py-28 bg-[#faf8f5] dark:bg-[#070709] border-b border-stone-200/80 dark:border-white/[0.07] transition-colors relative"
    >
      {/* Subtle Ambient Gold Pool */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-1/4 w-[420px] h-[420px] bg-amber-500/[0.06] rounded-full blur-[130px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <Reveal direction="up" delay={40} className="max-w-3xl mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-amber-800 dark:text-amber-200/90 bg-amber-500/10 dark:bg-amber-400/[0.08] px-3.5 py-1.5 rounded-full border border-amber-600/25 dark:border-amber-300/25 mb-3">
            <span>{t('calc_kicker_1')}</span>
            <span aria-hidden="true" className="text-amber-500/60">
              ·
            </span>
            <span>{t('calc_kicker_2')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-950 dark:text-white tracking-tight [text-wrap:balance] break-words">
            {t('calc_headline')}
          </h2>
          <div className="mt-4 inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-amber-500/10 dark:bg-amber-400/[0.07] border border-amber-500/30 shadow-xs">
            <span className="flex items-center justify-center w-7 h-7 rounded-xl bg-amber-400 text-neutral-950 shrink-0 shadow-xs">
              <Calculator className="w-4 h-4" />
            </span>
            <span className="text-sm sm:text-base font-semibold text-stone-800 dark:text-amber-100 leading-snug break-words">
              {t('calc_subhead')}
            </span>
          </div>
        </Reveal>

        {/* Calculator Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Controls Column */}
          <Reveal direction="up" delay={100} className="lg:col-span-7 space-y-8 min-w-0">
            {/* Step 1: Base Tier Selection */}
            <div>
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-amber-400 text-neutral-950 font-mono font-extrabold text-xs shadow-xs shrink-0">
                  01
                </span>
                <h3 className="text-xs sm:text-sm font-extrabold text-stone-900 dark:text-white uppercase tracking-widest">
                  {t('calc_step1_label').replace(/^[0-9]+\.\s*/, '')}
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(['basic', 'multipage', 'ecommerce'] as ServiceTierId[]).map((tierId) => {
                  const tier = basePrices[tierId];
                  const isSelected = selectedTier === tierId;
                  const isPreviewOpen = expandedTierId === tierId;
                  return (
                    <SpotlightCard
                      key={tierId}
                      className={`sm:h-full rounded-2xl border transition-all min-w-0 flex flex-col justify-between overflow-hidden ${
                        isSelected
                          ? 'border-amber-500 dark:border-amber-400 bg-amber-50/70 dark:bg-amber-400/12 shadow-md shadow-amber-500/10 ring-1 ring-amber-500/60 dark:ring-amber-400/50'
                          : isPreviewOpen
                          ? 'border-amber-500/70 dark:border-amber-400/60 bg-white dark:bg-[#111118] shadow-md shadow-amber-500/5'
                          : 'border-stone-200 dark:border-white/[0.08] bg-white/90 dark:bg-neutral-900/70 hover:border-amber-400/50'
                      }`}
                    >
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => {
                          setSelectedTier(tierId);
                          const nextValidAddons = addonOptions
                            .filter((o) => o.applicableTiers.includes(tierId))
                            .map((o) => o.id as CalculatorPreviewKey);
                          setSelectedAddons((prev) =>
                            prev.filter((id) =>
                              nextValidAddons.includes(id as CalculatorPreviewKey)
                            )
                          );
                          setExpandedPreviewId((prev) =>
                            reconcileExpandedPreview(prev, [
                              'basic',
                              'multipage',
                              'ecommerce',
                              'timeline_standard',
                              'timeline_express',
                              ...nextValidAddons,
                            ])
                          );
                        }}
                        className="w-full p-4 pb-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400 cursor-pointer flex-1"
                      >
                        <span
                          className={`text-xs block font-mono font-bold ${
                            isSelected
                              ? 'text-amber-700 dark:text-amber-300'
                              : 'text-stone-500 dark:text-neutral-400'
                          }`}
                        >
                          {lang === 'en' ? 'From' : 'Desde'} ${tier.price} USD
                        </span>
                        <span className="text-sm font-bold block mt-1 text-stone-950 dark:text-white break-words leading-tight">
                          {tier.name}
                        </span>
                        <span className="text-[11px] block mt-1.5 text-stone-500 dark:text-neutral-400">
                          {tier.time}
                        </span>
                      </button>

                      <button
                        type="button"
                        aria-expanded={isPreviewOpen}
                        aria-label={
                          lang === 'en'
                            ? `Preview ${tier.name}`
                            : `Ver ejemplo de ${tier.name}`
                        }
                        onClick={() =>
                          setExpandedPreviewId((prev) => toggleAccordionPreview(prev, tierId))
                        }
                        className={`w-full px-4 py-2 border-t text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400 ${
                          isPreviewOpen
                            ? 'bg-amber-400/15 border-amber-400/35 text-amber-800 dark:text-amber-200'
                            : 'bg-stone-50/70 dark:bg-white/[0.02] border-stone-200/80 dark:border-white/[0.07] text-stone-600 dark:text-neutral-400 hover:text-stone-950 dark:hover:text-amber-200 hover:bg-amber-500/[0.06]'
                        }`}
                      >
                        <span>
                          {isPreviewOpen
                            ? lang === 'en'
                              ? 'Hide preview'
                              : 'Ocultar ejemplo'
                            : lang === 'en'
                            ? 'View preview'
                            : 'Ver ejemplo'}
                        </span>
                        <span
                          className={`p-0.5 rounded border transition-transform duration-300 ${
                            isPreviewOpen
                              ? 'bg-amber-400 text-neutral-950 border-amber-400 rotate-180'
                              : 'bg-stone-100 dark:bg-white/[0.06] text-stone-500 dark:text-neutral-300 border-stone-200 dark:border-white/10'
                          }`}
                        >
                          <ChevronDown className="w-3 h-3" />
                        </span>
                      </button>
                      {/* Mobile-only inline accordion directly below this option */}
                      {!isSmUp && (
                        <AccordionPreviewPanel
                          mode="inline"
                          preview={isPreviewOpen ? previews[tierId] : null}
                          lang={lang}
                        />
                      )}
                    </SpotlightCard>
                  );
                })}
              </div>

              {/* Desktop full-width expanding preview drawer for Step 01 */}
              {isSmUp && (
                <AccordionPreviewPanel
                  mode="drawer"
                  preview={expandedTierId ? previews[expandedTierId] : null}
                  lang={lang}
                />
              )}
            </div>

            {/* Step 2: Add-ons (Individual FAQ-Style Button-Triggered Accordion Cards) */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-stone-900 dark:bg-white/10 text-amber-300 font-mono font-extrabold text-xs border border-amber-400/30 shrink-0">
                    02
                  </span>
                  <h3 className="text-xs sm:text-sm font-extrabold text-stone-900 dark:text-white uppercase tracking-widest">
                    {t('calc_step2_label').replace(/^[0-9]+\.\s*/, '')}
                  </h3>
                </div>
                {selectedAddons.length > 0 && (
                  <span className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300 bg-amber-500/15 px-2.5 py-0.5 rounded-full">
                    {selectedAddons.length}/{availableAddons.length}
                  </span>
                )}
              </div>
              <div className="space-y-2.5">
                {availableAddons.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  const isExpanded = expandedAddonId === addon.id;
                  const previewMeta = previews[addon.id as CalculatorPreviewKey];
                  return (
                    <SpotlightCard
                      key={addon.id}
                      className={`rounded-2xl border transition-all min-w-0 ${
                        isChecked || isExpanded
                          ? 'border-amber-500/75 dark:border-amber-400/60 bg-amber-50/50 dark:bg-[#111118] shadow-md shadow-amber-500/5'
                          : 'border-stone-200 dark:border-white/[0.08] bg-white/90 dark:bg-neutral-900/70 hover:border-amber-400/45'
                      }`}
                    >
                      {/* Accordion Header Row */}
                      <div className="flex items-center justify-between gap-2.5 p-4">
                        <button
                          type="button"
                          aria-pressed={isChecked}
                          onClick={() => toggleAddon(addon.id)}
                          className="flex items-start gap-3 min-w-0 flex-1 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-lg"
                        >
                          <div
                            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                              isChecked
                                ? 'bg-amber-400 border-amber-400 text-neutral-950'
                                : 'border-stone-300 dark:border-white/20 bg-white dark:bg-black/40'
                            }`}
                          >
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <span className="min-w-0 flex-1 block">
                            <span className="block text-sm font-bold text-stone-950 dark:text-white break-words">
                              {addon.name}
                            </span>
                            <span className="block text-xs text-stone-600 dark:text-neutral-400 mt-0.5 leading-relaxed break-words">
                              {addon.description}
                            </span>
                          </span>
                        </button>

                        <div className="flex items-center gap-2 shrink-0 ml-1">
                          <span className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300 whitespace-nowrap px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 tabular-nums">
                            +${addon.price} USD
                          </span>
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            aria-label={
                              lang === 'en'
                                ? `Preview ${addon.name}`
                                : `Ver ejemplo de ${addon.name}`
                            }
                            onClick={() =>
                              setExpandedPreviewId((prev) =>
                                toggleAccordionPreview(prev, addon.id as CalculatorPreviewKey)
                              )
                            }
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold shrink-0 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                              isExpanded
                                ? 'bg-amber-400 text-neutral-950 border-amber-400 shadow-xs'
                                : 'bg-stone-100 dark:bg-white/[0.05] text-stone-700 dark:text-neutral-200 border-stone-200 dark:border-white/15 hover:border-amber-400/50 hover:text-stone-950 dark:hover:text-amber-200'
                            }`}
                          >
                            <span className="hidden sm:inline">
                              {isExpanded
                                ? lang === 'en'
                                  ? 'Hide'
                                  : 'Ocultar'
                                : lang === 'en'
                                ? 'Preview'
                                : 'Ver ejemplo'}
                            </span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform duration-300 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>
                      </div>

                      {/* FAQ-Style Expanding Visual Body */}
                      <AccordionPreviewPanel
                        mode="inline"
                        preview={isExpanded ? previewMeta : null}
                        lang={lang}
                      />
                    </SpotlightCard>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Delivery Timeline Option */}
            <div>
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-stone-900 dark:bg-white/10 text-amber-300 font-mono font-extrabold text-xs border border-amber-400/30 shrink-0">
                  03
                </span>
                <h3 className="text-xs sm:text-sm font-extrabold text-stone-900 dark:text-white uppercase tracking-widest">
                  {t('calc_step3_label').replace(/^[0-9]+\.\s*/, '')}
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div
                  className={`sm:h-full rounded-2xl border transition-all min-w-0 flex flex-col justify-between overflow-hidden ${
                    !isExpress
                      ? 'border-amber-500 dark:border-amber-400 bg-amber-50/60 dark:bg-amber-400/12 ring-1 ring-amber-500/50 dark:ring-amber-400/40'
                      : expandedTimelineId === 'timeline_standard'
                      ? 'border-amber-500/70 dark:border-amber-400/60 bg-white dark:bg-[#111118]'
                      : 'border-stone-200 dark:border-white/[0.08] bg-white/90 dark:bg-neutral-900/70 hover:border-amber-400/50'
                  }`}
                >
                  <button
                    type="button"
                    aria-pressed={!isExpress}
                    onClick={() => setIsExpress(false)}
                    className="w-full p-4 pb-3 text-left cursor-pointer flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400"
                  >
                    <span className="text-sm font-bold block text-stone-950 dark:text-white">
                      {t('calc_timeline_standard_title')}
                    </span>
                    <span className="text-xs block mt-0.5 text-stone-600 dark:text-neutral-400 break-words">
                      {t('calc_timeline_standard_desc')}
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-expanded={expandedTimelineId === 'timeline_standard'}
                    aria-label={
                      lang === 'en'
                        ? `Preview ${t('calc_timeline_standard_title')}`
                        : `Ver ejemplo de ${t('calc_timeline_standard_title')}`
                    }
                    onClick={() =>
                      setExpandedPreviewId((prev) =>
                        toggleAccordionPreview(prev, 'timeline_standard')
                      )
                    }
                    className={`w-full px-4 py-2 border-t text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400 ${
                      expandedTimelineId === 'timeline_standard'
                        ? 'bg-amber-400/15 border-amber-400/35 text-amber-800 dark:text-amber-200'
                        : 'bg-stone-50/70 dark:bg-white/[0.02] border-stone-200/80 dark:border-white/[0.07] text-stone-600 dark:text-neutral-400 hover:text-stone-950 dark:hover:text-amber-200 hover:bg-amber-500/[0.06]'
                    }`}
                  >
                    <span>
                      {expandedTimelineId === 'timeline_standard'
                        ? lang === 'en'
                          ? 'Hide details'
                          : 'Ocultar detalle'
                        : lang === 'en'
                        ? 'View details'
                        : 'Ver detalle'}
                    </span>
                    <span
                      className={`p-0.5 rounded border transition-transform duration-300 ${
                        expandedTimelineId === 'timeline_standard'
                          ? 'bg-amber-400 text-neutral-950 border-amber-400 rotate-180'
                          : 'bg-stone-100 dark:bg-white/[0.06] text-stone-500 dark:text-neutral-300 border-stone-200 dark:border-white/10'
                      }`}
                    >
                      <ChevronDown className="w-3 h-3" />
                    </span>
                  </button>
                  {!isSmUp && (
                    <AccordionPreviewPanel
                      mode="inline"
                      preview={
                        expandedTimelineId === 'timeline_standard'
                          ? previews.timeline_standard
                          : null
                      }
                      lang={lang}
                    />
                  )}
                </div>

                <div
                  className={`sm:h-full rounded-2xl border transition-all min-w-0 flex flex-col justify-between overflow-hidden ${
                    isExpress
                      ? 'border-amber-500 dark:border-amber-400 bg-amber-50/60 dark:bg-amber-400/12 ring-1 ring-amber-500/50 dark:ring-amber-400/40'
                      : expandedTimelineId === 'timeline_express'
                      ? 'border-amber-500/70 dark:border-amber-400/60 bg-white dark:bg-[#111118]'
                      : 'border-stone-200 dark:border-white/[0.08] bg-white/90 dark:bg-neutral-900/70 hover:border-amber-400/50'
                  }`}
                >
                  <button
                    type="button"
                    aria-pressed={isExpress}
                    onClick={() => setIsExpress(true)}
                    className="w-full p-4 pb-3 text-left cursor-pointer flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-stone-950 dark:text-white flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        {t('calc_timeline_express_title')}
                      </span>
                      <span className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300 whitespace-nowrap tabular-nums">
                        +${currentBase.expressPrice} USD
                      </span>
                    </div>
                    <span className="text-xs block mt-0.5 text-stone-600 dark:text-neutral-400 break-words">
                      <span className="font-semibold text-amber-700 dark:text-amber-300">
                        {currentBase.expressTime}
                      </span>{' '}
                      · {t('calc_timeline_express_desc')}
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-expanded={expandedTimelineId === 'timeline_express'}
                    aria-label={
                      lang === 'en'
                        ? `Preview ${t('calc_timeline_express_title')}`
                        : `Ver ejemplo de ${t('calc_timeline_express_title')}`
                    }
                    onClick={() =>
                      setExpandedPreviewId((prev) =>
                        toggleAccordionPreview(prev, 'timeline_express')
                      )
                    }
                    className={`w-full px-4 py-2 border-t text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400 ${
                      expandedTimelineId === 'timeline_express'
                        ? 'bg-amber-400/15 border-amber-400/35 text-amber-800 dark:text-amber-200'
                        : 'bg-stone-50/70 dark:bg-white/[0.02] border-stone-200/80 dark:border-white/[0.07] text-stone-600 dark:text-neutral-400 hover:text-stone-950 dark:hover:text-amber-200 hover:bg-amber-500/[0.06]'
                    }`}
                  >
                    <span>
                      {expandedTimelineId === 'timeline_express'
                        ? lang === 'en'
                          ? 'Hide details'
                          : 'Ocultar detalle'
                        : lang === 'en'
                        ? 'View details'
                        : 'Ver detalle'}
                    </span>
                    <span
                      className={`p-0.5 rounded border transition-transform duration-300 ${
                        expandedTimelineId === 'timeline_express'
                          ? 'bg-amber-400 text-neutral-950 border-amber-400 rotate-180'
                          : 'bg-stone-100 dark:bg-white/[0.06] text-stone-500 dark:text-neutral-300 border-stone-200 dark:border-white/10'
                      }`}
                    >
                      <ChevronDown className="w-3 h-3" />
                    </span>
                  </button>
                  {!isSmUp && (
                    <AccordionPreviewPanel
                      mode="inline"
                      preview={
                        expandedTimelineId === 'timeline_express'
                          ? previews.timeline_express
                          : null
                      }
                      lang={lang}
                      expressTimeLabel={currentBase.expressTime}
                    />
                  )}
                </div>
              </div>

              {/* Desktop full-width expanding preview drawer for Step 03 */}
              {isSmUp && (
                <AccordionPreviewPanel
                  mode="drawer"
                  preview={expandedTimelineId ? previews[expandedTimelineId] : null}
                  lang={lang}
                  expressTimeLabel={currentBase.expressTime}
                />
              )}
            </div>
          </Reveal>

          {/* Sticky Obsidian & Gold Quote Vault */}
          <div
            id="cotizador-resumen"
            ref={summaryRef}
            className="lg:col-span-5 w-full min-w-0 lg:sticky lg:top-24 relative z-10 scroll-mt-24"
          >
            <SpotlightCard className="bg-gradient-to-b from-[#101015] via-[#0c0c10] to-[#17120a] text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-amber-400/30 w-full min-w-0">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span className="text-xs uppercase tracking-widest font-bold text-amber-200">
                      {t('calc_breakdown_title')}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-neutral-400">
                    {t('calc_currency_label')}
                  </span>
                </div>

                {loadedFromSharedLink && (
                  <div
                    data-testid="shared-quote-notice"
                    className="flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl bg-amber-400/12 border border-amber-400/30 text-xs text-amber-100"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Link2 className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span className="truncate">
                        {lang === 'en'
                          ? 'Quote loaded from shared link'
                          : 'Cotización cargada desde enlace compartido'}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setLoadedFromSharedLink(false)}
                      aria-label={lang === 'en' ? 'Dismiss notice' : 'Cerrar aviso'}
                      className="text-amber-200/80 hover:text-white p-0.5 rounded cursor-pointer shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Line items */}
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center text-neutral-200 gap-2">
                    <span className="truncate font-medium">{currentBase.name}</span>
                    <span className="font-mono tabular-nums text-amber-200 font-bold shrink-0">
                      ${currentBase.price}
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {selectedAddons.map((id) => {
                      const add = addonOptions.find((a) => a.id === id);
                      if (!add) return null;
                      return (
                        <motion.div
                          key={id}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="flex justify-between items-center text-neutral-300 text-xs gap-2 overflow-hidden"
                        >
                          <span className="truncate">+ {add.name}</span>
                          <span className="font-mono tabular-nums text-amber-100 shrink-0">
                            +${add.price}
                          </span>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>

                  {isExpress && (
                    <div className="flex justify-between items-center text-amber-300 text-xs gap-2">
                      <span className="truncate font-semibold">
                        {t('calc_express_surcharge_label')}
                      </span>
                      <span className="font-mono tabular-nums text-amber-300 font-bold shrink-0">
                        +${currentBase.expressPrice}
                      </span>
                    </div>
                  )}
                </div>

                {/* Total Display with Spring Price Transition */}
                <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3">
                  <div>
                    <span className="text-xs text-neutral-400 block">
                      {t('calc_total_label')}
                    </span>
                    <AnimatePresence mode="popLayout">
                      <motion.span
                        key={grandTotal}
                        initial={{ opacity: 0.4, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-3xl sm:text-4xl font-extrabold text-gold-gradient font-mono tabular-nums inline-block"
                      >
                        ${grandTotal}
                        <span className="text-sm font-sans text-amber-200/80 ml-1.5">USD</span>
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  <div className="sm:text-right">
                    <span className="text-xs text-neutral-400 flex items-center gap-1 sm:justify-end">
                      <Clock className="w-3.5 h-3.5 text-amber-300" />
                      {t('calc_timeline_label')}
                    </span>
                    <span className="text-sm font-bold text-white block mt-0.5">
                      {isExpress ? (
                        <span className="text-amber-300 inline-flex items-center sm:justify-end gap-1.5 font-semibold">
                          <span>{currentBase.expressTime}</span>
                          <span className="text-[10px] bg-amber-400/20 text-amber-200 border border-amber-400/30 px-1.5 py-0.5 rounded font-mono uppercase tracking-wide">
                            Express
                          </span>
                        </span>
                      ) : (
                        currentBase.time
                      )}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-2 space-y-2.5">
                  <button
                    type="button"
                    onClick={handleTransferToContact}
                    className="btn-liquid-gold w-full py-4 px-4 text-sm font-extrabold rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{t('calc_cta_apply')}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>

                  {/* Direct WhatsApp + Download PDF Quote Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={getCalculatorWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-3.5 text-xs sm:text-sm font-bold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-500/15 text-center"
                    >
                      <MessageSquare className="w-4 h-4 shrink-0" />
                      <span>
                        {lang === 'en' ? 'Send via WhatsApp' : 'Enviar por WhatsApp'}
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={handleDownloadQuotePdf}
                      className="w-full py-3 px-3.5 text-xs sm:text-sm font-bold text-amber-100 bg-white/[0.07] hover:bg-amber-400/15 border border-amber-400/35 hover:border-amber-300/60 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer text-center"
                    >
                      <FileDown className="w-4 h-4 text-amber-300 shrink-0" />
                      <span>
                        {lang === 'en' ? 'Download PDF Quote' : 'Descargar en PDF'}
                      </span>
                    </button>
                  </div>

                  {/* Shareable Link & Reset Row */}
                  <div className="flex items-center gap-2 pt-0.5">
                    <button
                      type="button"
                      data-testid="copy-quote-link-btn"
                      onClick={handleCopyShareableLink}
                      className={`flex-1 py-2.5 px-3 text-xs font-semibold rounded-xl border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        copiedLink
                          ? 'bg-emerald-500/15 border-emerald-400/45 text-emerald-200'
                          : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/12 hover:border-amber-400/35 text-neutral-200'
                      }`}
                    >
                      {copiedLink ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                          <span>
                            {lang === 'en' ? 'Quote link copied!' : '¡Enlace copiado!'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Link2 className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                          <span>
                            {lang === 'en'
                              ? 'Copy shareable quote link'
                              : 'Copiar enlace de esta cotización'}
                          </span>
                        </>
                      )}
                    </button>

                    {isCustomized && (
                      <button
                        type="button"
                        onClick={handleResetQuote}
                        aria-label={lang === 'en' ? 'Reset quote' : 'Reiniciar cotización'}
                        title={lang === 'en' ? 'Reset quote' : 'Reiniciar cotización'}
                        className="py-2.5 px-3 text-xs font-semibold rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/12 text-neutral-300 hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">
                          {lang === 'en' ? 'Reset' : 'Reiniciar'}
                        </span>
                      </button>
                    )}
                  </div>

                  <p className="text-[11px] text-neutral-400 text-center pt-0.5">
                    {t('calc_disclaimer')}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>

      {/* Mobile Floating Quote Summary Bar (visible < lg while inside #cotizador and before Quote Vault) */}
      <AnimatePresence>
        {showMobileQuoteBar && (
          <motion.div
            data-testid="mobile-quote-bar"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-3 inset-x-3 z-50 lg:hidden"
          >
            <div className="bg-[#0d0d12]/95 backdrop-blur-xl text-white rounded-2xl border border-amber-400/35 shadow-2xl px-3.5 py-2.5 flex items-center justify-between gap-2.5">
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-lg font-extrabold font-mono tabular-nums text-gold-gradient leading-none">
                    ${grandTotal}
                  </span>
                  <span className="text-[10px] font-semibold text-amber-200/80 uppercase">
                    USD
                  </span>
                  {isExpress && (
                    <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-200 border border-amber-400/30 leading-none">
                      Express
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-neutral-300 truncate mt-0.5">
                  {currentBase.name}
                  {selectedAddons.length > 0 ? ` · +${selectedAddons.length}` : ''}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={getCalculatorWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={lang === 'en' ? 'Send quote via WhatsApp' : 'Enviar presupuesto por WhatsApp'}
                  className="p-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-emerald-950 transition-colors shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={scrollToQuoteSummary}
                  className="btn-liquid-gold px-3.5 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <span>{lang === 'en' ? 'Summary' : 'Ver desglose'}</span>
                  <ArrowDown className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
