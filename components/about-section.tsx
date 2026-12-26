"use client";

import { i18n } from "@/data/i18n";
import { profile } from "@/data/profile";
import { tl } from "@/lib/i18n";
import { useSite } from "./site-provider";
import { SectionHeading } from "./section-heading";
import styles from "./records.module.css";

export function AboutSection() {
  const { locale } = useSite();
  const [background, research, teaching] = tl(profile.about,locale);
  return (
    <section id="about" className="shell section-band section-space">
      <SectionHeading number="06" {...i18n.sections.about} />
      <div className={styles.profile}>
        <p className="display">{research}</p>
        <div>
          <p>{background}</p>
          <p>{teaching}</p>
        </div>
      </div>
    </section>
  );
}
