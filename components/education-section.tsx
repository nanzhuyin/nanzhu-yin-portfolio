"use client";

import { awards, education } from "@/data/education";
import { i18n } from "@/data/i18n";
import { t, tl } from "@/lib/i18n";
import { EntityBadge } from "./entity-badge";
import { useSite } from "./site-provider";
import { SectionHeading } from "./section-heading";
import styles from "./timeline.module.css";

const honors = { zh: "奖项与证书", en: "Awards & certificates", zhHant: "獎項與證書" };

export function EducationSection() {
  const { locale } = useSite();

  return (
    <section id="education" className="shell section-band section-space">
      <SectionHeading number="05" eyebrow={i18n.sections.education.eyebrow} title={i18n.sections.education.title} />
      <div className={styles.education}>
        <div className={styles.degrees}>
          {education.map((item) => (
            <article key={item.degree.en} className={styles.entry}>
              <EntityBadge badge={item.badge} />
              <div className={styles.record}>
                <div className={styles.identity}>
                  <h3>{t(item.degree, locale)}</h3>
                  <p className={styles.date}>{typeof item.period === "string" ? item.period : t(item.period, locale)}</p>
                </div>
                <p className={styles.school}>
                  {t(item.school, locale)}
                  {item.distinction && <span className="mono">{item.distinction}</span>}
                </p>
                {item.details && <p className={styles.summary}>{t(item.details, locale)}</p>}
              </div>
            </article>
          ))}
        </div>
        <aside className={styles.awards}>
          <h3 className={styles.groupTitle}>{t(honors, locale)}</h3>
          <ul>
            {tl(awards, locale).map((award) => (
              <li key={award}>
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                  <circle cx="12" cy="8.5" r="6.5" />
                  <path d="m8 14-1 8 5-3 5 3-1-8" />
                </svg>
                <span>{award}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
