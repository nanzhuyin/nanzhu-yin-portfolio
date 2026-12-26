"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { i18n, locales, navItems } from "@/data/i18n";
import { t } from "@/lib/i18n";
import { withBasePath } from "@/lib/paths";
import { Icon, Monogram } from "./icon";
import { useSite } from "./site-provider";
import styles from "./header.module.css";

const labels = {
  navigation: { zh: "网站导航", en: "Main navigation", zhHant: "網站導覽" },
  language: { zh: "切换语言", en: "Language", zhHant: "切換語言" }
};

type Popup = "navigation" | "languages" | null;

function useChapter(standalone: boolean) {
  const [active, setActive] = useState(0);
  const [compact, setCompact] = useState(false);
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (standalone) return;

    const sections = navItems.map(([id]) => document.getElementById(id));
    let offsets: number[] = [];
    let maxScroll = 0;
    let frame = 0;

    function update() {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const point = y + Math.max(96, window.innerHeight * 0.32);
      let index = 0;
      for (let i = 1; i < offsets.length; i++) {
        if (offsets[i] <= point) index = i;
      }
      // The last chapter can be shorter than the viewport.
      if (maxScroll > 0 && y >= maxScroll - 2) index = sections.length - 1;
      setActive(index);
      setCompact(y > 24);
      if (progress.current) {
        const ratio = maxScroll > 0 ? Math.min(y / maxScroll, 1) : 0;
        progress.current.style.transform = `scaleX(${ratio})`;
      }
    }

    function measure() {
      const y = window.scrollY;
      offsets = sections.map(section => section ? section.getBoundingClientRect().top + y : Infinity);
      maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(measure);
    sections.forEach(section => { if (section) observer.observe(section); });
    observer.observe(document.body);
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(frame);
    };
  }, [standalone]);

  return { active, compact, progress };
}

export function Header({ standalone = false }: { standalone?: boolean }) {
  const { locale, setLocale, theme, toggleTheme } = useSite();
  const { active, compact, progress } = useChapter(standalone);
  const [popup, setPopup] = useState<Popup>(null);
  const navigation = useRef<HTMLDivElement>(null);
  const languages = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const navOpen = popup === "navigation";
  const langOpen = popup === "languages";
  const current = locales.find(item => item.code === locale)!;
  const chapter = t(i18n.nav[navItems[active][1]], locale);

  useEffect(() => {
    if (!popup) return;
    const panel = popup === "navigation" ? navigation.current : languages.current;
    const desktop = window.matchMedia("(min-width: 1150px)");
    function dismiss(event: Event) {
      if (!panel?.contains(event.target as Node)) setPopup(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      panel?.querySelector("button")?.focus({ preventScroll: true });
      setPopup(null);
    }
    function close() { setPopup(null); }
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [popup]);

  return (
    <motion.header layoutRoot className={styles.header} data-compact={compact} data-open={navOpen}>
      <div className={`shell ${styles.bar}`}>
        <a
          className={styles.brand}
          href={standalone ? withBasePath("/") : "#home"}
          aria-label={`Nanzhu Yin · ${t(i18n.nav.home, locale)}`}
        >
          <Monogram />
          <span>Nanzhu Yin</span>
        </a>

        {!standalone && (
          <div ref={navigation} className={styles.island}>
            <button
              type="button"
              className={styles.trigger}
              aria-expanded={navOpen}
              aria-controls="chapter-navigation"
              aria-label={`${t(navOpen ? i18n.actions.closeMenu : i18n.actions.openMenu, locale)} · ${chapter}`}
              onClick={() => setPopup(navOpen ? null : "navigation")}
            >
              <span>{chapter}</span>
              <Icon name={navOpen ? "close" : "menu"} />
            </button>
            <nav id="chapter-navigation" aria-label={t(labels.navigation, locale)} className={styles.links}>
              {navItems.map(([id, key], index) => (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={active === index ? "location" : undefined}
                  onClick={() => setPopup(null)}
                >
                  {active === index && (
                    <motion.span
                      aria-hidden="true"
                      className={styles.indicator}
                      layoutId={reduced ? undefined : "active-chapter"}
                      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 35 }}
                    />
                  )}
                  <span className={styles.linkText}>{t(i18n.nav[key], locale)}</span>
                </a>
              ))}
            </nav>
          </div>
        )}

        <div className={styles.tools}>
          <div className={styles.localized} ref={languages}>
            <button
              type="button"
              className={styles.language}
              aria-label={`${t(labels.language, locale)} · ${current.label}`}
              aria-expanded={langOpen}
              aria-controls="language-options"
              onClick={() => setPopup(langOpen ? null : "languages")}
            >
              <Icon name="globe" size={17} />
              <span>{current.shortLabel}</span>
              <Icon name="chevron" size={13} />
            </button>
            <div id="language-options" className={styles.options} role="group" aria-label={t(labels.language, locale)} inert={!langOpen}>
              {locales.map(item => (
                <button
                  key={item.code}
                  type="button"
                  lang={item.htmlLang}
                  aria-pressed={locale === item.code}
                  onClick={() => {
                    languages.current?.querySelector("button")?.focus({ preventScroll: true });
                    setPopup(null);
                    setLocale(item.code);
                  }}
                >
                  {item.label}
                  {item.code === locale && <Icon name="check" size={16} />}
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            className={`icon-button ${styles.theme}`}
            onClick={toggleTheme}
            aria-label={t(i18n.actions.toggleTheme, locale)}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} />
          </button>
        </div>
      </div>
      {!standalone && <span className={styles.progress} aria-hidden="true" ref={progress} />}
    </motion.header>
  );
}
