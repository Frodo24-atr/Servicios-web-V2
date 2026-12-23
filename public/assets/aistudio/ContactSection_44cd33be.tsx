import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MessageSquare,
  Send,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { ContactFormData, ServiceTierId } from '../types';
import { useApp } from '../context/ThemeLanguageContext';
import { Reveal } from './Reveal';
import { triggerSuccessConfetti } from '../utils/confetti';
import { SpotlightCard } from './SpotlightCard';
import { NotificationToast } from './NotificationToast';

interface ContactSectionProps {
  prefilledService?: ServiceTierId | 'undecided';
  prefilledMessage?: string;
  prefilledBudget?: string;
  onClearPrefilledQuote?: () => void;
  onEditQuote?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  prefilledService = 'undecided',
  prefilledMessage = '',
  prefilledBudget = '',
  onClearPrefilledQuote,
  onEditQuote,
}) => {
  const { lang, t } = useApp();

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    service: prefilledService,
    budget: prefilledBudget,
    message: prefilledMessage,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      service: prefilledService ?? prev.service,
      message: prefilledMessage || (prefilledBudget === '' && prev.budget ? '' : prev.message),
      budget: prefilledBudget,
    }));
  }, [prefilledService, prefilledMessage, prefilledBudget]);

  const handleClearPrefilledQuote = () => {
    setFormData((prev) => ({
      ...prev,
      service: 'undecided',
      budget: '',
      message: prev.message === prefilledMessage ? '' : prev.message,
    }));
    onClearPrefilledQuote?.();
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) {
      errs.name =
        lang === 'en' ? 'Please enter your full name' : 'Por favor ingresa tu nombre completo';
    }
    if (!formData.email.trim()) {
      errs.email =
        lang === 'en' ? 'Email address is required' : 'El correo electrónico es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email =
        lang === 'en'
          ? 'Please enter a valid email address'
          : 'Ingresa un correo electrónico válido';
    }
    if (!formData.message.trim()) {
      errs.message =
        lang === 'en'
          ? 'Please describe your web requirements or goal'
          : 'Por favor describe brevemente qué tipo de web necesitas o tu objetivo';
    } else if (formData.message.trim().length < 10) {
      errs.message =
        lang === 'en'
          ? 'Message must be at least 10 characters long'
          : 'El mensaje debe tener al menos 10 caracteres';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const getServiceLabel = (serviceId: string) => {
    if (serviceId === 'basic') return t('contact_opt_basic');
    if (serviceId === 'multipage') return t('contact_opt_multipage');
    if (serviceId === 'ecommerce') return t('contact_opt_ecommerce');
    return t('contact_opt_undecided');
  };

  const getWhatsAppLink = () => {
    const serviceName = getServiceLabel(formData.service);
    if (lang === 'en') {
      const lines = [
        `Hello Vértice Web Studio, I am sending my project inquiry:`,
        ``,
        `• *Name:* ${formData.name || 'Prospective Client'}`,
        `• *Email:* ${formData.email || 'Not provided'}`,
        formData.phone ? `• *Phone / WhatsApp:* ${formData.phone}` : null,
        `• *Solution:* ${serviceName}`,
        formData.budget ? `• *Estimated Budget:* ${formData.budget}` : null,
        `• *Project Details:* ${formData.message || 'Need guidance'}`,
      ]
        .filter(Boolean)
        .join('\n');
      return `https://wa.me/5491150977425?text=${encodeURIComponent(lines)}`;
    }

    const lines = [
      `Hola Vértice Web Studio, envío los datos de mi consulta web:`,
      ``,
      `• *Nombre:* ${formData.name || 'Interesado'}`,
      `• *Email:* ${formData.email || 'No especificado'}`,
      formData.phone ? `• *Teléfono / WhatsApp:* ${formData.phone}` : null,
      `• *Solución de interés:* ${serviceName}`,
      formData.budget ? `• *Presupuesto estimado:* ${formData.budget}` : null,
      `• *Detalles del proyecto:* ${formData.message || 'Solicito asesoramiento'}`,
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/5491150977425?text=${encodeURIComponent(lines)}`;
  };

  const getMailtoLink = () => {
    const serviceName = getServiceLabel(formData.service);
    const subject =
      lang === 'en'
        ? `Web Project Inquiry - ${formData.name || 'Client'} (${serviceName})`
        : `Consulta de Proyecto Web - ${formData.name || 'Cliente'} (${serviceName})`;

    const body =
      lang === 'en'
        ? [
            `Hello Vértice Web Studio,`,
            ``,
            `Here are the details of my project inquiry:`,
            `- Full Name: ${formData.name}`,
            `- Email: ${formData.email}`,
            `- Phone / WhatsApp: ${formData.phone || 'Not provided'}`,
            `- Target Solution: ${serviceName}`,
            formData.budget ? `- Estimated Budget: ${formData.budget}` : null,
            ``,
            `Project Details / Message:`,
            `${formData.message}`,
          ]
            .filter((l) => l !== null)
            .join('\n')
        : [
            `Hola Vértice Web Studio,`,
            ``,
            `A continuación envío los datos de mi consulta y proyecto:`,
            `- Nombre completo: ${formData.name}`,
            `- Correo electrónico: ${formData.email}`,
            `- Teléfono / WhatsApp: ${formData.phone || 'No especificado'}`,
            `- Tipo de solución: ${serviceName}`,
            formData.budget ? `- Presupuesto estimado: ${formData.budget}` : null,
            ``,
            `Detalles del proyecto / Mensaje:`,
            `${formData.message}`,
          ]
            .filter((l) => l !== null)
            .join('\n');

    return `mailto:contacto@verticestudio.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const triggerExternalLink = (href: string, newTab: boolean) => {
    const anchor = document.createElement('a');
    anchor.href = href;
    if (newTab) {
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    }
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const waUrl = getWhatsAppLink();
    const mailtoUrl = getMailtoLink();
    const serviceName = getServiceLabel(formData.service);

    // 1. Open WhatsApp immediately with all loaded form data
    triggerExternalLink(waUrl, true);

    // 2. Simultaneously dispatch email via background AJAX + native mailto client
    fetch('https://formsubmit.co/ajax/contacto@verticestudio.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `Nueva Consulta Vértice Web Studio - ${formData.name}`,
        Nombre: formData.name,
        Email: formData.email,
        Telefono: formData.phone || 'No especificado',
        Servicio: serviceName,
        Presupuesto: formData.budget || 'A cotizar',
        Mensaje: formData.message,
      }),
    }).catch(() => {
      // Fallback handled by mailto trigger and confirmation buttons
    });

    setTimeout(() => {
      triggerExternalLink(mailtoUrl, false);
      setIsSubmitting(false);
      setIsSubmitted(true);
      setShowToast(true);
      triggerSuccessConfetti();
    }, 400);
  };

  return (
    <section
      id="contacto"
      className="py-20 md:py-28 bg-[#faf8f5] dark:bg-[#070709] relative overflow-hidden transition-colors"
    >
      {/* Ambient Gold Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-10 w-[420px] h-[420px] bg-amber-500/[0.07] rounded-full blur-[130px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal direction="up" delay={40} className="max-w-3xl mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-amber-800 dark:text-amber-200/90 bg-amber-500/10 dark:bg-amber-400/[0.08] px-3.5 py-1.5 rounded-full border border-amber-600/25 dark:border-amber-300/25 mb-3">
            <span>{t('contact_kicker_1')}</span>
            <span aria-hidden="true" className="text-amber-500/60">
              ·
            </span>
            <span>{t('contact_kicker_2')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-950 dark:text-white tracking-tight [text-wrap:balance] break-words">
            {t('contact_headline')}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600 dark:text-neutral-300/90 break-words">
            {t('contact_subhead')}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Information */}
          <Reveal direction="up" delay={100} className="lg:col-span-5 space-y-6 min-w-0">
            <SpotlightCard className="p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-[#0d0d12]/85 backdrop-blur-xl border border-stone-200/90 dark:border-amber-400/20 shadow-lg">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-stone-950 dark:text-white">
                    {t('contact_channels_title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-neutral-400 leading-relaxed break-words mt-1.5">
                    {t('contact_channels_subhead')}
                  </p>
                </div>

                {/* Visible Phone / WhatsApp Number */}
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="p-3 rounded-2xl bg-emerald-500/12 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-neutral-400 block">
                      {t('contact_phone_label')}
                    </span>
                    <a
                      href="https://wa.me/5491150977425"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base sm:text-lg font-bold text-stone-950 dark:text-white hover:text-amber-700 dark:hover:text-amber-300 font-mono transition-colors block break-words"
                    >
                      +54 9 11 5097-7425
                    </a>
                    <p className="text-xs text-stone-500 dark:text-neutral-400 mt-0.5">
                      {t('contact_phone_note')}
                    </p>
                  </div>
                </div>

                {/* Visible Email Address */}
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="p-3 rounded-2xl bg-amber-500/12 border border-amber-500/25 text-amber-700 dark:text-amber-300 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-neutral-400 block">
                      {t('contact_email_label')}
                    </span>
                    <a
                      href="mailto:contacto@verticestudio.com"
                      className="text-sm sm:text-base font-bold text-stone-950 dark:text-white hover:text-amber-700 dark:hover:text-amber-300 transition-colors block break-all"
                    >
                      contacto@verticestudio.com
                    </a>
                    <p className="text-xs text-stone-500 dark:text-neutral-400 mt-0.5">
                      {t('contact_email_note')}
                    </p>
                  </div>
                </div>

                {/* Fast WhatsApp CTA Button */}
                <div className="pt-2 border-t border-stone-200 dark:border-white/[0.08]">
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-4 text-sm font-bold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-all shadow-md shadow-emerald-500/15 text-center"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <span>{t('contact_whatsapp_btn')}</span>
                  </a>
                </div>
              </div>
            </SpotlightCard>

            {/* Remote Agency Note */}
            <div className="p-5 rounded-2xl border border-stone-200/90 dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.03] space-y-1.5 text-xs text-stone-600 dark:text-neutral-400">
              <div className="flex items-center gap-2 font-bold text-stone-950 dark:text-amber-100">
                <Clock className="w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0" />
                <span>{t('contact_remote_title')}</span>
              </div>
              <p className="break-words">{t('contact_remote_desc')}</p>
            </div>
          </Reveal>

          {/* Right Column: Contact Form */}
          <Reveal direction="up" delay={150} className="lg:col-span-7 min-w-0">
            <SpotlightCard className="bg-white/95 dark:bg-[#0d0d12]/90 backdrop-blur-xl rounded-3xl border border-stone-200/90 dark:border-amber-400/20 p-6 sm:p-8 lg:p-9 shadow-xl min-w-0 transition-colors">
              {isSubmitted ? (
                <div className="py-8 text-center space-y-5">
                  <div className="w-16 h-16 rounded-full bg-amber-400/20 text-amber-600 dark:text-amber-300 flex items-center justify-center mx-auto shadow-md ring-4 ring-amber-400/15">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-stone-950 dark:text-white break-words">
                    {t('contact_success_title')}
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-neutral-300 max-w-md mx-auto leading-relaxed break-words">
                    {t('contact_success_desc_1')} <strong>{formData.name}</strong>
                    {t('contact_success_desc_2')} <strong>{formData.email}</strong>{' '}
                    {t('contact_success_desc_3')}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      <MessageSquare className="w-3.5 h-3.5" />
                      {lang === 'en' ? 'Sent to WhatsApp' : 'Enviado a WhatsApp'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-xs font-bold text-amber-800 dark:text-amber-300">
                      <Mail className="w-3.5 h-3.5" />
                      {lang === 'en' ? 'Sent to Email' : 'Enviado por Correo'}
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-stone-100/80 dark:bg-white/[0.04] border border-stone-200 dark:border-white/10 max-w-md mx-auto text-left text-xs text-stone-700 dark:text-neutral-300 space-y-1.5">
                    <span className="font-bold text-stone-950 dark:text-amber-200 block">
                      {t('contact_summary_title')}
                    </span>
                    <p>
                      <strong>{t('contact_summary_service')}</strong>{' '}
                      {getServiceLabel(formData.service)}
                    </p>
                    {formData.budget && (
                      <p>
                        <strong>{lang === 'en' ? 'Estimated Budget:' : 'Presupuesto:'}</strong>{' '}
                        {formData.budget}
                      </p>
                    )}
                    {formData.phone && (
                      <p>
                        <strong>{t('contact_summary_phone')}</strong> {formData.phone}
                      </p>
                    )}
                    <p className="line-clamp-3 break-words">
                      <strong>{t('contact_summary_message')}</strong> {formData.message}
                    </p>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5">
                    <a
                      href={getWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-colors w-full sm:w-auto"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'Open in WhatsApp' : 'Abrir en WhatsApp'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={getMailtoLink()}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold text-amber-950 dark:text-amber-100 bg-amber-400/20 hover:bg-amber-400/30 border border-amber-500/40 rounded-xl transition-colors w-full sm:w-auto"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'Open Email Client' : 'Abrir en Correo'}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          service: 'undecided',
                          budget: '',
                          message: '',
                        });
                      }}
                      className="px-4 py-2.5 text-xs font-semibold text-stone-700 dark:text-neutral-300 hover:text-stone-950 dark:hover:text-white cursor-pointer"
                    >
                      {t('contact_btn_send_another')}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <div className="border-b border-stone-200 dark:border-white/[0.08] pb-3.5 mb-3">
                    <h3 className="text-lg font-bold text-stone-950 dark:text-white">
                      {t('contact_form_title')}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-neutral-400 mt-0.5">
                      {t('contact_form_subhead')}
                    </p>
                  </div>

                  {/* Prefilled Quote Summary Banner */}
                  {formData.budget && (
                    <div
                      data-testid="contact-prefilled-banner"
                      className="rounded-2xl border border-amber-500/40 dark:border-amber-400/35 bg-amber-50/80 dark:bg-amber-400/[0.08] p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span className="w-8 h-8 rounded-xl bg-amber-400 text-neutral-950 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                            <Sparkles className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 block">
                              {lang === 'en'
                                ? 'Preloaded estimate from calculator'
                                : 'Presupuesto precargado del cotizador'}
                            </span>
                            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 mt-0.5">
                              <span className="text-sm font-bold text-stone-950 dark:text-white">
                                {getServiceLabel(formData.service)}
                              </span>
                              <span className="text-sm font-mono font-extrabold text-amber-800 dark:text-amber-200 tabular-nums">
                                {formData.budget}
                              </span>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleClearPrefilledQuote}
                          aria-label={
                            lang === 'en'
                              ? 'Remove preloaded estimate'
                              : 'Quitar presupuesto precargado'
                          }
                          className="p-1.5 rounded-lg text-stone-500 dark:text-neutral-400 hover:text-stone-950 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-amber-500/20">
                        <span className="text-[11px] text-stone-600 dark:text-neutral-300">
                          {lang === 'en'
                            ? 'Breakdown included automatically in your message below.'
                            : 'El desglose ya quedó incluido en el mensaje para tu consulta.'}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          {onEditQuote && (
                            <button
                              type="button"
                              onClick={onEditQuote}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 dark:bg-white/[0.07] hover:bg-white dark:hover:bg-white/[0.12] border border-amber-500/30 text-[11px] font-bold text-amber-900 dark:text-amber-200 transition-colors cursor-pointer"
                            >
                              <SlidersHorizontal className="w-3 h-3" />
                              <span>
                                {lang === 'en' ? 'Edit in calculator' : 'Editar en cotizador'}
                              </span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={handleClearPrefilledQuote}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-stone-600 dark:text-neutral-300 hover:text-stone-950 dark:hover:text-white transition-colors cursor-pointer"
                          >
                            <span>{lang === 'en' ? 'Remove' : 'Quitar'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-bold text-stone-700 dark:text-neutral-300 uppercase tracking-wider mb-1.5"
                    >
                      {t('contact_field_name')} <span className="text-amber-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      placeholder={lang === 'en' ? 'e.g. John Miller' : 'Ej. Carlos Mendoza'}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-stone-950 dark:text-white dark:bg-black/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 transition-colors ${
                        errors.name
                          ? 'border-red-500 bg-red-50/20'
                          : 'border-stone-300 dark:border-white/12 bg-stone-50/70'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Email & Phone Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold text-stone-700 dark:text-neutral-300 uppercase tracking-wider mb-1.5"
                      >
                        {t('contact_field_email')} <span className="text-amber-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        placeholder="name@company.com"
                        className={`w-full px-4 py-3 rounded-xl border text-sm text-stone-950 dark:text-white dark:bg-black/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 transition-colors ${
                          errors.email
                            ? 'border-red-500 bg-red-50/20'
                            : 'border-stone-300 dark:border-white/12 bg-stone-50/70'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="phone"
                          className="block text-xs font-bold text-stone-700 dark:text-neutral-300 uppercase tracking-wider"
                        >
                          {t('contact_field_phone')}
                        </label>
                        <span className="text-[11px] text-stone-400">
                          {t('contact_field_phone_opt')}
                        </span>
                      </div>
                      <input
                        type="tel"
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+54 9 11 ..."
                        className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-white/12 bg-stone-50/70 dark:bg-black/40 text-sm text-stone-950 dark:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Service Selection */}
                  <div>
                    <label
                      htmlFor="service"
                      className="block text-xs font-bold text-stone-700 dark:text-neutral-300 uppercase tracking-wider mb-1.5"
                    >
                      {t('contact_field_service')}
                    </label>
                    <select
                      id="service"
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          service: e.target.value as ServiceTierId | 'undecided',
                        })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-white/12 bg-stone-50/70 dark:bg-[#121218] text-sm text-stone-950 dark:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 transition-colors cursor-pointer"
                    >
                      <option value="undecided">{t('contact_opt_undecided')}</option>
                      <option value="basic">{t('contact_opt_basic')}</option>
                      <option value="multipage">{t('contact_opt_multipage')}</option>
                      <option value="ecommerce">{t('contact_opt_ecommerce')}</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="message"
                        className="block text-xs font-bold text-stone-700 dark:text-neutral-300 uppercase tracking-wider"
                      >
                        {t('contact_field_message')} <span className="text-amber-500">*</span>
                      </label>
                      <span className="text-[11px] text-stone-400">
                        {t('contact_field_message_min')}
                      </span>
                    </div>
                    <textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: '' });
                      }}
                      placeholder={t('contact_placeholder_message')}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-stone-950 dark:text-white dark:bg-black/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 transition-colors ${
                        errors.message
                          ? 'border-red-500 bg-red-50/20'
                          : 'border-stone-300 dark:border-white/12 bg-stone-50/70'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit button */}
                  <div className="pt-2 space-y-2.5">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-liquid-gold w-full py-4 px-6 text-sm font-extrabold disabled:opacity-50 flex items-center justify-center gap-2.5 cursor-pointer rounded-xl"
                    >
                      {isSubmitting ? (
                        <span>{t('contact_btn_submitting')}</span>
                      ) : (
                        <>
                          <MessageSquare className="w-4 h-4 shrink-0" />
                          <span>
                            {lang === 'en'
                              ? 'Send Inquiry via WhatsApp & Email'
                              : 'Enviar Solicitud por WhatsApp y Correo'}
                          </span>
                          <Send className="w-4 h-4 shrink-0" />
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-stone-500 dark:text-neutral-400 text-center">
                      {lang === 'en'
                        ? 'Your inquiry will be dispatched simultaneously to our WhatsApp and Email.'
                        : 'Al enviar, tu consulta se despachará en simultáneo a nuestro WhatsApp y Correo Electrónico.'}
                    </p>
                  </div>
                </form>
              )}
            </SpotlightCard>
          </Reveal>
        </div>
      </div>

      {/* Subtle Non-Intrusive Confirmation Toast */}
      <NotificationToast
        visible={showToast}
        onClose={() => setShowToast(false)}
        title={
          lang === 'en'
            ? 'Message sent successfully'
            : 'Mensaje enviado con éxito'
        }
        message={
          lang === 'en'
            ? 'Your inquiry was dispatched via WhatsApp & Email. We will reply within 24h.'
            : 'Tu solicitud fue despachada por WhatsApp y Correo. Te responderemos en menos de 24h.'
        }
      />
    </section>
  );
};
