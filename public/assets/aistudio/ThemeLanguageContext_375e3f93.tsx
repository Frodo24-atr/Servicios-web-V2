import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { TRANSLATIONS, TranslationKeys, Language } from '../i18n/translations';

type Theme = 'light' | 'dark';

interface ThemeLanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  t: (key: TranslationKeys) => string;
}

const ThemeLanguageContext = createContext<ThemeLanguageContextType | undefined>(undefined);

export const ThemeLanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Language initialization
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('vertice_lang') as Language;
      if (saved === 'es' || saved === 'en') return saved;
      const navLang = navigator.language.slice(0, 2);
      return navLang === 'en' ? 'en' : 'es';
    } catch {
      return 'es';
    }
  });

  // Theme initialization — Boutique Premium defaults to immersive Dark Mode
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('vertice_theme_v2') as Theme;
      if (saved === 'light' || saved === 'dark') return saved;
      return 'dark';
    } catch {
      return 'dark';
    }
  });

  // Apply theme to <html>
  useEffect(() => {
    try {
      const root = document.documentElement;
      if (theme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
      localStorage.setItem('vertice_theme_v2', theme);
    } catch (e) {
      console.error(e);
    }
  }, [theme]);

  // Apply lang to <html>
  useEffect(() => {
    try {
      document.documentElement.lang = lang;
      localStorage.setItem('vertice_lang', lang);
    } catch (e) {
      console.error(e);
    }
  }, [lang]);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const t = (key: TranslationKeys): string => {
    const currentDict = TRANSLATIONS[lang] || TRANSLATIONS.es;
    return currentDict[key] || TRANSLATIONS.es[key] || key;
  };

  return (
    <ThemeLanguageContext.Provider value={{ lang, setLang, theme, toggleTheme, t }}>
      {children}
    </ThemeLanguageContext.Provider>
  );
};

export const useApp = (): ThemeLanguageContextType => {
  const context = useContext(ThemeLanguageContext);
  if (!context) {
    throw new Error('useApp must be used within a ThemeLanguageProvider');
  }
  return context;
};
