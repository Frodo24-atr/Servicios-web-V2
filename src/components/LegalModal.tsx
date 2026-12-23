import React, { useEffect } from 'react';
import { Info, X } from 'lucide-react';
import { useApp } from '../context/ThemeLanguageContext';

interface LegalModalProps {
  activeTab: 'privacy' | 'terms' | null;
  onClose: () => void;
  onSwitchTab: (tab: 'privacy' | 'terms') => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  activeTab,
  onClose,
  onSwitchTab,
}) => {
  const { lang, t } = useApp();

  useEffect(() => {
    if (!activeTab) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeTab, onClose]);

  if (!activeTab) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-xl border border-zinc-200 dark:border-white/[0.12] bg-white dark:bg-[#111115] text-zinc-900 dark:text-zinc-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-[#111115]/95 backdrop-blur-md border-b border-zinc-200 dark:border-white/[0.08]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSwitchTab('privacy')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                activeTab === 'privacy'
                  ? 'bg-zinc-950 text-white dark:bg-[#d4af6a] dark:text-[#09090b]'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              {t('footer_legal_privacy')}
            </button>
            <button
              type="button"
              onClick={() => onSwitchTab('terms')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                activeTab === 'terms'
                  ? 'bg-zinc-950 text-white dark:bg-[#d4af6a] dark:text-[#09090b]'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              {t('footer_legal_terms')}
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('legal_close')}
            className="p-2 rounded-md text-zinc-500 hover:text-zinc-950 dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
          <div className="flex items-start gap-2.5 p-3.5 rounded-lg border border-amber-500/35 bg-amber-500/10 text-xs text-amber-950 dark:text-amber-100">
            <Info className="w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" />
            <span>{t('legal_draft_notice')}</span>
          </div>

          {activeTab === 'privacy' ? (
            <div className="space-y-4">
              <h3
                id="legal-modal-title"
                className="text-xl font-bold text-zinc-950 dark:text-zinc-50"
              >
                {lang === 'en' ? 'Privacy & Contact Data Notice' : 'Aviso sobre Privacidad y Datos de Contacto'}
              </h3>
              {lang === 'en' ? (
                <>
                  <p>
                    Data voluntarily submitted through our inquiry form (name, email, optional
                    phone, approximate budget, and project description) is used solely to evaluate
                    your request and reply to your inquiry.
                  </p>
                  <p>
                    We do not sell, rent, or transfer contact details to third parties for
                    advertising. Browser localStorage is used strictly to remember your language,
                    light/dark theme, and calculator selection on your device.
                  </p>
                  <p>
                    Before commercial launch on the final domain, this baseline notice should be
                    updated with the definitive legal entity details, registered contact email, and
                    applicable data protection references.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Los datos ingresados voluntariamente en el formulario de consulta (nombre,
                    correo, teléfono opcional, presupuesto aproximado y descripción del proyecto) se
                    utilizan exclusivamente para analizar tu solicitud y responderte.
                  </p>
                  <p>
                    No comercializamos ni cedemos datos de contacto a terceros con fines
                    publicitarios. El almacenamiento local del navegador (`localStorage`) se emplea
                    únicamente para recordar el idioma, el tema claro/oscuro y tu selección en el
                    cotizador dentro de tu propio dispositivo.
                  </p>
                  <p>
                    Antes del lanzamiento comercial con dominio definitivo, este aviso base debe
                    completarse con la razón social/titular responsable, el correo corporativo
                    verificado y las referencias legales aplicables a tu jurisdicción.
                  </p>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <h3
                id="legal-modal-title"
                className="text-xl font-bold text-zinc-950 dark:text-zinc-50"
              >
                {lang === 'en' ? 'General Commercial Terms (Baseline)' : 'Condiciones Comerciales Generales (Base)'}
              </h3>
              {lang === 'en' ? (
                <>
                  <p>
                    Estimates generated in the interactive web calculator are indicative USD
                    references and do not constitute a binding contract. Final scope, pricing,
                    delivery timelines, payment schedule, and post-launch support terms are agreed
                    individually in writing for each project.
                  </p>
                  <p>
                    Projects labeled as Conceptual / Demo in the portfolio are functional
                    demonstrations built by Vértice Web Studio and do not represent contracted
                    clients.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Las cifras generadas en el cotizador web interactivo son estimaciones
                    orientativas en USD y no constituyen un compromiso contractual definitivo. El
                    alcance técnico, el precio final, los plazos de entrega, la modalidad de pago y
                    el esquema de soporte se acuerdan por escrito en la propuesta particular de cada
                    proyecto.
                  </p>
                  <p>
                    Los trabajos rotulados como Conceptuales / Demo en el portfolio son
                    demostraciones técnicas desarrolladas por Vértice Web Studio y no representan
                    clientes contratados.
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
