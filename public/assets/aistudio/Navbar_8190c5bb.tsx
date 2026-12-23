import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Globe, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/ThemeLanguageContext';

interface NavbarProps {
  onOpenContact: (prefillService?: string) => void;
}

const SECTION_IDS = ['servicios', 'portfolio', 'cotizador', 'metodologia', 'contacto'] as const;

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const { lang, setLang, theme, toggleTheme, t } = useApp();

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);

      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (y / totalScroll) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      } else {
        setScrollProgress(0);
      }

      // Determine active section for dynamic navigation highlight
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom >= 180) {
            current = id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'servicios', label: t('nav_services') },
    { id: 'portfolio', label: t('nav_portfolio') },
    { id: 'cotizador', label: t('nav_calculator') },
    { id: 'metodologia', label: t('nav_methodology') },
    { id: 'contacto', label: t('nav_contact') },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Ultra-slim Liquid Gold Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] bg-stone-200/30 dark:bg-white/[0.04] pointer-events-none z-50 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-amber-300 via-amber-500 to-yellow-300 transition-all duration-75 ease-out shadow-[0_0_12px_rgba(245,158,11,0.75)]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div
        className={`mx-auto transition-all duration-500 ${
          isScrolled
            ? 'max-w-6xl px-3 sm:px-6 pt-3'
            : 'max-w-7xl px-4 sm:px-6 lg:px-8 pt-0'
        }`}
      >
        <div
          className={`flex items-center justify-between gap-4 px-4 sm:px-6 transition-all duration-500 ${
            isScrolled
              ? 'h-15 rounded-2xl bg-[#faf8f5]/90 dark:bg-[#0b0b0f]/85 backdrop-blur-xl border border-stone-300/70 dark:border-amber-400/20 shadow-xl shadow-black/10 dark:shadow-black/50'
              : 'h-19 bg-[#faf8f5]/80 dark:bg-[#070709]/80 backdrop-blur-md border-b border-stone-200/70 dark:border-white/[0.07]'
          }`}
        >
          {/* Zone 1: Boutique Geometric Mark + Wordmark */}
          <a
            href="#"
            className="flex items-center gap-2.5 text-lg sm:text-xl font-bold tracking-tight text-stone-900 dark:text-white whitespace-nowrap shrink-0 group"
          >
            <span className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-stone-900 dark:bg-neutral-900 border border-amber-500/40 shadow-inner group-hover:border-amber-400 transition-colors">
              <span className="w-3 h-3 rotate-45 bg-gradient-to-tr from-amber-500 via-amber-300 to-yellow-100 block group-hover:rotate-90 transition-transform duration-500" />
            </span>
            <span>
              Vértice{' '}
              <span className="font-editorial italic font-semibold text-gold-gradient text-[1.15em] pr-0.5">
                Studio
              </span>
            </span>
          </a>

          {/* Zone 2: Navigation Links with Sliding Gold Pill */}
          <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-stone-200/50 dark:bg-white/[0.03] border border-stone-300/60 dark:border-white/[0.06]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative px-3.5 py-1.5 text-xs lg:text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-stone-950 dark:text-amber-200 font-semibold'
                      : 'text-stone-600 dark:text-neutral-400 hover:text-stone-950 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white dark:bg-amber-400/15 border border-amber-500/30 dark:border-amber-400/35 shadow-2xs -z-10"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Utilities (Lang, Theme) & Primary Action */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            {/* Language Selector (ES / EN) */}
            <div className="flex items-center p-0.5 bg-stone-200/60 dark:bg-white/[0.04] rounded-lg border border-stone-300/70 dark:border-white/[0.08] text-[11px] font-mono font-semibold">
              <button
                type="button"
                onClick={() => setLang('es')}
                className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                  lang === 'es'
                    ? 'bg-white dark:bg-amber-400/20 text-amber-800 dark:text-amber-200 shadow-2xs font-bold'
                    : 'text-stone-500 dark:text-neutral-400 hover:text-stone-900 dark:hover:text-white'
                }`}
                title="Español"
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white dark:bg-amber-400/20 text-amber-800 dark:text-amber-200 shadow-2xs font-bold'
                    : 'text-stone-500 dark:text-neutral-400 hover:text-stone-900 dark:hover:text-white'
                }`}
                title="English"
              >
                EN
              </button>
            </div>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 text-stone-600 dark:text-neutral-300 hover:text-stone-950 dark:hover:text-amber-200 bg-stone-200/60 dark:bg-white/[0.04] hover:bg-stone-200 dark:hover:bg-white/[0.08] rounded-lg transition-colors cursor-pointer border border-stone-300/70 dark:border-white/[0.08]"
              aria-label={t('theme_toggle_label')}
              title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-300" />
              ) : (
                <Moon className="w-4 h-4 text-stone-700" />
              )}
            </button>

            {/* Primary Liquid-Gold CTA */}
            <button
              type="button"
              onClick={() => onOpenContact()}
              className="btn-liquid-gold inline-flex items-center gap-1.5 px-4 py-2 text-xs lg:text-sm font-bold rounded-xl active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{t('nav_cta')}</span>
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              className="px-2 py-1 text-xs font-mono font-bold text-stone-700 dark:text-amber-200 bg-stone-200/70 dark:bg-white/[0.06] border border-stone-300 dark:border-white/10 rounded-md"
            >
              {lang.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 text-stone-700 dark:text-neutral-200 bg-stone-200/70 dark:bg-white/[0.06] border border-stone-300 dark:border-white/10 rounded-lg"
              aria-label={t('theme_toggle_label')}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-300" />
              ) : (
                <Moon className="w-4 h-4 text-stone-700" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-800 dark:text-neutral-200 hover:text-amber-600 dark:hover:text-amber-300 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Animated Mobile Crystal Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="md:hidden mx-3 mt-2 rounded-2xl border border-stone-300/80 dark:border-amber-400/20 bg-[#faf8f5]/95 dark:bg-[#0d0d12]/95 backdrop-blur-2xl px-4 pt-3 pb-5 space-y-4 shadow-2xl"
          >
            <nav className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 text-base font-medium text-stone-800 dark:text-neutral-200 hover:bg-amber-500/10 dark:hover:bg-amber-400/10 hover:text-amber-800 dark:hover:text-amber-200 rounded-xl transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-200/60 dark:bg-white/[0.04] border border-stone-300/70 dark:border-white/10">
              <div className="flex items-center gap-2 text-xs font-semibold text-stone-600 dark:text-neutral-300">
                <Globe className="w-4 h-4 text-amber-600 dark:text-amber-300" />
                <span>Idioma / Language</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setLang('es')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    lang === 'es'
                      ? 'bg-amber-500 text-neutral-950'
                      : 'text-stone-600 dark:text-neutral-300 hover:bg-stone-300/50 dark:hover:bg-white/10'
                  }`}
                >
                  Español
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    lang === 'en'
                      ? 'bg-amber-500 text-neutral-950'
                      : 'text-stone-600 dark:text-neutral-300 hover:bg-stone-300/50 dark:hover:bg-white/10'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="btn-liquid-gold w-full py-3 text-center text-sm font-bold rounded-xl"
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
