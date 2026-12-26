"use client";

import { i18n } from "@/data/i18n";
import { papers } from "@/data/publications";
import { t } from "@/lib/i18n";
import { SectionHeading } from "./section-heading";
import { useSite } from "./site-provider";
import { Icon } from "./icon";
import styles from "./records.module.css";

export function PublicationsSection() {
  const { locale } = useSite();
  return (
    <section id="publications" className="shell section-band section-space">
      <SectionHeading number="03" {...i18n.sections.publications} />
      <ol>
        {Object.values(papers).map(item => (
          <li key={item.venue}>
            <a href={item.href} target="_blank" rel="noreferrer" className={styles.paper}>
              <div className={styles.venue}>
                <span className="mono">{item.venue}</span>
                <span>{t(item.status,locale)}</span>
              </div>
              <h3 lang="en" className="display">{item.title}</h3>
              <span className={styles.source}>
                {item === papers.wi ? t({zh:"会议议程",en:"Program",zhHant:"會議議程"},locale) : "DOI"}
                <Icon name="diagonal" />
              </span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
