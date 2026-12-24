import React from 'react';
import { ArrowRight, Calculator, CheckCircle2 } from 'lucide-react';
import { ServiceAreaId } from '../types';
import { useApp } from '../context/ThemeLanguageContext';
import {
  getCalculatorPath,
  getCategoryById,
  getCategoryPath,
  getContactPath,
  getServicePath,
  getServicesByCategory,
  SOLUTION_CATEGORIES,
} from '../data/solutions/index';
import { getCalculatorTiers } from '../data/calculatorData';
import { buildBreadcrumbsForRoute } from '../utils/router';
import { AppLink } from '../components/AppLink';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ServiceIcon } from '../components/ServiceIcon';

interface CategoryPageProps {
  categoryId: ServiceAreaId;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ categoryId }) => {
  const { lang } = useApp();
  const category = getCategoryById(categoryId);
  const services = getServicesByCategory(categoryId);
  const otherCategories = SOLUTION_CATEGORIES.filter((c) => c.id !== categoryId);
  const calculatorTiers = getCalculatorTiers(lang);
  const breadcrumbs = buildBreadcrumbsForRoute({ page: 'category', lang, categoryId }, lang);

  return (
    <div className="pt-24 pb-20 md:pt-28 md:pb-24 bg-[#fafaf8] dark:bg-[#09090b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Category Hero */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 space-y-4">
            <Breadcrumbs items={breadcrumbs} />
            <p className="inline-flex items-center gap-2 text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
              <ServiceIcon name={category.icon} className="w-4 h-4" />
              <span>
                {lang === 'en' ? 'Category' : 'Categoría'} {category.order} · {category.name[lang]}
              </span>
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-zinc-950 dark:text-zinc-50 tracking-tight leading-[1.08] [text-wrap:balance]">
              {category.heroTitle[lang]}
            </h1>
            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
              {category.heroDescription[lang]}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <AppLink
                href={getContactPath(lang, { area: category.id })}
                className="btn-gold-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-md text-sm font-semibold"
              >
                <span>{category.ctaLabel[lang]}</span>
                <ArrowRight className="w-4 h-4" />
              </AppLink>
              {category.id === 'web' && (
                <AppLink
                  href={getCalculatorPath(lang)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md text-sm font-semibold border border-zinc-300 dark:border-white/[0.12] bg-white dark:bg-[#111115] text-zinc-900 dark:text-zinc-100 hover:border-[#9a6f26]/60 dark:hover:border-[#d4af6a]/45 transition-colors"
                >
                  <Calculator className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a]" />
                  <span>{lang === 'en' ? 'Estimate in Web Calculator' : 'Estimar en cotizador web'}</span>
                </AppLink>
              )}
            </div>
          </div>

          <aside className="lg:col-span-4 rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#111115] p-6 space-y-4">
            <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">
              {lang === 'en' ? 'When this area fits best' : 'Cuándo conviene esta categoría'}
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {category.overview[lang]}
            </p>
            <ul className="space-y-2.5 pt-2 border-t border-zinc-200 dark:border-white/[0.08]">
              {category.whenToChoose[lang].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </aside>
        </header>

        {/* 5 Specialized Services Grid */}
        <section aria-labelledby="category-services-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
                {lang === 'en' ? '5 Specialized Services' : '5 soluciones especializadas'}
              </p>
              <h2
                id="category-services-heading"
                className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight mt-1"
              >
                {lang === 'en'
                  ? `Explore our ${category.shortName.en} services`
                  : `Explorá nuestras soluciones en ${category.shortName.es}`}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((svc) => {
              const tierInfo = svc.calculatorTier ? calculatorTiers[svc.calculatorTier] : null;
              return (
                <article
                  key={svc.id}
                  className="rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#111115] p-6 flex flex-col justify-between gap-5 hover:border-[#9a6f26]/60 dark:hover:border-[#d4af6a]/45 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="p-2.5 rounded-md bg-zinc-950/[0.05] dark:bg-[#d4af6a]/12 text-[#9a6f26] dark:text-[#d4af6a]">
                        <ServiceIcon name={svc.icon} className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        {tierInfo
                          ? `${lang === 'en' ? 'From' : 'Desde'} $${tierInfo.basePriceUsd} USD`
                          : lang === 'en'
                          ? 'Custom diagnosis'
                          : 'Diagnóstico a medida'}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50 leading-snug">
                      {svc.name[lang]}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {svc.shortDescription[lang]}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 pt-2 border-t border-zinc-200/80 dark:border-white/[0.06] leading-relaxed">
                      <strong className="text-zinc-800 dark:text-zinc-200">
                        {lang === 'en' ? 'Primary benefit: ' : 'Beneficio clave: '}
                      </strong>
                      {svc.primaryBenefit[lang]}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <AppLink
                      href={getServicePath(svc.id, lang)}
                      className="btn-gold-primary inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-semibold"
                    >
                      <span>{lang === 'en' ? 'Explore solution' : 'Explorar solución'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </AppLink>
                    <AppLink
                      href={getContactPath(lang, { area: category.id, service: svc.id })}
                      className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[#9a6f26] dark:hover:text-[#e5c787] transition-colors"
                    >
                      {lang === 'en' ? 'Inquire' : 'Consultar'}
                    </AppLink>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Cross-navigation to the other 3 categories */}
        <section className="pt-8 border-t border-zinc-200 dark:border-white/[0.08] space-y-5">
          <h2 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">
            {lang === 'en' ? 'Other technology areas' : 'Otras áreas tecnológicas'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {otherCategories.map((other) => (
              <AppLink
                key={other.id}
                href={getCategoryPath(other.id, lang)}
                className="rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#111115] p-5 hover:border-[#9a6f26]/60 dark:hover:border-[#d4af6a]/45 transition-colors space-y-2"
              >
                <span className="inline-flex items-center gap-2 text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
                  <ServiceIcon name={other.icon} className="w-4 h-4" />
                  <span>{other.order}</span>
                </span>
                <h3 className="text-base font-bold text-zinc-950 dark:text-zinc-50">
                  {other.name[lang]}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {other.tagline[lang]}
                </p>
              </AppLink>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default CategoryPage;
