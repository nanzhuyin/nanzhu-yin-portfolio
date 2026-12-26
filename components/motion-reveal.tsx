"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function MotionReveal({children, className = ""}: {children: ReactNode; className?: string}) {
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = element.current;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    if (!node || media.matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        if (!media.matches) node.animate([{opacity: .52, transform: "translateY(14px)"}, {opacity: 1, transform: "none"}],
          { duration: 510, easing: "cubic-bezier(.22,1,.36,1)" });
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div className={className} ref={element}>{children}</div>;
}
