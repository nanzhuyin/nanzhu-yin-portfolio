"use client";

import { useEffect, useRef, useState } from "react";
import { cvPath, profile } from "@/data/profile";
import { i18n } from "@/data/i18n";
import { t } from "@/lib/i18n";
import { useSite } from "./site-provider";
import { SectionHeading } from "./section-heading";
import { Icon } from "./icon";
import styles from "./records.module.css";

const labels = {
  intro: { zh:"欢迎就研究合作、教学交流或项目实践与我联系。", en:"I welcome conversations about research collaborations, teaching and engineering projects.", zhHant:"歡迎就研究合作、教學交流或項目實踐與我聯絡。" },
  copy: { zh:"复制邮箱", en:"Copy email address", zhHant:"複製電郵地址" },
  copied: { zh:"已复制", en:"Copied", zhHant:"已複製" },
  manual: { zh:"邮箱已选中，请手动复制", en:"Email selected. Copy it manually.", zhHant:"已選取電郵地址，請手動複製" }
};

export function ContactSection() {
  const { locale } = useSite();
  const [result, setResult] = useState<"copied" | "manual" | null>(null);
  const address = useRef<HTMLAnchorElement>(null);
  const timer = useRef<number>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setResult("copied");
    } catch {
      if (address.current) window.getSelection()?.selectAllChildren(address.current);
      setResult("manual");
    }
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setResult(null), 2400);
  }

  return (
    <section id="contact" className="shell section-band section-space">
      <SectionHeading number="08" {...i18n.sections.contact} />
      <div className={styles.contact}>
        <div>
          <p>{t(labels.intro,locale)}</p>
          <div className={styles.email}>
            <a ref={address} className="display" href={`mailto:${profile.email}`}>{profile.email}</a>
            <button className="icon-button" onClick={copy} aria-label={t(labels.copy,locale)}>
              <Icon name={result === "copied" ? "check" : "copy"} />
            </button>
          </div>
          <div role="status">{result && t(labels[result],locale)}</div>
        </div>
        <div className={styles.resources}>
          <a href={cvPath("zh")} download>中文简历 <Icon name="download" /></a>
          <a href={cvPath("en")} download>English CV <Icon name="download" /></a>
          {profile.githubLinks.map((href, i) => (
            <a key={href} href={href} target="_blank" rel="noreferrer">
              {i ? "Lingnan CrownCred" : "Web3 Safety"} · GitHub <Icon name="diagonal" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
