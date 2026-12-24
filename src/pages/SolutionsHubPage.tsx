import React from 'react';
import { ArrowRight, ArrowUpRight, Calculator } from 'lucide-react';
import { useApp } from '../context/ThemeLanguageContext';
import {
  getCalculatorPath,
  getCategoryPath,
  getContactPath,
  getServicePath,
  getServicesByCategory,
  SOLUTION_CATEGORIES,
} from '../data/solutions/index';
import { buildBreadcrumbsForRoute } from '../utils/router';
import { AppLink } from '../components/AppLink';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ServiceIcon } from '../components/ServiceIcon';

export const SolutionsHubPage: React.FC = () => {
  const { lang } = useApp();
  const breadcrumbs = buildBreadcrumbsForRoute({ page: 'solutions', lang }, lang);

  return (
    <div className="pt-24 pb-20 md:pt-28 md:pb-24 bg-[#fafaf8] dark:bg-[#09090b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <header className="max-w-4xl space-y-4">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
            {lang === 'en'
              ? 'Complete Catalog · 4 Areas · 20 Specialized Solutions'
              : 'Catálogo completo · 4 áreas · 20 soluciones especializadas'}
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-zinc-950 dark:text-zinc-50 tracking-tight leading-[1.1] [text-wrap:balance]">
            {lang === 'en'
              ? 'Specialized technology solutions tailored to every stage of your business.'
              : 'Soluciones tecnológicas especializadas para cada etapa de tu negocio.'}
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
            {lang === 'en'
              ? 'Browse all four practice areas and twenty dedicated service pages. Each solution has its own scope, interactive preview, FAQs, and direct inquiry path.'
              : 'Explorá nuestras cuatro áreas principales y sus veinte soluciones individuales. Cada servicio cuenta con página propia, demostración interactiva, alcance claro y contacto directo.'}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <AppLink
              href={getContactPath(lang, { area: 'undecided' })}
              className="btn-gold-primary inline-flex items-center gap-2 px-5 py-3 rounded-md text-sm font-semibold"
            >
              <span>{lang === 'en' ? 'Request initial diagnosis' : 'Solicitar diagnóstico inicial'}</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
            <AppLink
              href={getCalculatorPath(lang)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md text-sm font-semibold border border-zinc-300 dark:border-white/[0.12] bg-white dark:bg-[#111115] text-zinc-900 dark:text-zinc-100 hover:border-[#9a6f26]/60 dark:hover:border-[#d4af6a]/45 transition-colors"
            >
              <Calculator className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a]" />
              <span>{lang === 'en' ? 'Open Web Estimator' : 'Abrir Cotizador Web'}</span>
            </AppLink>
          </div>
        </header>

        {/* 4 Category Groups x 5 Services */}
        <div className="space-y-12">
          {SOLUTION_CATEGORIES.map((category) => {
            const services = getServicesByCategory(category.id);
            return (
              <section
                key={category.id}
                aria-labelledby={`hub-cat-${category.id}`}
                className="rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#111115] p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-white/[0.08]">
                  <div className="space-y-2 max-w-2xl">
                    <span className="inline-flex items-center gap-2 text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
                      <ServiceIcon name={category.icon} className="w-4 h-4" />
                      <span>
                        {category.order} · {category.shortName[lang]}
                      </span>
                    </span>
                    <h2
                      id={`hub-cat-${category.id}`}
                      className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight"
                    >
                      {category.name[lang]}
                    </h2>
                    <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {category.tagline[lang]}
                    </p>
                  </div>

                  <AppLink
                    href={getCategoryPath(category.id, lang)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9a6f26] dark:text-[#e5c787] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>
                      {lang === 'en' ? 'View full category' : 'Ver página de categoría'}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </AppLink>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {services.map((svc) => (
                    <AppLink
                      key={svc.id}
                      href={getServicePath(svc.id, lang)}
                      className="group rounded-lg border border-zinc-200/90 dark:border-white/[0.08] bg-[#fafaf8] dark:bg-[#0c0c10] hover:border-[#9a6f26]/60 dark:hover:border-[#d4af6a]/50 p-5 flex flex-col justify-between gap-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a]"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="p-2 rounded-md bg-zinc-950/[0.05] dark:bg-[#d4af6a]/10 text-[#9a6f26] dark:text-[#d4af6a]">
                            <ServiceIcon name={svc.icon} className="w-4 h-4" />
                          </span>
                          <span className="text-xs font-mono text-zinc-400">{svc.number}</span>
                        </div>
                        <h3 className="text-base font-bold text-zinc-950 dark:text-zinc-50 group-hover:text-[#9a6f26] dark:group-hover:text-[#e5c787] transition-colors">
                          {svc.name[lang]}
                        </h3>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                          {svc.shortDescription[lang]}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-zinc-200/80 dark:border-white/[0.06] flex items-center justify-between text-xs font-semibold text-zinc-900 dark:text-[#e5c787]">
                        <span>{lang === 'en' ? 'Explore solution' : 'Explorar solución'}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </AppLink>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SolutionsHubPage;
