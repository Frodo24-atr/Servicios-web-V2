import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  FileDown,
  Info,
  Link2,
  MessageSquare,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../context/ThemeLanguageContext';
import { siteConfig } from '../config/siteConfig';
import {
  getCalculatorAddons,
  getCalculatorPreviews,
  getCalculatorTiers,
} from '../data/calculatorData';
import { CalculatorPreviewKey, WebTierId } from '../types';
import {
  buildCalculatorWhatsAppUrl,
  buildShareableQuoteUrl,
  calculateQuoteBreakdown,
  DEFAULT_QUOTE_CONFIG,
  isDefaultQuoteConfig,
  parseQuoteFromSearch,
  reconcileExpandedPreview,
  resolveInitialQuote,
  sanitizeAddonsForTier,
  saveQuoteToStorage,
  toggleAccordionPreview,
} from '../utils/quoteLogic';
import { AccordionPreviewPanel } from './AccordionPreviewPanel';
import { Reveal } from './Reveal';

interface ProjectCalculatorProps {
  urlSearch?: string;
  hideHeaderTitle?: boolean;
  onApplyEstimate: (budgetString: string, details: string) => void;
  onRequestCustomDiagnosis: () => void;
}

export const ProjectCalculator: React.FC<ProjectCalculatorProps> = ({
  urlSearch,
  hideHeaderTitle = false,
  onApplyEstimate,
  onRequestCustomDiagnosis,
}) => {
  const { lang, t } = useApp();

  const initial = useRef(
    typeof window !== 'undefined'
      ? resolveInitialQuote(urlSearch ?? window.location.search, window.localStorage)
      : { config: DEFAULT_QUOTE_CONFIG, source: 'default' as const }
  ).current;

  const [selectedTier, setSelectedTier] = useState<WebTierId>(initial.config.tier);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(initial.config.addons);
  const [isExpress, setIsExpress] = useState<boolean>(initial.config.isExpress);
  const [loadedFromSharedLink, setLoadedFromSharedLink] = useState<boolean>(
    initial.source === 'url'
  );
  const [expandedPreviewId, setExpandedPreviewId] = useState<CalculatorPreviewKey | null>(null);

  // Sync automatically if user navigates between ?tier=basic, ?tier=multipage, ?tier=ecommerce
  useEffect(() => {
    if (!urlSearch) return;
    const fromUrl = parseQuoteFromSearch(urlSearch);
    if (!fromUrl) return;
    setSelectedTier(fromUrl.tier);
    setSelectedAddons(fromUrl.addons);
    setIsExpress(fromUrl.isExpress);
    setLoadedFromSharedLink(true);
  }, [urlSearch]);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const [isSmUp, setIsSmUp] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 640px)').matches : true
  );
  const [isSectionInView, setIsSectionInView] = useState(false);
  const [isSummaryInView, setIsSummaryInView] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const summaryRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    saveQuoteToStorage({ tier: selectedTier, addons: selectedAddons, isExpress }, window.localStorage);
  }, [selectedTier, selectedAddons, isExpress]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 640px)');
    const onChange = (e: MediaQueryListEvent) => setIsSmUp(e.matches);
    setIsSmUp(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;
    const sectionEl = sectionRef.current;
    const summaryEl = summaryRef.current;
    if (!sectionEl || !summaryEl) return;

    const sectionObs = new IntersectionObserver(
      ([entry]) => setIsSectionInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    const summaryObs = new IntersectionObserver(
      ([entry]) => setIsSummaryInView(entry.isIntersecting),
      { threshold: 0.15 }
    );

    sectionObs.observe(sectionEl);
    summaryObs.observe(summaryEl);
    return () => {
      sectionObs.disconnect();
      summaryObs.disconnect();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const tiers = getCalculatorTiers(lang);
  const allAddons = getCalculatorAddons(lang);
  const currentTier = tiers[selectedTier];
  const availableAddons = allAddons.filter((addon) => addon.applicableTiers.includes(selectedTier));
  const previews = getCalculatorPreviews(lang, currentTier.expressTimeline);

  const currentConfig = { tier: selectedTier, addons: selectedAddons, isExpress };
  const breakdown = calculateQuoteBreakdown(currentConfig, lang);
  const isCustomized = !isDefaultQuoteConfig(currentConfig);

  const expandedTierId: WebTierId | null =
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

  const handleSelectTier = (nextTier: WebTierId) => {
    setSelectedTier(nextTier);
    const nextAddons = sanitizeAddonsForTier(nextTier, selectedAddons);
    setSelectedAddons(nextAddons);

    const validPreviewKeys: CalculatorPreviewKey[] = [
      'basic',
      'multipage',
      'ecommerce',
      'timeline_standard',
      'timeline_express',
      ...allAddons.filter((a) => a.applicableTiers.includes(nextTier)).map((a) => a.id),
    ];
    setExpandedPreviewId((prev) => reconcileExpandedPreview(prev, validPreviewKeys));
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleTransferToContact = () => {
    const addonNames = selectedAddons
      .map((id) => availableAddons.find((a) => a.id === id)?.name)
      .filter(Boolean)
      .join(', ');

    const details =
      lang === 'en'
        ? `Indicative web estimate (non-binding): $${breakdown.totalUsd} USD. Format: ${currentTier.name}. Priority: ${isExpress ? 'Priority' : 'Standard'} (${breakdown.timelineLabel}). Modules: ${addonNames || 'None'}.`
        : `Estimación web orientativa (no vinculante): $${breakdown.totalUsd} USD. Formato: ${currentTier.name}. Prioridad: ${isExpress ? 'Prioritaria' : 'Estándar'} (${breakdown.timelineLabel}). Módulos: ${addonNames || 'Ninguno'}.`;

    onApplyEstimate(`USD ${breakdown.totalUsd} (orientativo)`, details);
  };

  const handleCopyShareableLink = async () => {
    if (typeof window === 'undefined') return;
    const shareUrl = buildShareableQuoteUrl(
      currentConfig,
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
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedLink(false), 2600);
    }
  };

  const handleReset = () => {
    setSelectedTier(DEFAULT_QUOTE_CONFIG.tier);
    setSelectedAddons([]);
    setIsExpress(false);
    setLoadedFromSharedLink(false);
    setExpandedPreviewId(null);
  };

  /**
   * Importación dinámica de jsPDF bajo demanda (ahorra ~340 KB en la carga inicial).
   * Sin correo inventado ni modalidad fija 50/50.
   */
  const handleDownloadPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    try {
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const now = new Date();
      const dateStr = now.toLocaleDateString(lang === 'en' ? 'en-US' : 'es-AR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
      const quoteCode = `VWS-${now.getFullYear()}-${String(breakdown.totalUsd).padStart(4, '0')}`;

      // Header
      doc.setFillColor(9, 9, 11);
      doc.rect(0, 0, 210, 42, 'F');
      doc.setFillColor(212, 175, 106);
      doc.rect(0, 42, 210, 1.2, 'F');

      doc.setTextColor(212, 175, 106);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      doc.text('VERTICE WEB STUDIO', 16, 19);

      doc.setTextColor(212, 212, 216);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.text(
        lang === 'en'
          ? 'Web Development, Custom Systems, Automation & Digitalization'
          : 'Desarrollo Web, Sistemas a Medida, Automatizacion y Digitalizacion',
        16,
        27
      );

      doc.setTextColor(212, 175, 106);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.text(`${lang === 'en' ? 'ESTIMATE REF' : 'REFERENCIA'}: ${quoteCode}`, 194, 19, {
        align: 'right',
      });
      doc.setTextColor(180, 180, 190);
      doc.setFont('helvetica', 'normal');
      doc.text(`${lang === 'en' ? 'Date' : 'Fecha'}: ${dateStr}`, 194, 26, { align: 'right' });

      // Title & Non-Binding Notice
      let y = 56;
      doc.setTextColor(17, 17, 19);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text(
        lang === 'en'
          ? 'Indicative Web Project Estimate (Non-Binding)'
          : 'Estimacion Orientativa de Proyecto Web (No Vinculante)',
        16,
        y
      );

      y += 7;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(82, 82, 91);
      const disclaimer =
        lang === 'en'
          ? 'All values in USD are indicative references. Final pricing, exact schedule, and payment terms are agreed in writing after project discovery.'
          : 'Los valores en USD son referenciales y no vinculantes. El presupuesto definitivo, plazo exacto y forma de pago se confirman por escrito tras el relevamiento.';
      const wrappedDisclaimer = doc.splitTextToSize(disclaimer, 178);
      doc.text(wrappedDisclaimer, 16, y);
      y += wrappedDisclaimer.length * 4.8 + 6;

      // Base tier
      doc.setFillColor(248, 248, 246);
      doc.setDrawColor(225, 224, 218);
      doc.roundedRect(16, y, 178, 22, 2.5, 2.5, 'FD');

      doc.setTextColor(154, 111, 38);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.text(lang === 'en' ? '01. BASE WEB FORMAT' : '01. FORMATO WEB BASE', 22, y + 8);

      doc.setTextColor(17, 17, 19);
      doc.setFontSize(11.5);
      doc.text(currentTier.name, 22, y + 16);
      doc.text(`$${currentTier.basePriceUsd} USD`, 188, y + 15, { align: 'right' });

      // Add-ons
      y += 32;
      doc.setTextColor(154, 111, 38);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.text(
        lang === 'en' ? '02. COMPLEMENTARY MODULES' : '02. MODULOS COMPLEMENTARIOS',
        16,
        y
      );

      const chosenAddons = selectedAddons
        .map((id) => availableAddons.find((a) => a.id === id))
        .filter((a): a is NonNullable<typeof a> => Boolean(a));

      y += 7;
      if (chosenAddons.length === 0) {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(9.5);
        doc.setTextColor(113, 113, 122);
        doc.text(
          lang === 'en' ? 'No complementary modules selected.' : 'Sin modulos complementarios seleccionados.',
          16,
          y
        );
        y += 8;
      } else {
        chosenAddons.forEach((addon) => {
          doc.setFillColor(252, 252, 250);
          doc.setDrawColor(230, 229, 224);
          doc.roundedRect(16, y - 4.5, 178, 11.5, 2, 2, 'FD');
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(9.5);
          doc.setTextColor(24, 24, 27);
          doc.text(`+ ${addon.name}`, 21, y + 2.5);
          doc.setTextColor(154, 111, 38);
          doc.text(`+$${addon.priceUsd} USD`, 188, y + 2.5, { align: 'right' });
          y += 14;
        });
      }

      // Timeline
      y += 4;
      doc.setTextColor(154, 111, 38);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.text(lang === 'en' ? '03. DELIVERY PRIORITY' : '03. PRIORIDAD DE ENTREGA', 16, y);
      y += 7;
      doc.setTextColor(24, 24, 27);
      doc.setFontSize(10);
      doc.text(
        isExpress
          ? `${t('calc_timeline_exp_title')} (${breakdown.timelineLabel})`
          : `${t('calc_timeline_std_title')} (${breakdown.timelineLabel})`,
        16,
        y
      );
      doc.text(
        isExpress ? `+$${breakdown.expressPriceUsd} USD` : lang === 'en' ? 'Included' : 'Incluido',
        188,
        y,
        { align: 'right' }
      );

      // Total Box
      y += 12;
      doc.setFillColor(17, 17, 21);
      doc.roundedRect(16, y, 178, 28, 3, 3, 'F');
      doc.setTextColor(212, 175, 106);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.text(
        lang === 'en' ? 'INDICATIVE ESTIMATED REFERENCE' : 'REFERENCIA ESTIMADA ORIENTATIVA',
        22,
        y + 10
      );
      doc.setTextColor(180, 180, 190);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.text(
        lang === 'en'
          ? 'Commercial conditions, payment schedule & support scope are agreed per project.'
          : 'Condiciones comerciales, pagos y soporte se acuerdan por proyecto en propuesta formal.',
        22,
        y + 19
      );
      doc.setTextColor(245, 225, 181);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(17);
      doc.text(`$${breakdown.totalUsd} USD`, 188, y + 17, { align: 'right' });

      // Contact footer (honest: only includes configured email if present)
      doc.setDrawColor(225, 224, 218);
      doc.line(16, 272, 194, 272);
      doc.setTextColor(82, 82, 91);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      const footerParts = [
        siteConfig.brandName,
        `WhatsApp: ${siteConfig.contact.whatsappDisplay}`,
        siteConfig.contact.email ? siteConfig.contact.email : null,
      ].filter(Boolean);
      doc.text(footerParts.join('  |  '), 105, 279, { align: 'center' });

      doc.save(`Estimacion_Vertice_Web_${selectedTier}_${breakdown.totalUsd}USD.pdf`);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const whatsappUrl = buildCalculatorWhatsAppUrl(
    currentConfig,
    lang,
    siteConfig.contact.whatsappNumber
  );

  const showMobileBar = isSectionInView && !isSummaryInView;

  return (
    <section
      id="cotizador"
      ref={sectionRef}
      className={`${
        hideHeaderTitle ? 'py-12 md:py-16' : 'py-20 md:py-28'
      } bg-[#f3f2ee]/65 dark:bg-[#0c0c10] border-b border-zinc-200/80 dark:border-white/[0.07]`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal className="max-w-3xl mb-10">
          {!hideHeaderTitle && (
            <>
              <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a] mb-3">
                {t('calc_kicker')}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight [text-wrap:balance]">
                {t('calc_headline')}
              </h2>
            </>
          )}
          <p className={`${hideHeaderTitle ? '' : 'mt-3'} text-base text-zinc-600 dark:text-zinc-300 leading-relaxed`}>
            {t('calc_subhead')}
          </p>

          {/* Explicit Non-Binding Estimate Disclaimer */}
          <div className="mt-5 flex items-start gap-3 p-4 rounded-lg border border-zinc-300/80 dark:border-[#d4af6a]/25 bg-white dark:bg-[#111115] text-xs text-zinc-700 dark:text-zinc-300">
            <Info className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-zinc-950 dark:text-zinc-100 block">
                {t('calc_disclaimer_title')}
              </span>
              <span className="mt-0.5 block leading-relaxed">{t('calc_disclaimer_body')}</span>
            </div>
          </div>
        </Reveal>

        {loadedFromSharedLink && (
          <div className="mb-6 flex items-center justify-between gap-3 px-4 py-3 rounded-lg border border-[#d4af6a]/40 bg-[#d4af6a]/10 text-xs text-zinc-900 dark:text-[#f5e1b5]">
            <span>{t('calc_shared_notice')}</span>
            <button
              type="button"
              onClick={handleReset}
              className="font-semibold underline cursor-pointer shrink-0"
            >
              {t('calc_summary_reset')}
            </button>
          </div>
        )}

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-8 min-w-0">
            {/* Step 1: Base Web Tier */}
            <div>
              <h3 className="text-xs font-mono font-semibold text-zinc-700 dark:text-zinc-300 mb-3.5">
                {t('calc_step1')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(['basic', 'multipage', 'ecommerce'] as WebTierId[]).map((tierId) => {
                  const tier = tiers[tierId];
                  const isSelected = selectedTier === tierId;
                  const isPreviewOpen = expandedTierId === tierId;
                  return (
                    <div
                      key={tierId}
                      className={`rounded-lg border transition-colors flex flex-col justify-between overflow-hidden ${
                        isSelected
                          ? 'border-zinc-950 dark:border-[#d4af6a] bg-white dark:bg-[#15151c]'
                          : 'border-zinc-200 dark:border-white/[0.08] bg-white/80 dark:bg-[#111115]'
                      }`}
                    >
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleSelectTier(tierId)}
                        className="w-full p-4 text-left cursor-pointer flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d4af6a]"
                      >
                        <span className="block text-xs font-mono font-semibold text-[#9a6f26] dark:text-[#d4af6a] tabular-nums">
                          {lang === 'en' ? 'From' : 'Desde'} ${tier.basePriceUsd} USD
                        </span>
                        <span className="block text-sm font-bold text-zinc-950 dark:text-zinc-50 mt-1 leading-snug">
                          {tier.name}
                        </span>
                        <span className="block text-xs text-zinc-500 dark:text-zinc-400 mt-1.5">
                          {tier.standardTimeline}
                        </span>
                      </button>

                      <button
                        type="button"
                        aria-expanded={isPreviewOpen}
                        onClick={() =>
                          setExpandedPreviewId((prev) => toggleAccordionPreview(prev, tierId))
                        }
                        className={`w-full px-4 py-2 border-t text-xs font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isPreviewOpen
                            ? 'bg-zinc-100 dark:bg-white/[0.06] border-zinc-200 dark:border-white/[0.1] text-zinc-950 dark:text-[#e5c787]'
                            : 'bg-zinc-50/70 dark:bg-white/[0.02] border-zinc-200/80 dark:border-white/[0.07] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                        }`}
                      >
                        <span>
                          {isPreviewOpen ? t('calc_preview_hide') : t('calc_preview_show')}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isPreviewOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {!isSmUp && (
                        <AccordionPreviewPanel
                          mode="inline"
                          preview={isPreviewOpen ? previews[tierId] : null}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {isSmUp && (
                <AccordionPreviewPanel
                  mode="drawer"
                  preview={expandedTierId ? previews[expandedTierId] : null}
                />
              )}
            </div>

            {/* Step 2: Compatible Add-ons */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <h3 className="text-xs font-mono font-semibold text-zinc-700 dark:text-zinc-300">
                  {t('calc_step2')}
                </h3>
                {selectedAddons.length > 0 && (
                  <span className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a] tabular-nums">
                    {selectedAddons.length}/{availableAddons.length}
                  </span>
                )}
              </div>

              <div className="space-y-2.5">
                {availableAddons.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  const isExpanded = expandedAddonId === addon.id;
                  return (
                    <div
                      key={addon.id}
                      className={`rounded-lg border transition-colors overflow-hidden ${
                        isChecked
                          ? 'border-zinc-950 dark:border-[#d4af6a]/70 bg-white dark:bg-[#15151c]'
                          : 'border-zinc-200 dark:border-white/[0.08] bg-white/80 dark:bg-[#111115]'
                      }`}
                    >
                      <div className="p-4 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          aria-pressed={isChecked}
                          onClick={() => toggleAddon(addon.id)}
                          className="flex items-start gap-3 flex-1 min-w-0 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] rounded-sm"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                              isChecked
                                ? 'bg-[#d4af6a] border-[#d4af6a] text-[#09090b]'
                                : 'border-zinc-300 dark:border-white/20 bg-transparent'
                            }`}
                          >
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[2.75]" />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                              {addon.name}
                            </span>
                            <span className="block text-xs text-zinc-600 dark:text-zinc-400 mt-0.5 leading-relaxed">
                              {addon.description}
                            </span>
                          </span>
                        </button>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs font-mono font-semibold text-[#9a6f26] dark:text-[#d4af6a] tabular-nums whitespace-nowrap">
                            +${addon.priceUsd} USD
                          </span>
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            aria-label={`${
                              isExpanded ? t('calc_preview_hide') : t('calc_preview_show')
                            }: ${addon.name}`}
                            onClick={() =>
                              setExpandedPreviewId((prev) =>
                                toggleAccordionPreview(prev, addon.id)
                              )
                            }
                            className="p-2 rounded-md border border-zinc-200 dark:border-white/[0.1] text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-[#e5c787] transition-colors cursor-pointer"
                          >
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>
                      </div>

                      <AccordionPreviewPanel
                        mode="inline"
                        preview={isExpanded ? previews[addon.id] : null}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Delivery Priority */}
            <div>
              <h3 className="text-xs font-mono font-semibold text-zinc-700 dark:text-zinc-300 mb-3.5">
                {t('calc_step3')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    id: 'timeline_standard' as const,
                    selected: !isExpress,
                    onSelect: () => setIsExpress(false),
                    title: t('calc_timeline_std_title'),
                    desc: `${currentTier.standardTimeline} · ${t('calc_timeline_std_desc')}`,
                    priceLabel: lang === 'en' ? 'Included' : 'Incluido',
                  },
                  {
                    id: 'timeline_express' as const,
                    selected: isExpress,
                    onSelect: () => setIsExpress(true),
                    title: t('calc_timeline_exp_title'),
                    desc: `${currentTier.expressTimeline} · ${t('calc_timeline_exp_desc')}`,
                    priceLabel: `+$${currentTier.expressPriceUsd} USD`,
                  },
                ].map((opt) => {
                  const isOpen = expandedTimelineId === opt.id;
                  return (
                    <div
                      key={opt.id}
                      className={`rounded-lg border transition-colors flex flex-col justify-between overflow-hidden ${
                        opt.selected
                          ? 'border-zinc-950 dark:border-[#d4af6a] bg-white dark:bg-[#15151c]'
                          : 'border-zinc-200 dark:border-white/[0.08] bg-white/80 dark:bg-[#111115]'
                      }`}
                    >
                      <button
                        type="button"
                        aria-pressed={opt.selected}
                        onClick={opt.onSelect}
                        className="w-full p-4 text-left cursor-pointer flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d4af6a]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                            {opt.title}
                          </span>
                          <span className="text-xs font-mono font-semibold text-[#9a6f26] dark:text-[#d4af6a] tabular-nums whitespace-nowrap">
                            {opt.priceLabel}
                          </span>
                        </div>
                        <span className="block text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                          {opt.desc}
                        </span>
                      </button>

                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setExpandedPreviewId((prev) => toggleAccordionPreview(prev, opt.id))
                        }
                        className="w-full px-4 py-2 border-t border-zinc-200/80 dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.02] text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 flex items-center justify-between cursor-pointer"
                      >
                        <span>{isOpen ? t('calc_preview_hide') : t('calc_preview_show')}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {!isSmUp && (
                        <AccordionPreviewPanel
                          mode="inline"
                          preview={isOpen ? previews[opt.id] : null}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {isSmUp && (
                <AccordionPreviewPanel
                  mode="drawer"
                  preview={expandedTimelineId ? previews[expandedTimelineId] : null}
                />
              )}
            </div>
          </div>

          {/* Sticky Summary Panel */}
          <div ref={summaryRef} className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-xl border border-zinc-200 dark:border-[#d4af6a]/30 bg-white dark:bg-[#111115] p-6 sm:p-7 space-y-6 shadow-lg shadow-black/5 dark:shadow-black/40">
              <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-zinc-200 dark:border-white/[0.08]">
                <h3 className="text-base font-bold text-zinc-950 dark:text-zinc-50">
                  {t('calc_summary_title')}
                </h3>
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  {t('calc_summary_currency')}
                </span>
              </div>

              {/* Line Items */}
              <div className="space-y-2.5 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {currentTier.name}
                  </span>
                  <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums shrink-0">
                    ${currentTier.basePriceUsd}
                  </span>
                </div>

                {selectedAddons.map((id) => {
                  const addon = availableAddons.find((a) => a.id === id);
                  if (!addon) return null;
                  return (
                    <div
                      key={addon.id}
                      className="flex items-baseline justify-between gap-4 text-xs text-zinc-600 dark:text-zinc-400"
                    >
                      <span>+ {addon.name}</span>
                      <span className="font-mono tabular-nums shrink-0">+${addon.priceUsd}</span>
                    </div>
                  );
                })}

                {isExpress && (
                  <div className="flex items-baseline justify-between gap-4 text-xs text-[#9a6f26] dark:text-[#d4af6a]">
                    <span>+ {t('calc_timeline_exp_title')}</span>
                    <span className="font-mono tabular-nums shrink-0">
                      +${currentTier.expressPriceUsd}
                    </span>
                  </div>
                )}
              </div>

              {/* Total */}
              <div className="pt-5 border-t border-zinc-200 dark:border-white/[0.08] flex items-end justify-between gap-4">
                <div>
                  <span className="block text-xs text-zinc-500 dark:text-zinc-400">
                    {t('calc_summary_total')}
                  </span>
                  <p
                    data-testid="calculator-total"
                    className="text-3xl sm:text-4xl font-extrabold font-mono text-zinc-950 dark:text-[#e5c787] tabular-nums mt-0.5"
                  >
                    ${breakdown.totalUsd}{' '}
                    <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                      USD
                    </span>
                  </p>
                </div>

                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                    <Clock className="w-3.5 h-3.5 text-[#9a6f26] dark:text-[#d4af6a]" />
                    {t('calc_summary_timeline')}
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 mt-0.5">
                    {breakdown.timelineLabel}
                  </p>
                </div>
              </div>

              {/* Primary + Independent Secondary Actions */}
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleTransferToContact}
                  className="btn-gold-primary w-full py-3 px-4 text-sm font-semibold rounded-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{t('calc_summary_transfer')}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 text-xs font-semibold rounded-md border border-zinc-300 dark:border-white/[0.12] text-zinc-800 dark:text-zinc-200 hover:border-[#9a6f26] dark:hover:border-[#d4af6a]/50 flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{t('calc_summary_whatsapp')}</span>
                </a>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    disabled={isGeneratingPdf}
                    onClick={handleDownloadPdf}
                    className="py-2.5 px-3 text-xs font-medium rounded-md border border-zinc-200 dark:border-white/[0.09] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <FileDown className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">
                      {isGeneratingPdf ? t('calc_summary_pdf_loading') : t('calc_summary_pdf')}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyShareableLink}
                    className="py-2.5 px-3 text-xs font-medium rounded-md border border-zinc-200 dark:border-white/[0.09] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Link2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">
                      {copiedLink ? t('calc_summary_copied') : t('calc_summary_copy')}
                    </span>
                  </button>
                </div>

                {isCustomized && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full py-1.5 text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{t('calc_summary_reset')}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Consultative Bridge for Systems, Automation & Digitalization */}
        <div className="mt-10 rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#111115] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-1.5">
            <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
              {t('calc_bridge_kicker')}
            </p>
            <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">
              {t('calc_bridge_title')}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {t('calc_bridge_desc')}
            </p>
          </div>
          <button
            type="button"
            onClick={onRequestCustomDiagnosis}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md border border-zinc-950 dark:border-[#d4af6a] text-zinc-950 dark:text-[#e5c787] hover:bg-zinc-950 hover:text-white dark:hover:bg-[#d4af6a] dark:hover:text-[#09090b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t('calc_bridge_cta')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Compact Mobile Summary Bar (only while inside calculator and summary off-screen) */}
      {showMobileBar && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-zinc-200 dark:border-white/[0.1] bg-[#fafaf8]/95 dark:bg-[#0c0c10]/95 backdrop-blur-md px-4 py-2.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div>
              <span className="block text-[11px] text-zinc-500 dark:text-zinc-400">
                {t('calc_summary_total')}
              </span>
              <span className="text-base font-bold font-mono text-zinc-950 dark:text-[#e5c787] tabular-nums">
                ${breakdown.totalUsd} USD
              </span>
            </div>
            <button
              type="button"
              onClick={() => summaryRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-gold-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md cursor-pointer"
            >
              <span>{t('calc_mobile_bar_cta')}</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
