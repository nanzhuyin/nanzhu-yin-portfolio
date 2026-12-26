"use client";

import { i18n } from "@/data/i18n";
import { cvPath, profile } from "@/data/profile";
import { t } from "@/lib/i18n";
import { useSite } from "./site-provider";
import { HeroSystemVisual } from "./hero-system-visual";
import { Icon } from "./icon";
import styles from "./hero.module.css";

export function HeroSection() {
  const { locale } = useSite();
  return (
    <section id="home" className={styles.home}>
      <div className={`shell ${styles.opening}`}>
        <div className={styles.intro}>
          <p className={`eyebrow ${styles.overline}`}><span /> AI &amp; Smart Contract Security</p>
          <h1 className="display">
            {t(profile.name,locale)}
            <em lang={locale === "en" ? "zh-CN" : "en"}>{locale === "en" ? profile.name.zh : profile.name.en}</em>
          </h1>
          <p className={styles.role}>{t(profile.role,locale)}</p>
          <p className={styles.bio}>{t(profile.heroIntro, locale)}</p>
          <div className={styles.actions}>
            <a className="button-primary" href="#projects">
              {t(i18n.actions.viewProjects, locale)} <Icon name="down" />
            </a>
            <a className="button-secondary glint" href={cvPath(locale)} download>
              {t(i18n.actions.downloadCv, locale)} <Icon name="download" size={17} />
            </a>
          </div>
        </div>
        <HeroSystemVisual />
        <div className={styles.base}>
          <a href="#focus"><Icon name="down" size={16} /> {t({zh:"探索研究方向",en:"Explore research",zhHant:"探索研究方向"},locale)}</a>
          <a href={`mailto:${profile.email}`} aria-label={profile.email}><Icon name="mail" size={16} /> {profile.email}</a>
        </div>
      </div>
    </section>
  );
}
