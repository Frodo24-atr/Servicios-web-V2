import React from 'react';
import { ArrowLeft, Layers } from 'lucide-react';
import { useApp } from '../context/ThemeLanguageContext';
import { useRouter } from '../context/RouterContext';
import { buildBreadcrumbsForRoute } from '../utils/router';
import { getContactPath, getSolutionsHubPath } from '../data/solutions/index';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProjectCalculator } from '../components/ProjectCalculator';
import { AppLink } from '../components/AppLink';

interface CalculatorPageProps {
  onApplyEstimate: (budgetString: string, details: string) => void;
  onRequestCustomDiagnosis: () => void;
}

export const CalculatorPage: React.FC<CalculatorPageProps> = ({
  onApplyEstimate,
  onRequestCustomDiagnosis,
}) => {
  const { lang } = useApp();
  const { location, route } = useRouter();
  const breadcrumbs = buildBreadcrumbsForRoute(route, lang);

  return (
    <div className="pt-24 bg-[#fafaf8] dark:bg-[#09090b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 border-b border-zinc-200/80 dark:border-white/[0.07]">
        <Breadcrumbs items={breadcrumbs} />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
              {lang === 'en'
                ? 'INTERACTIVE WEB ESTIMATOR · INDICATIVE REFERENCE'
                : 'COTIZADOR WEB INTERACTIVO · REFERENCIA ORIENTATIVA'}
            </p>
            <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold text-zinc-950 dark:text-zinc-50 tracking-tight [text-wrap:balance]">
              {lang === 'en'
                ? 'Estimate your web project investment'
                : 'Estimá la inversión de tu proyecto web'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <AppLink
              href={getSolutionsHubPath(lang)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md border border-zinc-300 dark:border-white/[0.12] text-zinc-700 dark:text-zinc-200 hover:border-[#9a6f26] dark:hover:border-[#d4af6a]/50 transition-colors"
            >
              <Layers className="w-3.5 h-3.5 text-[#9a6f26] dark:text-[#d4af6a]" />
              <span>{lang === 'en' ? 'All 20 solutions' : 'Ver las 20 soluciones'}</span>
            </AppLink>
            <AppLink
              href={getContactPath(lang)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md border border-zinc-300 dark:border-white/[0.12] text-zinc-700 dark:text-zinc-200 hover:border-[#9a6f26] dark:hover:border-[#d4af6a]/50 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Go to Contact' : 'Ir a Contacto'}</span>
            </AppLink>
          </div>
        </div>
      </div>

      <ProjectCalculator
        urlSearch={location.search}
        hideHeaderTitle
        onApplyEstimate={onApplyEstimate}
        onRequestCustomDiagnosis={onRequestCustomDiagnosis}
      />
    </div>
  );
};
