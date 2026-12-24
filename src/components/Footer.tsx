import React from 'react';
import { useApp } from '../context/ThemeLanguageContext';
import { siteConfig } from '../config/siteConfig';
import {
  getCalculatorPath,
  getCategoryPath,
  getContactPath,
  getHomePath,
  getServiceById,
  getServicePath,
  getSolutionsHubPath,
  SOLUTION_CATEGORIES,
} from '../data/solutions/index';
import { ServiceId } from '../types';
import { AppLink } from './AppLink';

interface FooterProps {
  onOpenLegal: (tab: 'privacy' | 'terms') => void;
}

const FEATURED_FOOTER_SERVICES: ServiceId[] = [
  'landing-pages',
  'ecommerce',
  'sistemas-gestion',
  'crm',
  'automatizacion-procesos',
  'mantenimiento-industrial',
];

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  const { lang, t } = useApp();
  const year = new Date().getFullYear();
  const homePath = getHomePath(lang);

  return (
    <footer className="bg-[#fafaf8] dark:bg-[#09090b] border-t border-zinc-200 dark:border-white/[0.08] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-zinc-200 dark:border-white/[0.08]">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-3">
            <AppLink
              href={homePath}
              className="inline-flex items-center gap-2.5 text-zinc-950 dark:text-zinc-50 font-bold text-base"
            >
              <span
                aria-hidden="true"
                className="flex items-center justify-center w-6 h-6 rounded bg-zinc-950 dark:bg-[#141419] border border-[#d4af6a]/45"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none">
                  <path
                    d="M4.5 6L12 19L19.5 6"
                    stroke="#D4AF6A"
                    strokeWidth="2.4"
                    strokeLinecap="square"
                  />
                </svg>
              </span>
              <span>
                Vértice{' '}
                <span className="font-editorial italic font-semibold text-[#9a6f26] dark:text-[#d4af6a] text-[1.12em]">
                  Web Studio
                </span>
              </span>
            </AppLink>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-sm">
              {t('footer_tagline')}
            </p>
            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-500">
              {siteConfig.regionLabel[lang]}
            </p>
          </div>

          {/* 4 Solution Categories + Hub */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-200">
              {t('footer_areas_title')}
            </h3>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <AppLink
                  href={getSolutionsHubPath(lang)}
                  className="font-medium text-zinc-900 dark:text-[#e5c787] hover:underline"
                >
                  {lang === 'en' ? 'All Solutions (20)' : 'Todas las Soluciones (20)'}
                </AppLink>
              </li>
              {SOLUTION_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <AppLink
                    href={getCategoryPath(category.id, lang)}
                    className="hover:text-zinc-950 dark:hover:text-[#e5c787] transition-colors"
                  >
                    {category.shortName[lang]}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Curated High-Demand Solutions (no saturation) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-200">
              {lang === 'en' ? 'KEY SOLUTIONS' : 'SOLUCIONES DESTACADAS'}
            </h3>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {FEATURED_FOOTER_SERVICES.map((serviceId) => {
                const svc = getServiceById(serviceId);
                return (
                  <li key={svc.id}>
                    <AppLink
                      href={getServicePath(svc.id, lang)}
                      className="hover:text-zinc-950 dark:hover:text-[#e5c787] transition-colors"
                    >
                      {svc.shortName[lang]}
                    </AppLink>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Navigation & Direct Contact */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-200">
              {t('footer_nav_title')}
            </h3>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <AppLink
                  href={`${homePath}#portfolio`}
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  {t('nav_portfolio')}
                </AppLink>
              </li>
              <li>
                <AppLink
                  href={`${homePath}#metodologia`}
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  {t('nav_methodology')}
                </AppLink>
              </li>
              <li>
                <AppLink
                  href={getCalculatorPath(lang)}
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  {t('nav_calculator')}
                </AppLink>
              </li>
              <li>
                <AppLink
                  href={getContactPath(lang)}
                  className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  {t('nav_contact')}
                </AppLink>
              </li>
            </ul>

            <div className="pt-3 border-t border-zinc-200/80 dark:border-white/[0.06] space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
              <p>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono hover:text-zinc-950 dark:hover:text-[#e5c787] transition-colors"
                >
                  {siteConfig.contact.whatsappDisplay}
                </a>
              </p>
              {siteConfig.contact.email && (
                <p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="hover:text-zinc-950 dark:hover:text-[#e5c787] transition-colors break-all"
                  >
                    {siteConfig.contact.email}
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Quiet Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <p>
            © {year} {siteConfig.brandName}. {t('footer_rights')}
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors cursor-pointer"
            >
              {t('footer_legal_privacy')}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors cursor-pointer"
            >
              {t('footer_legal_terms')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
