import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/ThemeLanguageContext';

interface NavbarProps {
  onOpenContact: () => void;
}

const NAV_SECTION_IDS = ['servicios', 'portfolio', 'metodologia', 'cotizador', 'faq'] as const;

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const { lang, setLang, theme, toggleTheme, t } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);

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
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

  const navLinks = [
    { id: 'servicios', label: t('nav_services') },
    { id: 'portfolio', label: t('nav_portfolio') },
    { id: 'metodologia', label: t('nav_methodology') },
    { id: 'cotizador', label: t('nav_calculator') },
    { id: 'faq', label: t('nav_faq') },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#fafaf8]/92 dark:bg-[#09090b]/90 backdrop-blur-md border-b border-zinc-200/90 dark:border-white/[0.08]'
          : 'bg-[#fafaf8]/80 dark:bg-[#09090b]/75 backdrop-blur-sm border-b border-zinc-200/50 dark:border-white/[0.05]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark (single clean line, subtle editorial accent on Studio) */}
          <a
            href="#inicio"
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
          </a>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-7"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] rounded-sm ${
                    isActive
                      ? 'text-zinc-950 dark:text-[#e5c787]'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#9a6f26] dark:bg-[#d4af6a]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Compact utilities + single primary CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label={t('lang_switcher_label')}
              className="flex items-center text-xs font-mono border border-zinc-300/80 dark:border-white/[0.1] rounded-md overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setLang('es')}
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
                onClick={() => setLang('en')}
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
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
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

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden border-b border-zinc-200 dark:border-white/[0.08] bg-[#fafaf8] dark:bg-[#0c0c10] px-4 py-4 shadow-xl"
          >
            <nav aria-label="Menú móvil" className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-3 text-base font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.04] rounded-md transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 text-base font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/[0.04] rounded-md transition-colors"
              >
                {t('nav_contact')}
              </a>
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
