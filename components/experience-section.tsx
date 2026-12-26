"use client";

import { experience, teaching, type Experience } from "@/data/experience";
import { i18n } from "@/data/i18n";
import { t, tl } from "@/lib/i18n";
import { EntityBadge } from "./entity-badge";
import { useSite } from "./site-provider";
import { SectionHeading } from "./section-heading";
import styles from "./timeline.module.css";

const groups = [
  { id: "teaching", label: { zh: "教学经历", en: "Teaching", zhHant: "教學經歷" }, entries: teaching },
  { id: "internships", label: { zh: "实习经历", en: "Internships", zhHant: "實習經歷" }, entries: experience }
];

function Position({ item }: { item: Experience }) {
  const { locale } = useSite();
  const company = t(item.company, locale);
  const date = item.period && t(item.period, locale);

  return (
    <article className={styles.entry}>
      <EntityBadge badge={item.badge} />
      <div className={styles.record}>
        <div className={styles.identity}>
          <h4>{company}</h4>
          {date && <p className={styles.date}>{date}</p>}
        </div>
        <p className={styles.role}>{t(item.role, locale)}</p>
        <p className={styles.summary}>{t(item.summary, locale)}</p>
        {item.highlights && (
          <details className={styles.details}>
            <summary>
              <span className={styles.plus} aria-hidden="true" />
              <span className={styles.more}>{t(i18n.actions.expand, locale)}</span>
              <span className={styles.less}>{t(i18n.actions.collapse, locale)}</span>
              <span className="sr-only"> · {company}</span>
            </summary>
            <div className={styles.expanded}>
              <ol>
                {tl(item.highlights, locale).map((highlight, index) => (
                  <li key={index}>
                    <span className="mono" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <p>{highlight}</p>
                  </li>
                ))}
              </ol>
              {item.stack && (
                <div className={styles.stack}>
                  <p className="eyebrow">{t(i18n.labels.stack, locale)}</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {item.stack.map((tool) => <li key={tool} className="tag">{tool}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </details>
        )}
      </div>
    </article>
  );
}

export function ExperienceSection() {
  const { locale } = useSite();
  return (
    <section id="experience" className="shell section-band section-space">
      <SectionHeading number="04" eyebrow={i18n.sections.experience.eyebrow} title={i18n.sections.experience.title} />
      {groups.map((group) => (
        <div key={group.id} className={styles.group}>
          <h3 className={styles.groupTitle}>{t(group.label, locale)}</h3>
          <div>
            {group.entries.map((item) => <Position key={item.id} item={item} />)}
          </div>
        </div>
      ))}
    </section>
  );
}
