"use client";

import { t } from "@/lib/i18n";
import { Icon, Monogram } from "./icon";
import { useSite } from "./site-provider";

export function SiteFooter() {
  const { locale } = useSite();
  return (
    <footer className="shell section-band flex items-center justify-between gap-4 py-6">
      <span className="flex items-center gap-3 text-sm text-[rgb(var(--muted))]"><Monogram />© 2026 Nanzhu Yin</span>
      <a href="#home" className="flex min-h-11 items-center gap-2 text-sm transition-colors hover:text-[rgb(var(--accent))]">
        {t({zh:"回到顶部", en:"Back to top", zhHant:"回到頂部"},locale)} <Icon name="up" size={16} />
      </a>
    </footer>
  );
}
