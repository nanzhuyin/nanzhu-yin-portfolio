import Image from "next/image";
import type { EntityBadge as EntityBadgeData } from "@/data/types";
import { withBasePath } from "@/lib/paths";
import styles from "./timeline.module.css";

export function EntityBadge({ badge }: { badge: EntityBadgeData }) {
  return (
    <span className={styles.badge} aria-hidden="true">
      {badge.imageSrc ? (
        <Image src={withBasePath(badge.imageSrc)} alt="" width={56} height={56} />
      ) : badge.icon === "building" ? (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
          <path d="M2 21h20M4 21V6l10-3v18m0-12 6 2v10M7.5 9h3M7.5 12h3M7.5 15h3M17 14h.5M17 17h.5" />
        </svg>
      ) : (
        <span className="mono">{badge.label}</span>
      )}
    </span>
  );
}
