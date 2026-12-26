"use client";

import { i18n } from "@/data/i18n";
import { skills } from "@/data/skills";
import { t, tl } from "@/lib/i18n";
import { useSite } from "./site-provider";
import { SectionHeading } from "./section-heading";
import styles from "./records.module.css";

export function StackSection() {
  const { locale } = useSite();
  return (
    <section id="stack" className="shell section-band section-space">
      <SectionHeading number="07" {...i18n.sections.stack} />
      {skills.map(group => (
        <article key={group.title.en} className={styles.skill}>
          <h3>{t(group.title,locale)}</h3>
          <ul>{[...group.tools,...tl(group.methods,locale)].map(item => <li key={item}>{item}</li>)}</ul>
        </article>
      ))}
    </section>
  );
}
