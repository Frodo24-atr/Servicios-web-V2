import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language, Theme } from '../types';
import { translate, TranslationKey } from '../i18n/translations';
import { siteConfig } from '../config/siteConfig';
import { applySeoToDocument, buildSeoMetadata } from '../utils/seo';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  t: (key: TranslationKey) => string;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const LANG_STORAGE_KEY = 'vertice-lang';
const THEME_STORAGE_KEY = 'vertice-theme';

function readInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'es';
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    // Fallback to Spanish default
  }
  // Español es el idioma principal por defecto siempre que el usuario no haya elegido inglés.
  return 'es';
}

function readInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Fallback to dark mode default
  }
  return 'dark';
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(readInitialLanguage);
  const [theme, setThemeState] = useState<Theme>(readInitialTheme);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  const setTheme = (next: Theme) => {
    setThemeState(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const seo = buildSeoMetadata(lang, siteConfig);
    applySeoToDocument(seo);
  }, [lang]);

  const t = (key: TranslationKey) => translate(lang, key);

  return (
    <AppContext.Provider value={{ lang, setLang, theme, setTheme, toggleTheme, t }}>
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
