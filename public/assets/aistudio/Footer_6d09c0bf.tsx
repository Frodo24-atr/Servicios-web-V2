import React, { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useApp } from '../context/ThemeLanguageContext';
import { ServiceTierId } from '../types';
import { LegalDocType, LegalModal } from './LegalModal';

interface FooterProps {
  onSelectService: (serviceId: ServiceTierId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectService }) => {
  const { t } = useApp();
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocType | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#060608] text-white border-t border-amber-400/15 pt-16 pb-12 transition-colors">
      {/* Top Specular Gold Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/[0.08]">
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-white">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-neutral-900 border border-amber-400/40">
                <span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-tr from-amber-500 via-amber-300 to-yellow-100 block" />
              </span>
              <span>
                Vértice{' '}
                <span className="font-editorial italic font-semibold text-gold-gradient text-[1.15em]">
                  Studio
                </span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-sm leading-relaxed break-words">
              {t('footer_desc')}
            </p>
            <div className="pt-2 text-xs text-neutral-400 space-y-1">
              <p className="break-words">{t('footer_scope')}</p>
              <div className="flex flex-wrap items-center gap-2 font-mono text-neutral-300 pt-1">
                <a
                  href="mailto:contacto@verticestudio.com"
                  className="hover:text-amber-300 transition-colors break-all"
                >
                  contacto@verticestudio.com
                </a>
                <span aria-hidden="true" className="text-neutral-600 hidden sm:inline">
                  ·
                </span>
                <a
                  href="https://wa.me/5491150977425"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300 transition-colors"
                >
                  +54 9 11 5097-7425
                </a>
              </div>
            </div>
          </div>

          {/* Solutions Col */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-300 block">
              {t('footer_col_solutions')}
            </span>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-300">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectService('basic')}
                  className="hover:text-amber-200 transition-colors cursor-pointer text-left"
                >
                  {t('services_tab_basic')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectService('multipage')}
                  className="hover:text-amber-200 transition-colors cursor-pointer text-left"
                >
                  {t('services_tab_multipage')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectService('ecommerce')}
                  className="hover:text-amber-200 transition-colors cursor-pointer text-left"
                >
                  {t('services_tab_ecommerce')}
                </button>
              </li>
              <li>
                <a href="#cotizador" className="hover:text-amber-200 transition-colors">
                  {t('nav_calculator')}
                </a>
              </li>
            </ul>
          </div>

          {/* Agency & Process Col */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-300 block">
              {t('footer_col_studio')}
            </span>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-300">
              <li>
                <a href="#portfolio" className="hover:text-amber-200 transition-colors">
                  {t('nav_portfolio')}
                </a>
              </li>
              <li>
                <a href="#metodologia" className="hover:text-amber-200 transition-colors">
                  {t('nav_methodology')}
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-amber-200 transition-colors">
                  {t('nav_contact')}
                </a>
              </li>
            </ul>
          </div>

          {/* Guarantee / Back to top */}
          <div className="lg:col-span-2 space-y-4 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-300 block mb-1.5">
                {t('footer_guarantee_title')}
              </span>
              <p className="text-xs text-neutral-400 leading-relaxed break-words">
                {t('footer_guarantee_desc')}
              </p>
            </div>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-300 hover:text-amber-200 transition-colors cursor-pointer self-start px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 hover:border-amber-400/35"
            >
              <span>{t('footer_scroll_top')}</span>
              <ArrowUp className="w-3.5 h-3.5 text-amber-300" />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} Vértice Web Studio. {t('footer_rights')}</p>
          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <button
              type="button"
              onClick={() => setActiveLegalDoc('legal')}
              className="hover:text-amber-200 transition-colors cursor-pointer"
            >
              {t('footer_legal')}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveLegalDoc('privacy')}
              className="hover:text-amber-200 transition-colors cursor-pointer"
            >
              {t('footer_privacy')}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveLegalDoc('terms')}
              className="hover:text-amber-200 transition-colors cursor-pointer"
            >
              {t('footer_terms')}
            </button>
          </div>
        </div>
      </div>

      <LegalModal docType={activeLegalDoc} onClose={() => setActiveLegalDoc(null)} />
    </footer>
  );
};
