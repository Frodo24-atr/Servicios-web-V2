import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Language, ParsedRoute } from '../types';
import { useApp } from './ThemeLanguageContext';
import { siteConfig } from '../config/siteConfig';
import { applySeoToDocument, buildRouteSeoMetadata } from '../utils/seo';
import {
  detectLanguageFromPathname,
  getAlternatePathForLanguage,
  parseRoute,
} from '../utils/router';

interface LocationState {
  pathname: string;
  search: string;
  hash: string;
}

interface RouterContextValue {
  location: LocationState;
  route: ParsedRoute;
  navigate: (to: string, options?: { replace?: boolean; preserveScroll?: boolean }) => void;
  switchLanguage: (nextLang: Language) => void;
}

const RouterContext = createContext<RouterContextValue | undefined>(undefined);

function readWindowLocation(): LocationState {
  if (typeof window === 'undefined') {
    return { pathname: '/', search: '', hash: '' };
  }
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
    hash: window.location.hash || '',
  };
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { lang, setLang } = useApp();
  const [location, setLocation] = useState<LocationState>(readWindowLocation);

  // Sync language automatically if user lands directly on /en/... or ES subroute
  useEffect(() => {
    const pathLang = detectLanguageFromPathname(location.pathname);
    if (pathLang && pathLang !== lang) {
      setLang(pathLang);
    }
  }, [location.pathname, lang, setLang]);

  useEffect(() => {
    const handlePopState = () => {
      setLocation(readWindowLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const route = useMemo(() => parseRoute(location.pathname, lang), [location.pathname, lang]);

  // Apply dynamic per-route SEO metadata (title, description, robots, canonical, hreflang, JSON-LD)
  useEffect(() => {
    const seo = buildRouteSeoMetadata(route, lang, siteConfig);
    applySeoToDocument(seo);
  }, [route, lang]);

  // Handle hash scrolling smoothly after route change
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace(/^#/, '');
    if (!id) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash]);

  const navigate = useCallback(
    (to: string, options?: { replace?: boolean; preserveScroll?: boolean }) => {
      if (typeof window === 'undefined') return;
      const resolved = new URL(to, window.location.origin);
      const nextLocation: LocationState = {
        pathname: resolved.pathname || '/',
        search: resolved.search || '',
        hash: resolved.hash || '',
      };

      const targetFull = `${nextLocation.pathname}${nextLocation.search}${nextLocation.hash}`;
      const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;

      if (targetFull !== currentFull) {
        if (options?.replace) {
          window.history.replaceState({}, '', targetFull);
        } else {
          window.history.pushState({}, '', targetFull);
        }
        setLocation(nextLocation);
      }

      if (nextLocation.hash) {
        const id = nextLocation.hash.replace(/^#/, '');
        window.setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      } else if (!options?.preserveScroll) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    []
  );

  const switchLanguage = useCallback(
    (nextLang: Language) => {
      setLang(nextLang);
      if (typeof window === 'undefined') return;
      const nextUrl = getAlternatePathForLanguage(
        window.location.pathname,
        nextLang,
        window.location.search,
        window.location.hash
      );
      const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (nextUrl !== currentFull) {
        window.history.pushState({}, '', nextUrl);
        setLocation(readWindowLocation());
      }
    },
    [setLang]
  );

  const value = useMemo(
    () => ({ location, route, navigate, switchLanguage }),
    [location, route, navigate, switchLanguage]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
};

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
