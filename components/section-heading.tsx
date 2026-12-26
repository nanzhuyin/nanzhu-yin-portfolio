"use client";

import type { LocalizedText } from "@/data/types";
import { t } from "@/lib/i18n";
import { useSite } from "./site-provider";
import { MotionReveal } from "./motion-reveal";

export function SectionHeading({ number, eyebrow, title }: {
  number: string; eyebrow: LocalizedText; title: LocalizedText;
}) {
  const { locale } = useSite();
  return (
    <MotionReveal className="chapter">
      <p className="eyebrow" lang="en">{number} 　{t(eyebrow,locale)}</p>
      <h2 className="display">{t(title,locale)}</h2>
    </MotionReveal>
  );
}
