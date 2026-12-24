import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Info,
  Mail,
  MessageSquare,
  Phone,
  Send,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useApp } from '../context/ThemeLanguageContext';
import { siteConfig } from '../config/siteConfig';
import {
  ContactFormData,
  ContactServiceOption,
  ContactSpecificServiceOption,
} from '../types';
import {
  buildContactSummaryText,
  buildDirectMailtoUrl,
  buildDirectWhatsAppUrl,
  ContactValidationErrors,
  getContactServiceLabel,
  getSpecificServiceLabel,
  getSpecificServiceOptionsForArea,
  reconcileSpecificServiceForArea,
  submitContactInquiry,
  validateContactForm,
} from '../utils/contactLogic';
import { Reveal } from './Reveal';
import { NotificationToast } from './NotificationToast';

interface ContactSectionProps {
  prefilledService: ContactServiceOption;
  prefilledSpecificService?: ContactSpecificServiceOption;
  prefilledBudget: string;
  prefilledMessage: string;
  hideHeaderTitle?: boolean;
  onClearPrefilledQuote: () => void;
  onEditQuote: () => void;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured';

export const ContactSection: React.FC<ContactSectionProps> = ({
  prefilledService,
  prefilledSpecificService = 'unsure',
  prefilledBudget,
  prefilledMessage,
  hideHeaderTitle = false,
  onClearPrefilledQuote,
  onEditQuote,
}) => {
  const { lang, t } = useApp();

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    service: prefilledService,
    specificService: reconcileSpecificServiceForArea(prefilledService, prefilledSpecificService),
    budget: prefilledBudget,
    message: prefilledMessage,
  });

  const [userEditedMessage, setUserEditedMessage] = useState<boolean>(false);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorReason, setErrorReason] = useState<string>('');
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);
  const [showSuccessToast, setShowSuccessToast] = useState<boolean>(false);

  const copyTimerRef = useRef<number | null>(null);

  // Sincroniza prefills entrantes sin sobreescribir un mensaje redactado manualmente por el usuario.
  useEffect(() => {
    setFormData((prev) => {
      const nextArea = prefilledService;
      const nextSpecific = reconcileSpecificServiceForArea(
        nextArea,
        prefilledSpecificService || prev.specificService
      );
      return {
        ...prev,
        service: nextArea,
        specificService: nextSpecific,
        budget: prefilledBudget || prev.budget,
        message:
          prefilledMessage && !userEditedMessage
            ? prefilledMessage
            : prev.message || prefilledMessage,
      };
    });
  }, [prefilledService, prefilledSpecificService, prefilledBudget, prefilledMessage, userEditedMessage]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const hasPrefilledQuote = Boolean(prefilledBudget && prefilledMessage);
  const specificServiceOptions = getSpecificServiceOptionsForArea(formData.service, lang);
  const resolvedSpecificLabel = getSpecificServiceLabel(formData.specificService, lang);

  const handleAreaChange = (nextArea: ContactServiceOption) => {
    setFormData((prev) => ({
      ...prev,
      service: nextArea,
      specificService: reconcileSpecificServiceForArea(nextArea, prev.specificService),
    }));
  };

  const handleClearQuote = () => {
    setFormData((prev) => ({
      ...prev,
      budget: '',
      message: prev.message === prefilledMessage ? '' : prev.message,
    }));
    setUserEditedMessage(false);
    onClearPrefilledQuote();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formData, lang);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitState('submitting');
    setErrorReason('');

    // Envío estrictamente independiente: nunca abre WhatsApp ni mailto al enviar el formulario.
    const result = await submitContactInquiry(
      formData,
      lang,
      siteConfig.contact.formEndpoint
    );

    if (result.status === 'success') {
      setSubmitState('success');
      setShowSuccessToast(true);
    } else if (result.status === 'unconfigured') {
      setSubmitState('unconfigured');
    } else {
      setSubmitState('error');
      setErrorReason(result.reason);
    }
  };

  const handleCopySummary = async () => {
    const summary = buildContactSummaryText(formData, lang);
    let copied = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        copied = true;
      } catch {
        copied = false;
      }
    }
    if (!copied) {
      try {
        const ta = document.createElement('textarea');
        ta.value = summary;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        copied = true;
      } catch {
        copied = false;
      }
    }
    if (copied) {
      setCopiedSummary(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedSummary(false), 2600);
    }
  };

  const whatsappUrl = buildDirectWhatsAppUrl(
    formData,
    lang,
    siteConfig.contact.whatsappNumber
  );
  const directMailtoUrl = buildDirectMailtoUrl(formData, lang, siteConfig.contact.email);

  const resetForm = () => {
    setSubmitState('idle');
    setErrorReason('');
    setErrors({});
    setUserEditedMessage(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: 'undecided',
      specificService: 'unsure',
      budget: '',
      message: '',
    });
    onClearPrefilledQuote();
  };

  return (
    <section
      id="contacto"
      className={`${
        hideHeaderTitle ? 'py-12 md:py-16' : 'py-20 md:py-28'
      } bg-[#f3f2ee]/65 dark:bg-[#0c0c10]`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!hideHeaderTitle && (
          <Reveal className="max-w-3xl mb-12">
            <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a] mb-3">
              {t('contact_kicker')}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight [text-wrap:balance]">
              {t('contact_headline')}
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {t('contact_subhead')}
            </p>
          </Reveal>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Independent Direct Channels + Live Scope Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#111115] p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">
                  {t('contact_channels_title')}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                  {t('contact_channels_desc')}
                </p>
              </div>

              {/* Active Selection Context Summary */}
              <div
                data-testid="contact-scope-summary"
                className="rounded-lg border border-zinc-200/90 dark:border-white/[0.08] bg-[#fafaf8] dark:bg-[#0d0d12] p-4 space-y-1.5 text-xs"
              >
                <span className="block font-mono text-[11px] text-[#9a6f26] dark:text-[#d4af6a]">
                  {lang === 'en' ? 'SELECTED INQUIRY SCOPE' : 'ALCANCE SELECCIONADO'}
                </span>
                <p className="text-zinc-800 dark:text-zinc-200">
                  <strong className="text-zinc-950 dark:text-zinc-50">
                    {lang === 'en' ? 'Area:' : 'Área:'}
                  </strong>{' '}
                  {getContactServiceLabel(formData.service, lang)}
                </p>
                {resolvedSpecificLabel && (
                  <p className="text-zinc-700 dark:text-zinc-300">
                    <strong className="text-zinc-950 dark:text-zinc-50">
                      {lang === 'en' ? 'Service:' : 'Servicio:'}
                    </strong>{' '}
                    {resolvedSpecificLabel}
                  </p>
                )}
              </div>

              {/* Independent WhatsApp Channel */}
              <div className="pt-5 border-t border-zinc-200 dark:border-white/[0.08] space-y-3">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a] shrink-0 mt-1" />
                  <div className="min-w-0">
                    <span className="block text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      {t('contact_whatsapp_label')}
                    </span>
                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold font-mono text-zinc-950 dark:text-zinc-100 hover:text-[#9a6f26] dark:hover:text-[#e5c787] transition-colors"
                    >
                      {siteConfig.contact.whatsappDisplay}
                    </a>
                    {siteConfig.contact.whatsappIsProvisional && (
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                        {t('contact_whatsapp_provisional')}
                      </p>
                    )}
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="direct-whatsapp-link"
                  className="w-full py-3 px-4 rounded-md border border-emerald-700/30 dark:border-emerald-400/30 bg-emerald-600/10 hover:bg-emerald-600/15 dark:bg-emerald-400/10 dark:hover:bg-emerald-400/15 text-emerald-900 dark:text-emerald-300 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>{t('contact_whatsapp_btn')}</span>
                </a>
              </div>

              {/* Independent Email Channel (only shown as active link if configured via env var) */}
              <div className="pt-5 border-t border-zinc-200 dark:border-white/[0.08]">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a] shrink-0 mt-1" />
                  <div className="min-w-0">
                    <span className="block text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      {t('contact_email_label')}
                    </span>
                    {siteConfig.contact.email && directMailtoUrl ? (
                      <a
                        href={directMailtoUrl}
                        className="text-sm font-semibold text-zinc-950 dark:text-zinc-100 hover:text-[#9a6f26] dark:hover:text-[#e5c787] break-all transition-colors"
                      >
                        {siteConfig.contact.email}
                      </a>
                    ) : (
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                        {t('contact_email_pending')}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Independent Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#111115] p-6 sm:p-8">
              {submitState === 'success' ? (
                <div data-testid="contact-success-state" className="py-6 space-y-5">
                  <div className="flex items-center gap-3 text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="w-6 h-6 shrink-0" />
                    <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">
                      {t('contact_success_title')}
                    </h3>
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {t('contact_success_desc')}
                  </p>

                  <div className="p-4 rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.03] text-xs text-zinc-700 dark:text-zinc-300 space-y-1.5">
                    <p>
                      <strong className="text-zinc-950 dark:text-zinc-100">
                        {t('contact_field_name')}:
                      </strong>{' '}
                      {formData.name}
                    </p>
                    <p>
                      <strong className="text-zinc-950 dark:text-zinc-100">
                        {t('contact_field_email')}:
                      </strong>{' '}
                      {formData.email}
                    </p>
                    <p>
                      <strong className="text-zinc-950 dark:text-zinc-100">
                        {t('contact_field_service')}:
                      </strong>{' '}
                      {getContactServiceLabel(formData.service, lang)}
                    </p>
                    {resolvedSpecificLabel && (
                      <p>
                        <strong className="text-zinc-950 dark:text-zinc-100">
                          {lang === 'en' ? 'Specific service' : 'Servicio específico'}:
                        </strong>{' '}
                        {resolvedSpecificLabel}
                      </p>
                    )}
                    {formData.budget && (
                      <p>
                        <strong className="text-zinc-950 dark:text-zinc-100">
                          {t('contact_field_budget')}:
                        </strong>{' '}
                        {formData.budget}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="btn-gold-primary px-5 py-2.5 text-xs font-semibold rounded-md cursor-pointer"
                  >
                    {t('contact_btn_send_another')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="pb-4 border-b border-zinc-200 dark:border-white/[0.08]">
                    <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">
                      {t('contact_form_title')}
                    </h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                      {t('contact_form_desc')}
                    </p>
                  </div>

                  {/* Preloaded Calculator Banner */}
                  {hasPrefilledQuote && (
                    <div
                      data-testid="contact-prefilled-banner"
                      className="rounded-lg border border-[#d4af6a]/45 bg-[#d4af6a]/10 p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="block text-xs font-mono font-semibold text-[#9a6f26] dark:text-[#d4af6a]">
                            {t('contact_prefilled_title')}
                          </span>
                          <span className="block text-sm font-bold text-zinc-950 dark:text-zinc-100 mt-0.5">
                            {prefilledBudget}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={handleClearQuote}
                          aria-label={t('contact_prefilled_clear')}
                          className="p-1 text-zinc-500 hover:text-zinc-950 dark:hover:text-white cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <button
                          type="button"
                          onClick={onEditQuote}
                          className="inline-flex items-center gap-1.5 font-semibold text-zinc-900 dark:text-[#e5c787] hover:underline cursor-pointer"
                        >
                          <SlidersHorizontal className="w-3.5 h-3.5" />
                          <span>{t('contact_prefilled_edit')}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleClearQuote}
                          className="text-zinc-600 dark:text-zinc-400 hover:underline cursor-pointer"
                        >
                          {t('contact_prefilled_clear')}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Honest Error or Unconfigured Endpoint Banner (NEVER fakes success) */}
                  {submitState === 'error' && (
                    <div
                      role="alert"
                      data-testid="contact-error-state"
                      className="rounded-lg border border-red-500/40 bg-red-500/10 p-4 space-y-3 text-xs text-red-900 dark:text-red-200"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-sm">{t('contact_error_title')}</p>
                          <p className="mt-1 leading-relaxed">{t('contact_error_desc')}</p>
                          {errorReason && (
                            <p className="mt-1 font-mono text-[11px] opacity-80">
                              Detalle: {errorReason}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5 pl-6">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-600/15 border border-emerald-600/30 text-emerald-900 dark:text-emerald-300 font-semibold"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>{t('contact_btn_use_whatsapp')}</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-zinc-400/40 text-zinc-900 dark:text-zinc-100 font-medium cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>
                            {copiedSummary
                              ? t('contact_btn_copied_summary')
                              : t('contact_btn_copy_summary')}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}

                  {submitState === 'unconfigured' && (
                    <div
                      role="status"
                      data-testid="contact-unconfigured-state"
                      className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 space-y-3 text-xs text-amber-950 dark:text-amber-100"
                    >
                      <div className="flex items-start gap-2.5">
                        <Info className="w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-sm">
                            {t('contact_unconfigured_title')}
                          </p>
                          <p className="mt-1 leading-relaxed">
                            {t('contact_unconfigured_desc')}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5 pl-6">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-600/15 border border-emerald-600/35 text-emerald-900 dark:text-emerald-300 font-semibold"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>{t('contact_btn_use_whatsapp')}</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-zinc-400/50 text-zinc-900 dark:text-zinc-100 font-medium cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>
                            {copiedSummary
                              ? t('contact_btn_copied_summary')
                              : t('contact_btn_copy_summary')}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                      >
                        {t('contact_field_name')} <span className="text-[#9a6f26] dark:text-[#d4af6a]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder={t('contact_placeholder_name')}
                        className={`w-full px-3.5 py-2.5 rounded-md border text-sm text-zinc-950 dark:text-zinc-50 bg-[#fafaf8] dark:bg-[#09090b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] ${
                          errors.name
                            ? 'border-red-500'
                            : 'border-zinc-300 dark:border-white/[0.12]'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                      >
                        {t('contact_field_email')} <span className="text-[#9a6f26] dark:text-[#d4af6a]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder={t('contact_placeholder_email')}
                        className={`w-full px-3.5 py-2.5 rounded-md border text-sm text-zinc-950 dark:text-zinc-50 bg-[#fafaf8] dark:bg-[#09090b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] ${
                          errors.email
                            ? 'border-red-500'
                            : 'border-zinc-300 dark:border-white/[0.12]'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Dependent Selectors: Area of Interest -> Specific Service */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                      >
                        {t('contact_field_service')}
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={formData.service}
                        onChange={(e) =>
                          handleAreaChange(e.target.value as ContactServiceOption)
                        }
                        className="w-full px-3.5 py-2.5 rounded-md border border-zinc-300 dark:border-white/[0.12] bg-[#fafaf8] dark:bg-[#09090b] text-sm text-zinc-950 dark:text-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] cursor-pointer"
                      >
                        <option value="undecided">{t('contact_opt_undecided')}</option>
                        <option value="web">{t('contact_opt_web')}</option>
                        <option value="systems">{t('contact_opt_systems')}</option>
                        <option value="automation">{t('contact_opt_automation')}</option>
                        <option value="digitalization">{t('contact_opt_digitalization')}</option>
                        <option value="multiple">
                          {lang === 'en'
                            ? 'Multiple areas / Combined project'
                            : 'Múltiples áreas / Proyecto integral'}
                        </option>
                        <option value="other">
                          {lang === 'en' ? 'Other technology inquiry' : 'Otra consulta tecnológica'}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-specific-service"
                        className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                      >
                        {lang === 'en' ? 'Specific service' : 'Servicio específico'}
                      </label>
                      <select
                        id="contact-specific-service"
                        name="specificService"
                        value={formData.specificService ?? 'unsure'}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            specificService: e.target.value as ContactSpecificServiceOption,
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-md border border-zinc-300 dark:border-white/[0.12] bg-[#fafaf8] dark:bg-[#09090b] text-sm text-zinc-950 dark:text-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] cursor-pointer"
                      >
                        {specificServiceOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Phone & Budget (both optional) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                        >
                          {t('contact_field_phone')}
                        </label>
                        <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          {t('contact_field_optional')}
                        </span>
                      </div>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder={t('contact_placeholder_phone')}
                        className="w-full px-3.5 py-2.5 rounded-md border border-zinc-300 dark:border-white/[0.12] bg-[#fafaf8] dark:bg-[#09090b] text-sm text-zinc-950 dark:text-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a]"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="contact-budget"
                          className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                        >
                          {t('contact_field_budget')}
                        </label>
                        <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          {t('contact_field_optional')}
                        </span>
                      </div>
                      <input
                        id="contact-budget"
                        name="budget"
                        type="text"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        placeholder={t('contact_placeholder_budget')}
                        className="w-full px-3.5 py-2.5 rounded-md border border-zinc-300 dark:border-white/[0.12] bg-[#fafaf8] dark:bg-[#09090b] text-sm text-zinc-950 dark:text-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a]"
                      />
                    </div>
                  </div>

                  {/* Project Description */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5"
                    >
                      {t('contact_field_message')}{' '}
                      <span className="text-[#9a6f26] dark:text-[#d4af6a]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setUserEditedMessage(true);
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder={t('contact_placeholder_message')}
                      className={`w-full px-3.5 py-2.5 rounded-md border text-sm text-zinc-950 dark:text-zinc-50 bg-[#fafaf8] dark:bg-[#09090b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] ${
                        errors.message
                          ? 'border-red-500'
                          : 'border-zinc-300 dark:border-white/[0.12]'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitState === 'submitting'}
                      className="btn-gold-primary w-full py-3.5 px-5 text-sm font-semibold rounded-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      <Send className="w-4 h-4 shrink-0" />
                      <span>
                        {submitState === 'submitting'
                          ? t('contact_btn_submitting')
                          : submitState === 'error'
                          ? t('contact_btn_retry')
                          : t('contact_btn_submit')}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <NotificationToast
        visible={showSuccessToast}
        onClose={() => setShowSuccessToast(false)}
        title={t('contact_success_title')}
        message={t('contact_success_desc')}
      />
    </section>
  );
};
