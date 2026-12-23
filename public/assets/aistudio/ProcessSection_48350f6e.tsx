import React, { useState } from 'react';
import { Compass, Palette, Code2, Rocket } from 'lucide-react';
import { useApp } from '../context/ThemeLanguageContext';
import { Language } from '../i18n/translations';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

const getProcessSteps = (lang: Language) => {
  if (lang === 'en') {
    return [
      {
        number: '01',
        title: 'Diagnostic & Strategy',
        description: 'We define your goals, target audience, and key conversion funnel.',
        icon: Compass,
        duration: 'Day 1-2',
      },
      {
        number: '02',
        title: 'UI/UX Design & Approval',
        description:
          'Custom visual mockup tailored to your brand; you review and approve before coding.',
        icon: Palette,
        duration: 'Day 3-5',
      },
      {
        number: '03',
        title: 'Engineering & Integrations',
        description:
          'Clean, high-speed development with payment gateways, forms, and analytics.',
        icon: Code2,
        duration: 'Day 6-12',
      },
      {
        number: '04',
        title: 'Launch & Training',
        description:
          'Mobile performance checks, domain linkage, and step-by-step handover.',
        icon: Rocket,
        duration: 'Final Launch',
      },
    ];
  }

  return [
    {
      number: '01',
      title: 'Diagnóstico & Estrategia',
      description: 'Definimos objetivos, estructura y la propuesta clave para captar clientes.',
      icon: Compass,
      duration: 'Día 1-2',
    },
    {
      number: '02',
      title: 'Diseño UI/UX & Aprobación',
      description: 'Prototipo visual a medida; revisas y apruebas antes de escribir código.',
      icon: Palette,
      duration: 'Día 3-5',
    },
    {
      number: '03',
      title: 'Desarrollo & Pasarelas',
      description:
        'Programación ágil y moderna con integraciones de pago, formularios y analítica.',
      icon: Code2,
      duration: 'Día 6-12',
    },
    {
      number: '04',
      title: 'Lanzamiento & Capacitación',
      description: 'Pruebas en móviles, conexión de dominio y entrega lista para operar.',
      icon: Rocket,
      duration: 'Entrega final',
    },
  ];
};

export const ProcessSection: React.FC = () => {
  const { lang, t } = useApp();
  const [activeStep, setActiveStep] = useState<number>(0);
  const steps = getProcessSteps(lang);

  return (
    <section
      id="metodologia"
      className="py-20 md:py-28 bg-stone-100/75 dark:bg-[#09090d] border-b border-stone-200/80 dark:border-white/[0.07] transition-colors relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal direction="up" delay={40} className="max-w-3xl mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-amber-800 dark:text-amber-200/90 bg-amber-500/10 dark:bg-amber-400/[0.08] px-3.5 py-1.5 rounded-full border border-amber-600/25 dark:border-amber-300/25 mb-3">
            <span>{t('process_kicker_1')}</span>
            <span aria-hidden="true" className="text-amber-500/60">
              ·
            </span>
            <span>{t('process_kicker_2')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-950 dark:text-white tracking-tight [text-wrap:balance] break-words">
            {t('process_headline')}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600 dark:text-neutral-300/90 break-words">
            {t('process_subhead')}
          </p>
        </Reveal>

        {/* Interactive Golden Connector Track (Desktop) */}
        <div className="hidden lg:block relative mb-6 px-8" aria-hidden="true">
          <div className="h-[2px] w-full bg-stone-300/70 dark:bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-300 via-amber-500 to-yellow-300 transition-all duration-500 ease-out"
              style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isHighlighted = index <= activeStep;
            const isCurrent = index === activeStep;
            return (
              <Reveal key={index} direction="up" delay={index * 80} className="h-full">
                <SpotlightCard
                  onMouseEnter={() => setActiveStep(index)}
                  onClick={() => setActiveStep(index)}
                  className={`p-6 rounded-3xl backdrop-blur-xl transition-all flex flex-col justify-between space-y-5 group min-w-0 h-full cursor-pointer ${
                    isCurrent
                      ? 'bg-white dark:bg-[#111117] border border-amber-500/60 dark:border-amber-400/50 shadow-xl shadow-amber-500/10'
                      : 'bg-white/90 dark:bg-[#0d0d12]/80 border border-stone-200/90 dark:border-white/[0.08] hover:border-amber-400/40'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-3xl font-extrabold font-mono transition-colors ${
                          isHighlighted
                            ? 'text-gold-gradient'
                            : 'text-stone-400 dark:text-neutral-600'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span className="text-xs font-medium text-amber-800 dark:text-amber-200 bg-amber-500/12 px-2.5 py-0.5 rounded-full font-mono border border-amber-500/25">
                        {step.duration}
                      </span>
                    </div>
                    <div
                      className={`mt-4 p-3 rounded-2xl border inline-block transition-colors ${
                        isCurrent
                          ? 'bg-amber-400 text-neutral-950 border-amber-400 shadow-md shadow-amber-500/20'
                          : 'bg-stone-100 dark:bg-white/[0.05] text-amber-700 dark:text-amber-300 border-stone-200 dark:border-white/10'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-stone-950 dark:text-white mt-3.5 break-words group-hover:text-amber-700 dark:group-hover:text-amber-200 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 dark:text-neutral-300 mt-2 leading-relaxed break-words">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-stone-200/80 dark:border-white/[0.07] text-[11px] text-amber-800 dark:text-amber-200/80 font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    <span>{t('process_badge')}</span>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
