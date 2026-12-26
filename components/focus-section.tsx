"use client";

import { useState, type CSSProperties } from "react";
import { i18n } from "@/data/i18n";
import { researchFocus } from "@/data/focus";
import { t } from "@/lib/i18n";
import { useSite } from "./site-provider";
import { SectionHeading } from "./section-heading";
import { Icon } from "./icon";
import styles from "./focus.module.css";

// Blend adjacent dots into a continuous silhouette as the card settles.
function Droplets({ index }: { index: number }) {
  const centers = [
    [[53,54,21],[90,41,15],[104,70,10]],
    [[53,40,17],[97,40,17],[75,76,17]],
    [[40,38,13],[73,65,20],[108,35,13]],
    [[39,54,15],[75,54,20],[111,54,15]]
  ];
  return (
    <svg viewBox="0 0 150 108" width="130" aria-hidden="true">
      <defs>
        <filter id="liquid-dots" x="-30%" y="-55%" width="160%" height="210%">
          <feGaussianBlur stdDeviation="4" />
          <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 21 -9" />
        </filter>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth=".65">
        <ellipse cx="75" cy="54" rx="72" ry="35" opacity=".4" transform="rotate(-18 75 54)" />
        <ellipse cx="75" cy="54" rx="67" ry="40" strokeDasharray="2 4" opacity=".65" transform="rotate(24 75 54)" />
      </g>
      <g filter="url(#liquid-dots)" fill="currentColor">
        {centers[index].map(([cx,cy,r],i) => (
          <circle key={i} cx={cx} cy={cy} r={r}
            style={{ "--dx": (75-cx)+"px", "--dy": (54-cy)+"px" } as CSSProperties} />
        ))}
      </g>
    </svg>
  );
}

export function FocusSection() {
  const { locale } = useSite();
  const [active, setActive] = useState(0);
  return (
    <section id="focus" className="shell section-band section-space">
      <SectionHeading number="01" {...i18n.sections.focus} />
      <div className={styles.layout}>
        <div className={styles.list} role="group" aria-label={t(i18n.sections.focus.title,locale)}>
          {researchFocus.map((entry,index) => (
            <button key={index} onClick={() => setActive(index)} aria-pressed={active===index} aria-controls="focus-card">
              <span className="mono">0{index+1}</span>
              {t(entry.title,locale)}
              <Icon name="next" size={21} />
            </button>
          ))}
        </div>
        <div className={styles.deck}>
          <article id="focus-card" aria-live="polite" aria-atomic="true" className={styles.card}>
            <div className={styles.top}>
              <span className="mono">0{active+1} / 04</span>
              <Droplets key={active} index={active} />
            </div>
            <div className={styles.pages}>
              {researchFocus.map((item,index) => (
                <div key={index} aria-hidden={active !== index}>
                  <h3>{t(item.title,locale)}</h3>
                  <p>{t(item.description,locale)}</p>
                  <div className="flex flex-wrap gap-2">{item.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
