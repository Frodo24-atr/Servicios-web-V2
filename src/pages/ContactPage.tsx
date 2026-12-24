import React from 'react';
import { Calculator, Layers } from 'lucide-react';
import { useApp } from '../context/ThemeLanguageContext';
import { useRouter } from '../context/RouterContext';
import { buildBreadcrumbsForRoute, parseContactQuery } from '../utils/router';
import { getCalculatorPath, getSolutionsHubPath } from '../data/solutions/index';
import { ContactServiceOption, ContactSpecificServiceOption } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactSection } from '../components/ContactSection';
import { AppLink } from '../components/AppLink';

interface ContactPageProps {
  prefilledService: ContactServiceOption;
  prefilledSpecificService: ContactSpecificServiceOption;
  prefilledBudget: string;
  prefilledMessage: string;
  onClearPrefilledQuote: () => void;
  onEditQuote: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  prefilledService,
  prefilledSpecificService,
  prefilledBudget,
  prefilledMessage,
  onClearPrefilledQuote,
  onEditQuote,
}) => {
  const { lang } = useApp();
  const { location, route } = useRouter();
  const breadcrumbs = buildBreadcrumbsForRoute(route, lang);

  const queryPrefill = parseContactQuery(location.search);
  const resolvedService = queryPrefill.area ?? prefilledService;
  const resolvedSpecific = queryPrefill.specificService ?? prefilledSpecificService;

  return (
    <div className="pt-24 bg-[#fafaf8] dark:bg-[#09090b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 border-b border-zinc-200/80 dark:border-white/[0.07]">
        <Breadcrumbs items={breadcrumbs} />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
              {lang === 'en'
                ? 'CONTACT & INITIAL DISCOVERY'
                : 'CONTACTO Y DIAGNÓSTICO INICIAL'}
            </p>
            <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold text-zinc-950 dark:text-zinc-50 tracking-tight [text-wrap:balance]">
              {lang === 'en'
                ? 'Tell us what your business needs to solve'
                : 'Contanos qué necesita resolver tu negocio'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <AppLink
              href={getSolutionsHubPath(lang)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md border border-zinc-300 dark:border-white/[0.12] text-zinc-700 dark:text-zinc-200 hover:border-[#9a6f26] dark:hover:border-[#d4af6a]/50 transition-colors"
            >
              <Layers className="w-3.5 h-3.5 text-[#9a6f26] dark:text-[#d4af6a]" />
              <span>{lang === 'en' ? 'Explore solutions' : 'Explorar soluciones'}</span>
            </AppLink>
            <AppLink
              href={getCalculatorPath(lang)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md border border-zinc-300 dark:border-white/[0.12] text-zinc-700 dark:text-zinc-200 hover:border-[#9a6f26] dark:hover:border-[#d4af6a]/50 transition-colors"
            >
              <Calculator className="w-3.5 h-3.5 text-[#9a6f26] dark:text-[#d4af6a]" />
              <span>{lang === 'en' ? 'Web Estimator' : 'Cotizador Web'}</span>
            </AppLink>
          </div>
        </div>
      </div>

      <ContactSection
        prefilledService={resolvedService}
        prefilledSpecificService={resolvedSpecific}
        prefilledBudget={prefilledBudget}
        prefilledMessage={prefilledMessage}
        hideHeaderTitle
        onClearPrefilledQuote={onClearPrefilledQuote}
        onEditQuote={onEditQuote}
      />
    </div>
  );
};
