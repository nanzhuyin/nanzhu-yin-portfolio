"use client";

import { useEffect, useRef, useState } from "react";
import { t } from "@/lib/i18n";
import { createSculpture } from "@/lib/sculpture";
import { useSite } from "./site-provider";
import { KnowledgeBackground } from "./knowledge-background";
import { Icon } from "./icon";
import styles from "./hero.module.css";

const studies = [
  { zh: "流形", zhHant: "流形", en: "Manifold" },
  { zh: "纽结", zhHant: "紐結", en: "Knot" },
  { zh: "涟漪", zhHant: "漣漪", en: "Ripple" }
];

export function HeroSystemVisual() {
  const { locale, theme } = useSite();
  const [index,setIndex] = useState(0);
  const [paused,setPaused] = useState(false);
  const [reduced,setReduced] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const art = useRef<ReturnType<typeof createSculpture>>(undefined);
  const startX = useRef<number | null>(null);
  const move = (by: number) => setIndex(i => (i + by + studies.length) % studies.length);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => setReduced(media.matches);
    preference();
    media.addEventListener("change", preference);
    art.current = createSculpture(canvas.current!);
    return () => {
      art.current?.destroy();
      media.removeEventListener("change", preference);
    };
  }, []);

  useEffect(() => {
    art.current?.update(index, paused || reduced, theme === "light");
  }, [index, paused, reduced, theme]);

  return (
    <figure className={styles.visual}>
      <div className={styles.scene}>
        <KnowledgeBackground />
        <canvas ref={canvas} width="640" height="560" aria-hidden="true"
          onPointerDown={e => { startX.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerCancel={() => { startX.current = null; }}
          onPointerUp={e => {
            if (startX.current !== null && Math.abs(e.clientX-startX.current) > 36) move(e.clientX > startX.current ? -1 : 1);
            startX.current = null;
          }} />
      </div>
      <figcaption>
        <button aria-label={t({zh:"上一幅",en:"Previous artwork",zhHant:"上一幅"},locale)} onClick={() => move(-1)}><Icon name="previous" /></button>
        <span aria-live="polite" aria-atomic="true"><b>FIG. 0{index+1}</b>　{t(studies[index],locale)}</span>
        <button aria-label={t({zh:"下一幅",en:"Next artwork",zhHant:"下一幅"},locale)} onClick={() => move(1)}><Icon name="next" /></button>
        {!reduced && <button className={styles.playback} onClick={() => setPaused(p => !p)}
          aria-label={t(paused ? {zh:"播放动画",en:"Play animation",zhHant:"播放動畫"} : {zh:"暂停动画",en:"Pause animation",zhHant:"暫停動畫"},locale)}>
          <Icon name={paused ? "play" : "pause"} size={15} />
        </button>}
      </figcaption>
    </figure>
  );
}
