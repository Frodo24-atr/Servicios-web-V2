import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calculator, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/ThemeLanguageContext';
import { useRouter } from '../context/RouterContext';
import {
  getCalculatorPath,
  getCategoryPath,
  getContactPath,
  getHomePath,
  getServicePath,
  getServicesByCategory,
  getSolutionsHubPath,
  SOLUTION_CATEGORIES,
} from '../data/solutions/index';
import { ServiceAreaId } from '../types';
import { AppLink } from './AppLink';
import { ServiceIcon } from './ServiceIcon';

interface NavbarProps {
  onOpenContact: () => void;
}

const NAV_SECTION_IDS = ['servicios', 'portfolio', 'metodologia', 'cotizador', 'faq'] as const;

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const { lang, theme, toggleTheme, t } = useApp();
  const { route, switchLanguage } = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileExpandedCategory, setMobileExpandedCategory] = useState<ServiceAreaId | null>('web');
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const headerRef = useRef<HTMLElement | null>(null);
  const megaTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Close menus whenever route changes
  useEffect(() => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
  }, [route]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);

      if (route.page !== 'home') {
        setActiveSection('');
        return;
      }

      let current = '';
      for (const id of NAV_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160 && rect.bottom >= 160) {
          current = id;
          break;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [route.page]);

  // Keyboard Escape + Click Outside for Megamenu & Mobile Menu
  useEffect(() => {
    if (!megaMenuOpen && !mobileMenuOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (megaMenuOpen) {
          setMegaMenuOpen(false);
          megaTriggerRef.current?.focus();
        }
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
        }
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (megaMenuOpen && headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, [megaMenuOpen, mobileMenuOpen]);

  const homePath = getHomePath(lang);
  const solutionsHubPath = getSolutionsHubPath(lang);
  const calculatorPath = getCalculatorPath(lang);
  const contactPath = getContactPath(lang);

  const isSolutionsActive =
    route.page === 'solutions' ||
    route.page === 'category' ||
    route.page === 'service' ||
    (route.page === 'home' && activeSection === 'servicios');

  const isCalculatorActive =
    route.page === 'calculator' || (route.page === 'home' && activeSection === 'cotizador');

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isScrolled || megaMenuOpen || mobileMenuOpen
          ? 'bg-[#fafaf8]/96 dark:bg-[#09090b]/96 backdrop-blur-md border-b border-zinc-200/90 dark:border-white/[0.08]'
          : 'bg-[#fafaf8]/80 dark:bg-[#09090b]/75 backdrop-blur-sm border-b border-zinc-200/50 dark:border-white/[0.05]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <AppLink
            href={homePath}
            className="flex items-center gap-2.5 text-zinc-950 dark:text-zinc-50 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] rounded-md py-1"
          >
            <span
              aria-hidden="true"
              className="flex items-center justify-center w-7 h-7 rounded-md bg-zinc-950 dark:bg-[#141419] border border-[#d4af6a]/45 shrink-0"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
                <path
                  d="M4.5 6L12 19L19.5 6"
                  stroke="#D4AF6A"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                />
                <path
                  d="M8.75 6L12 11.75L15.25 6"
                  stroke="#F5E1B5"
                  strokeOpacity="0.7"
                  strokeWidth="1.25"
                  strokeLinecap="square"
                />
              </svg>
            </span>
            <span className="text-[17px] font-bold tracking-tight">
              Vértice{' '}
              <span className="font-editorial italic font-semibold text-[#9a6f26] dark:text-[#d4af6a] text-[1.14em] pr-0.5">
                Web Studio
              </span>
            </span>
          </AppLink>

          {/* Zone 2: Desktop Navigation with 4-Column Megamenu */}
          <nav
            aria-label={lang === 'en' ? 'Primary navigation' : 'Navegación principal'}
            className="hidden lg:flex items-center gap-7"
          >
            {/* Solutions Megamenu Trigger */}
            <button
              ref={megaTriggerRef}
              type="button"
              aria-expanded={megaMenuOpen}
              aria-controls="desktop-solutions-megamenu"
              onClick={() => setMegaMenuOpen((prev) => !prev)}
              className={`relative py-1 text-sm font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] rounded-sm ${
                isSolutionsActive || megaMenuOpen
                  ? 'text-zinc-950 dark:text-[#e5c787]'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              <span>{lang === 'en' ? 'Solutions' : 'Soluciones'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  megaMenuOpen ? 'rotate-180' : ''
                }`}
              />
              {isSolutionsActive && !megaMenuOpen && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#9a6f26] dark:bg-[#d4af6a]"
                />
              )}
            </button>

            <AppLink
              href={`${homePath}#portfolio`}
              className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] rounded-sm ${
                route.page === 'home' && activeSection === 'portfolio'
                  ? 'text-zinc-950 dark:text-[#e5c787]'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              {t('nav_portfolio')}
            </AppLink>

            <AppLink
              href={`${homePath}#metodologia`}
              className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] rounded-sm ${
                route.page === 'home' && activeSection === 'metodologia'
                  ? 'text-zinc-950 dark:text-[#e5c787]'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              {t('nav_methodology')}
            </AppLink>

            <AppLink
              href={calculatorPath}
              className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] rounded-sm ${
                isCalculatorActive
                  ? 'text-zinc-950 dark:text-[#e5c787]'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              {t('nav_calculator')}
              {isCalculatorActive && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#9a6f26] dark:bg-[#d4af6a]"
                />
              )}
            </AppLink>

            <AppLink
              href={`${homePath}#faq`}
              className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] rounded-sm ${
                route.page === 'home' && activeSection === 'faq'
                  ? 'text-zinc-950 dark:text-[#e5c787]'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              {t('nav_faq')}
            </AppLink>
          </nav>

          {/* Zone 3: Language, Theme & Primary CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label={t('lang_switcher_label')}
              className="flex items-center text-xs font-mono border border-zinc-300/80 dark:border-white/[0.1] rounded-md overflow-hidden"
            >
              <button
                type="button"
                onClick={() => switchLanguage('es')}
                aria-pressed={lang === 'es'}
                className={`px-2 py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'es'
                    ? 'bg-zinc-900 text-white dark:bg-[#d4af6a]/20 dark:text-[#e5c787] font-semibold'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => switchLanguage('en')}
                aria-pressed={lang === 'en'}
                className={`px-2 py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-zinc-900 text-white dark:bg-[#d4af6a]/20 dark:text-[#e5c787] font-semibold'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t('theme_to_light') : t('theme_to_dark')}
              title={theme === 'dark' ? t('theme_to_light') : t('theme_to_dark')}
              className="p-2 rounded-md border border-zinc-300/80 dark:border-white/[0.1] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-[#e5c787] hover:border-zinc-400 dark:hover:border-[#d4af6a]/40 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a]"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="btn-gold-primary px-4 py-2 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#d4af6a] dark:focus-visible:ring-offset-[#09090b]"
            >
              {t('nav_cta')}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => switchLanguage(lang === 'es' ? 'en' : 'es')}
              aria-label={t('lang_switcher_label')}
              className="min-w-[40px] h-10 px-2.5 text-xs font-mono font-semibold rounded-md border border-zinc-300 dark:border-white/[0.12] text-zinc-800 dark:text-zinc-200 cursor-pointer"
            >
              {lang.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t('theme_to_light') : t('theme_to_dark')}
              className="w-10 h-10 flex items-center justify-center rounded-md border border-zinc-300 dark:border-white/[0.12] text-zinc-800 dark:text-zinc-200 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t('nav_close_menu') : t('nav_open_menu')}
              className="w-10 h-10 flex items-center justify-center rounded-md border border-zinc-300 dark:border-white/[0.12] text-zinc-900 dark:text-zinc-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* DESKTOP 4-COLUMN MEGAMENU */}
      <AnimatePresence>
        {megaMenuOpen && (
          <motion.div
            id="desktop-solutions-megamenu"
            data-testid="desktop-megamenu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="hidden lg:block border-t border-zinc-200 dark:border-white/[0.08] bg-[#fafaf8] dark:bg-[#0c0c10] shadow-2xl shadow-black/15 dark:shadow-black/60 max-h-[calc(100vh-4.5rem)] overflow-y-auto"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
              <div className="grid grid-cols-4 gap-6">
                {SOLUTION_CATEGORIES.map((category) => {
                  const services = getServicesByCategory(category.id);
                  const isCategoryActive =
                    (route.page === 'category' || route.page === 'service') &&
                    route.categoryId === category.id;

                  return (
                    <div key={category.id} className="space-y-3 min-w-0">
                      <AppLink
                        href={getCategoryPath(category.id, lang)}
                        onClick={() => setMegaMenuOpen(false)}
                        className={`flex items-center gap-2.5 pb-2.5 border-b transition-colors group ${
                          isCategoryActive
                            ? 'border-[#d4af6a] text-zinc-950 dark:text-[#e5c787]'
                            : 'border-zinc-200 dark:border-white/[0.08] text-zinc-950 dark:text-zinc-100 hover:text-[#9a6f26] dark:hover:text-[#e5c787]'
                        }`}
                      >
                        <span className="p-1.5 rounded bg-zinc-100 dark:bg-white/[0.05] text-[#9a6f26] dark:text-[#d4af6a] shrink-0">
                          <ServiceIcon name={category.icon} className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-xs font-bold leading-tight truncate">
                          {category.name[lang]}
                        </span>
                      </AppLink>

                      <ul className="space-y-1">
                        {services.map((svc) => {
                          const isCurrentService =
                            route.page === 'service' && route.serviceId === svc.id;
                          return (
                            <li key={svc.id}>
                              <AppLink
                                href={getServicePath(svc.id, lang)}
                                onClick={() => setMegaMenuOpen(false)}
                                className={`block px-2.5 py-2 rounded-md text-xs transition-colors ${
                                  isCurrentService
                                    ? 'bg-[#d4af6a]/15 text-zinc-950 dark:text-[#e5c787] font-semibold'
                                    : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.04] hover:text-zinc-950 dark:hover:text-white'
                                }`}
                              >
                                <span className="block font-medium leading-snug">
                                  {svc.name[lang]}
                                </span>
                              </AppLink>
                            </li>
                          );
                        })}
                      </ul>

                      <div className="pt-1">
                        <AppLink
                          href={getCategoryPath(category.id, lang)}
                          onClick={() => setMegaMenuOpen(false)}
                          className="inline-flex items-center gap-1 px-2.5 text-[11px] font-mono font-semibold text-[#9a6f26] dark:text-[#d4af6a] hover:underline"
                        >
                          <span>{lang === 'en' ? 'View category' : 'Ver categoría'}</span>
                          <ArrowRight className="w-3 h-3" />
                        </AppLink>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Megamenu Footer Bar */}
              <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-white/[0.08] flex items-center justify-between gap-4">
                <AppLink
                  href={solutionsHubPath}
                  onClick={() => setMegaMenuOpen(false)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-900 dark:text-[#e5c787] hover:underline"
                >
                  <span>
                    {lang === 'en'
                      ? 'View all 20 solutions in one catalog'
                      : 'Ver todas las soluciones (catálogo de 20 servicios)'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </AppLink>

                <div className="flex items-center gap-4">
                  <AppLink
                    href={calculatorPath}
                    onClick={() => setMegaMenuOpen(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
                  >
                    <Calculator className="w-3.5 h-3.5 text-[#9a6f26] dark:text-[#d4af6a]" />
                    <span>{lang === 'en' ? 'Web Estimator' : 'Cotizador Web'}</span>
                  </AppLink>
                  <AppLink
                    href={contactPath}
                    onClick={() => setMegaMenuOpen(false)}
                    className="btn-gold-primary px-3.5 py-1.5 text-xs font-semibold rounded-md"
                  >
                    {lang === 'en' ? 'Request diagnosis' : 'Solicitar diagnóstico'}
                  </AppLink>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE DRAWER WITH EXPANDABLE SOLUTION CATEGORIES */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            data-testid="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden border-b border-zinc-200 dark:border-white/[0.08] bg-[#fafaf8] dark:bg-[#0c0c10] px-4 py-4 shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <nav aria-label={lang === 'en' ? 'Mobile menu' : 'Menú móvil'} className="space-y-1">
              {/* Solutions Hub Link */}
              <AppLink
                href={solutionsHubPath}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 text-sm font-bold text-[#9a6f26] dark:text-[#d4af6a] rounded-md hover:bg-zinc-100 dark:hover:bg-white/[0.04]"
              >
                <span>
                  {lang === 'en' ? 'All Solutions (20 services)' : 'Todas las Soluciones (20)'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </AppLink>

              {/* Expandable Categories */}
              <div className="space-y-1 py-1">
                {SOLUTION_CATEGORIES.map((category) => {
                  const isOpen = mobileExpandedCategory === category.id;
                  const services = getServicesByCategory(category.id);
                  return (
                    <div
                      key={category.id}
                      className="rounded-lg border border-zinc-200/80 dark:border-white/[0.08] overflow-hidden bg-white/70 dark:bg-[#111115]"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setMobileExpandedCategory(isOpen ? null : category.id)
                        }
                        className="w-full px-3.5 py-3 flex items-center justify-between gap-2 text-left text-sm font-semibold text-zinc-900 dark:text-zinc-100 cursor-pointer"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <ServiceIcon
                            name={category.icon}
                            className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a] shrink-0"
                          />
                          <span className="truncate">{category.shortName[lang]}</span>
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-2.5 pb-2.5 pt-1 border-t border-zinc-200/70 dark:border-white/[0.06] space-y-0.5">
                          {services.map((svc) => (
                            <AppLink
                              key={svc.id}
                              href={getServicePath(svc.id, lang)}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block px-2.5 py-2 rounded text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.05]"
                            >
                              {svc.name[lang]}
                            </AppLink>
                          ))}
                          <AppLink
                            href={getCategoryPath(category.id, lang)}
                            onClick={() => setMobileMenuOpen(false)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#9a6f26] dark:text-[#d4af6a]"
                          >
                            <span>
                              {lang === 'en' ? 'View full category' : 'Ver categoría completa'}
                            </span>
                            <ArrowRight className="w-3 h-3" />
                          </AppLink>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-zinc-200 dark:border-white/[0.08] space-y-0.5">
                <AppLink
                  href={`${homePath}#portfolio`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.04] rounded-md"
                >
                  {t('nav_portfolio')}
                </AppLink>
                <AppLink
                  href={`${homePath}#metodologia`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.04] rounded-md"
                >
                  {t('nav_methodology')}
                </AppLink>
                <AppLink
                  href={calculatorPath}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.04] rounded-md"
                >
                  {t('nav_calculator')}
                </AppLink>
                <AppLink
                  href={`${homePath}#faq`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.04] rounded-md"
                >
                  {t('nav_faq')}
                </AppLink>
                <AppLink
                  href={contactPath}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.04] rounded-md"
                >
                  {t('nav_contact')}
                </AppLink>
              </div>
            </nav>

            <div className="pt-4 mt-3 border-t border-zinc-200 dark:border-white/[0.08]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="btn-gold-primary w-full py-3 px-4 text-sm font-semibold rounded-md cursor-pointer"
              >
                {t('nav_cta')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
