"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { MotionConfig } from "framer-motion";
import { defaultLocale, locales } from "@/data/i18n";
import type { Locale, ThemeMode } from "@/data/types";

type SiteContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
};

type Transition = { ready: Promise<void>; finished: Promise<void>; skipTransition: () => void };
const SiteContext = createContext<SiteContextValue | null>(null);

function remember(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch { /* Preferences still work for this visit if storage is blocked. */ }
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [locale, changeLocale] = useState<Locale>(defaultLocale);
  const [theme, changeTheme] = useState<ThemeMode>("dark");
  const transition = useRef<Transition | null>(null);
  const target = useRef<ThemeMode>("dark");

  useLayoutEffect(() => {
    const root = document.documentElement;
    target.current = root.classList.contains("light") ? "light" : "dark";
    changeTheme(target.current);
    try {
      const saved = localStorage.getItem("portfolio-locale");
      const match = locales.find(l => l.code === saved);
      if (match) changeLocale(match.code);
    } catch { /* Private browsing */ }
  }, []);

  useLayoutEffect(() => {
    document.documentElement.lang = locales.find(l => l.code === locale)!.htmlLang;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    if (next === locale) return;
    // Anchor the visible chapter while translated text changes the height of earlier chapters.
    const chapters = Array.from(document.querySelectorAll("main > section"));
    const chapter = chapters.filter(el => el.getBoundingClientRect().top <= innerHeight * 0.32).pop();
    const before = chapter?.getBoundingClientRect().top ?? 0;
    flushSync(() => changeLocale(next));
    if (chapter) window.scrollBy({ top: chapter.getBoundingClientRect().top - before, behavior: "instant" });
    remember("portfolio-locale", next);
  }, [locale]);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    target.current = target.current === "dark" ? "light" : "dark";
    const apply = () => {
      root.classList.toggle("light", target.current === "light");
      remember("portfolio-theme", target.current);
      flushSync(() => changeTheme(target.current));
    };
    const doc = document as Document & { startViewTransition?: (apply: () => void) => Transition };
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }
    transition.current?.skipTransition();
    const current = doc.startViewTransition(apply);
    transition.current = current;
    // Rapid taps can cancel the previous transition before its snapshots are ready.
    void current.ready.catch(() => {});
    const clear = () => {
      if (current === transition.current) transition.current = null;
    };
    void current.finished.then(clear, clear);
  }, []);

  const value = useMemo(() => ({ locale, setLocale, theme, toggleTheme }), [locale, setLocale, theme, toggleTheme]);
  return (
    <SiteContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SiteContext.Provider>
  );
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) throw new Error("useSite must be used within SiteProvider");
  return context;
}
