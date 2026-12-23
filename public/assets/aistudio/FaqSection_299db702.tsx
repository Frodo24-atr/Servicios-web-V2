import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/ThemeLanguageContext';
import { Language } from '../i18n/translations';
import { Reveal } from './Reveal';

interface FaqItem {
  question: string;
  answer: string;
}

const getFaqs = (lang: Language): FaqItem[] => {
  if (lang === 'en') {
    return [
      {
        question: 'What materials do I need before starting?',
        answer:
          'Just a clear idea of what you offer. If you have a logo and copy, we implement them directly; if not, we assist with content structure and imagery.',
      },
      {
        question: 'Will the website and domain be 100% mine?',
        answer:
          'Yes, 100%. Code, credentials, and domain are registered in your name, with zero forced subscriptions or ongoing platform royalties.',
      },
      {
        question: 'How does the payment schedule work?',
        answer:
          'We work with a 50/50 milestone model: 50% down payment to begin, and the remaining 50% only when the site is fully tested, approved, and live.',
      },
      {
        question: 'Can I edit copy and products without hiring a developer?',
        answer:
          'Yes. In Multi-Page and E-Commerce tiers we include a simple admin panel to edit texts, images, and catalog items without touching code.',
      },
      {
        question: 'What warranty and support do I receive after launch?',
        answer:
          'Includes 30 to 90 days of full post-launch warranty plus step-by-step training so you can manage your site with complete autonomy.',
      },
    ];
  }

  return [
    {
      question: '¿Qué necesito tener listo para empezar a trabajar?',
      answer:
        'Solo tu idea y lo que ofreces. Si ya tienes logo y textos, los adaptamos; si no, te asesoramos en los contenidos y la selección de imágenes.',
    },
    {
      question: '¿El sitio web y el dominio serán 100% de mi propiedad?',
      answer:
        'Sí, 100%. El código fuente, los accesos y el dominio quedan registrados a tu nombre, sin alquileres de plataforma ni permanencia forzada.',
    },
    {
      question: '¿Cómo es el esquema de pagos del proyecto?',
      answer:
        'Trabajamos por hitos: 50% de anticipo para iniciar el desarrollo, y el 50% restante únicamente cuando tu sitio esté probado, aprobado y publicado.',
    },
    {
      question: '¿Podré editar los textos y precios yo mismo?',
      answer:
        'Sí. En los planes Multi-Página y E-Commerce incluimos un panel autogestionable simple para modificar textos, fotos y productos sin tocar código.',
    },
    {
      question: '¿Qué garantía y soporte recibo después del lanzamiento?',
      answer:
        'Incluye de 30 a 90 días de garantía ante cualquier duda técnica y una capacitación paso a paso para administrar tu web con total autonomía.',
    },
  ];
};

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { lang, t } = useApp();

  const faqs = getFaqs(lang);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 md:py-28 bg-stone-100/75 dark:bg-[#09090d] border-b border-stone-200/80 dark:border-white/[0.07] transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal direction="up" delay={40} className="text-center mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-amber-800 dark:text-amber-200/90 bg-amber-500/10 dark:bg-amber-400/[0.08] px-3.5 py-1.5 rounded-full border border-amber-600/25 dark:border-amber-300/25 mb-3">
            <span>{t('faq_kicker_1')}</span>
            <span aria-hidden="true" className="text-amber-500/60">
              ·
            </span>
            <span>{t('faq_kicker_2')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-950 dark:text-white tracking-tight break-words">
            {t('faq_headline')}
          </h2>
        </Reveal>

        {/* Smooth Animated FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={index} direction="up" delay={index * 50}>
                <div
                  className={`rounded-2xl border overflow-hidden transition-all backdrop-blur-xl ${
                    isOpen
                      ? 'bg-white dark:bg-[#101016] border-amber-500/50 dark:border-amber-400/40 shadow-lg shadow-amber-500/5'
                      : 'bg-white/85 dark:bg-[#0d0d12]/80 border-stone-200/90 dark:border-white/[0.08] hover:border-amber-400/35'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full py-4.5 px-6 text-left flex items-center justify-between gap-4 cursor-pointer transition-colors"
                  >
                    <span className="text-sm sm:text-base font-bold text-stone-950 dark:text-white break-words">
                      {faq.question}
                    </span>
                    <span
                      className={`p-1.5 rounded-lg border shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-amber-400 text-neutral-950 border-amber-400 rotate-180'
                          : 'bg-stone-100 dark:bg-white/[0.05] text-stone-500 dark:text-neutral-400 border-stone-200 dark:border-white/10'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-stone-600 dark:text-neutral-300 leading-relaxed border-t border-stone-100 dark:border-white/[0.06] break-words">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
