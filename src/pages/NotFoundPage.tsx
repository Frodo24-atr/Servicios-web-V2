import React from 'react';
import { ArrowRight, Calculator, Home, Layers, MessageSquare } from 'lucide-react';
import { useApp } from '../context/ThemeLanguageContext';
import {
  getCalculatorPath,
  getContactPath,
  getHomePath,
  getSolutionsHubPath,
  SOLUTION_CATEGORIES,
  getCategoryPath,
} from '../data/solutions/index';
import { AppLink } from '../components/AppLink';

interface NotFoundPageProps {
  invalidPathname: string;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ invalidPathname }) => {
  const { lang } = useApp();

  return (
    <section className="pt-32 pb-24 bg-[#fafaf8] dark:bg-[#09090b] min-h-[75vh] flex items-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="rounded-2xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#111115] p-8 sm:p-12 space-y-6">
          <p className="text-xs font-mono font-semibold text-[#9a6f26] dark:text-[#d4af6a]">
            ERROR 404 · {lang === 'en' ? 'ROUTE NOT FOUND' : 'RUTA NO ENCONTRADA'}
          </p>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 dark:text-zinc-50 tracking-tight">
            {lang === 'en'
              ? 'We could not find the page you requested'
              : 'No encontramos la página que estás buscando'}
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
            {lang === 'en'
              ? 'The link may have changed or been typed incorrectly. You can return to the homepage or jump directly to our solutions catalog, web estimator, or contact form.'
              : 'Es posible que el enlace haya cambiado o tenga un error de escritura. Podés volver al inicio o ir directamente a nuestro catálogo de soluciones, al cotizador web o al formulario de contacto.'}
          </p>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200 dark:border-white/[0.08] text-xs font-mono text-zinc-600 dark:text-zinc-400 break-all">
            <span>{invalidPathname}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <AppLink
              href={getHomePath(lang)}
              className="btn-gold-primary inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-md"
            >
              <Home className="w-4 h-4" />
              <span>{lang === 'en' ? 'Back to Home' : 'Volver al inicio'}</span>
            </AppLink>

            <AppLink
              href={getSolutionsHubPath(lang)}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-md border border-zinc-300 dark:border-white/[0.12] text-zinc-900 dark:text-zinc-100 hover:border-[#9a6f26] dark:hover:border-[#d4af6a]/50 transition-colors"
            >
              <Layers className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a]" />
              <span>{lang === 'en' ? 'Explore Solutions' : 'Explorar Soluciones'}</span>
            </AppLink>

            <AppLink
              href={getCalculatorPath(lang)}
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-md border border-zinc-200 dark:border-white/[0.09] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              <Calculator className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a]" />
              <span>{lang === 'en' ? 'Web Estimator' : 'Cotizador Web'}</span>
            </AppLink>

            <AppLink
              href={getContactPath(lang)}
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-md border border-zinc-200 dark:border-white/[0.09] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a]" />
              <span>{lang === 'en' ? 'Contact' : 'Contacto'}</span>
            </AppLink>
          </div>

          <div className="pt-6 border-t border-zinc-200 dark:border-white/[0.08]">
            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-3">
              {lang === 'en' ? 'MAIN SOLUTION AREAS' : 'ÁREAS PRINCIPALES DE SOLUCIONES'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SOLUTION_CATEGORIES.map((cat) => (
                <AppLink
                  key={cat.id}
                  href={getCategoryPath(cat.id, lang)}
                  className="flex items-center justify-between gap-2 px-4 py-3 rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-[#fafaf8] dark:bg-[#0d0d12] hover:border-[#9a6f26] dark:hover:border-[#d4af6a]/45 text-sm font-semibold text-zinc-800 dark:text-zinc-200 transition-colors"
                >
                  <span>{cat.name[lang]}</span>
                  <ArrowRight className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a] shrink-0" />
                </AppLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
