import React from 'react';
import { useApp } from '../context/ThemeLanguageContext';
import { siteConfig } from '../config/siteConfig';
import { getServiceAreas } from '../data/servicesData';
import { ServiceAreaId } from '../types';

interface FooterProps {
  onSelectArea: (area: ServiceAreaId) => void;
  onOpenLegal: (tab: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectArea, onOpenLegal }) => {
  const { lang, t } = useApp();
  const areas = getServiceAreas(lang);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#fafaf8] dark:bg-[#09090b] border-t border-zinc-200 dark:border-white/[0.08] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-zinc-200 dark:border-white/[0.08]">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-3">
            <a
              href="#inicio"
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
            </a>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-sm">
              {t('footer_tagline')}
            </p>
            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-500">
              {siteConfig.regionLabel[lang]}
            </p>
          </div>

          {/* 4 Service Areas */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-200">
              {t('footer_areas_title')}
            </h3>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {areas.map((area) => (
                <li key={area.id}>
                  <button
                    type="button"
                    onClick={() => onSelectArea(area.id)}
                    className="hover:text-zinc-950 dark:hover:text-[#e5c787] transition-colors cursor-pointer text-left"
                  >
                    {area.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Mirror */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-200">
              {t('footer_nav_title')}
            </h3>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <a href="#servicios" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                  {t('nav_services')}
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                  {t('nav_portfolio')}
                </a>
              </li>
              <li>
                <a href="#metodologia" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                  {t('nav_methodology')}
                </a>
              </li>
              <li>
                <a href="#cotizador" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                  {t('nav_calculator')}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                  {t('nav_faq')}
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
                  {t('nav_contact')}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-200">
              {t('footer_contact_title')}
            </h3>
            <div className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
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
