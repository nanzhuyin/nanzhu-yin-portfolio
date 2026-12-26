"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { i18n } from "@/data/i18n";
import { projectCategories, projects, type Project } from "@/data/projects";
import type { ProjectCategory } from "@/data/types";
import { t, tl } from "@/lib/i18n";
import { motionTokens } from "@/lib/motion";
import { Icon } from "./icon";
import { useSite } from "./site-provider";
import { SectionHeading } from "./section-heading";
import styles from "./projects.module.css";

type ProjectFilter = "all" | ProjectCategory;

const filters: ProjectFilter[] = [
  "all",
  ...(Object.keys(projectCategories) as ProjectCategory[]).filter((key) => projects.some((item) => item.category === key))
];
const filtered = (key: ProjectFilter) => key === "all" ? projects : projects.filter((item) => item.category === key);

// Paint only the previous underline's footprint and its short trail.
function disperse(button: HTMLButtonElement, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const length = button.offsetWidth;
  const width = length + 24;
  const height = 72;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.hidden = false;
  canvas.width = width * scale;
  canvas.height = height * scale;
  canvas.style.width = width + "px";
  canvas.style.left = button.offsetLeft - 12 + "px";
  canvas.style.top = button.offsetTop + button.offsetHeight - height + "px";
  ctx.scale(scale, scale);
  ctx.fillStyle = getComputedStyle(button).color;
  const grains = Array.from({ length: Math.ceil(length / 2) }, (_, index) => ({
    x: index * 2 + 12,
    drift: Math.random() * 22 - 11,
    rise: 12 + Math.random() * 52,
    delay: Math.random() * 0.18
  }));
  const start = performance.now();
  const draw = (time: number) => {
    const progress = (time - start) / 520;
    if (progress >= 1) {
      canvas.hidden = true;
      return;
    }
    ctx.clearRect(0, 0, width, height);
    for (const grain of grains) {
      const fraction = Math.max(0, progress - grain.delay) / (1 - grain.delay);
      const travel = 1 - (1 - fraction) ** 2;
      ctx.globalAlpha = 1 - fraction;
      ctx.fillRect(grain.x + grain.drift * travel, height - 2 - grain.rise * travel, 2 - fraction, 2 - fraction);
    }
    frame = requestAnimationFrame(draw);
  };
  let frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    canvas.hidden = true;
  };
}

export function ProjectsSection() {
  const { locale } = useSite();
  const [active, setActive] = useState<ProjectFilter>("all");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const reduceMotion = useReducedMotion();
  const current = useRef<HTMLButtonElement>(null);
  const dust = useRef<HTMLCanvasElement>(null);
  const cancel = useRef<(() => void) | undefined>(undefined);
  useEffect(() => () => cancel.current?.(), []);

  function select(next: ProjectFilter) {
    if (active === next) return;
    cancel.current?.();
    if (!reduceMotion && current.current && dust.current) {
      cancel.current = disperse(current.current, dust.current);
    }
    setActive(next);
  }

  const label = (key: ProjectFilter) => t(key === "all" ? i18n.sections.projects.filterAll : projectCategories[key], locale);
  const visible = filtered(active);

  return (
    <section id="projects" className="shell section-band section-space">
      <SectionHeading number="02" eyebrow={i18n.sections.projects.eyebrow} title={i18n.sections.projects.title} />

      <div className={styles.filters} role="group" aria-label={t(i18n.sections.projects.title, locale)}>
        {filters.map((key) => (
          <button
            key={key}
            ref={active === key ? current : null}
            type="button"
            onClick={() => select(key)}
            aria-pressed={active === key}
          >
            {label(key)}
            <sup aria-hidden="true" className="mono">{filtered(key).length}</sup>
          </button>
        ))}
        <canvas ref={dust} className={styles.dust} aria-hidden="true" width="0" height="0" />
      </div>
      <span className="sr-only" role="status">{label(active)} · {visible.length}</span>

      <AnimatePresence initial={false}>
        <motion.div
          key={active}
          initial={reduceMotion ? false : { opacity: 0.65, y: 7 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: motionTokens.standard, ease: motionTokens.ease }}
        >
          {visible.map((project, index) => (
            <ProjectRecord
              key={project.id}
              project={project}
              featured={index === 0}
              open={Boolean(expanded[project.id])}
              onToggle={() => setExpanded((prev) => ({ ...prev, [project.id]: !prev[project.id] }))}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

function ProjectRecord({ project, featured, open, onToggle }: {
  project: Project;
  featured: boolean;
  open: boolean;
  onToggle: () => void;
}) {
  const { locale } = useSite();
  const number = String(projects.indexOf(project) + 1).padStart(2, "0");
  const title = t(project.title, locale);
  const action = t(open ? i18n.actions.collapse : i18n.actions.expand, locale);
  const detailsId = `project-details-${project.id}`;

  return (
    <article className={featured ? styles.feature : styles.record}>
      <div className={styles.face}>
        {featured && <ProjectDrawing category={project.category} />}
        <div className={styles.meta}>
          <span className={styles.category}><span className="mono">{number}</span>{t(projectCategories[project.category], locale)}</span>
          <span>{t(project.status, locale)}</span>
        </div>
        <div className={styles.copy}>
          <h3>{title}</h3>
          <p>{t(project.summary, locale)}</p>
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            onClick={onToggle}
            className={styles.toggle}
            aria-label={`${action} · ${title}`}
            aria-expanded={open}
            aria-controls={detailsId}
          >
            {action}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M2 8h12" />
              <path d="M8 2v12" />
            </svg>
          </button>
          {project.link && (
            <a className="editorial-link" href={project.link} target="_blank" rel="noreferrer"
              aria-label={`${t(i18n.actions.openGithub, locale)} · ${title}`}>
              {t(i18n.actions.openGithub, locale)} <Icon name="diagonal" size={15} />
            </a>
          )}
        </div>
      </div>

      <div id={detailsId} className={styles.fold} inert={!open} aria-hidden={!open}>
        <div className={styles.clip}>
          <div className={styles.details}>
            <div>
              <p className="eyebrow">{t(i18n.labels.highlights, locale)}</p>
              <ol>
                {tl(project.highlights, locale).map((item, index) => (
                  <li key={item}><span className="mono">{String(index + 1).padStart(2, "0")}</span>{item}</li>
                ))}
              </ol>
              {project.paper && <cite lang="en">{project.paper}</cite>}
            </div>
            <div>
              {project.metrics && (
                <dl className={styles.metrics}>
                  {project.metrics.map((metric) => (
                    <div key={metric.label.en}>
                      <dt>{t(metric.label, locale)}</dt>
                      <dd className="mono">{metric.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="eyebrow">{t(i18n.labels.stack, locale)}</p>
              <ul className={styles.stack}>
                {project.stack.map((item) => <li className="tag" key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

const motifs = {
  security: <path d="M0 -35 33 -21v19Q33 23 0 42Q-33 23 -33 -2v-19ZM-14 1l10 11 20-25" />,
  rag: (
    <>
      <path d="M-26 -26 26 26M-26 26 26 -26" />
      {[-26, 26].flatMap(x => [-26, 26].map(y => <circle key={`${x},${y}`} cx={x} cy={y} r="8" />))}
      <circle r="12" />
    </>
  ),
  data: <path d="M-32 29h64M-24 18V0M-8 18v-32M8 18v-50M24 18V-9" />,
  blockchain: <path d="M-6 14h-13a14 14 0 0 1 0-28h13M6 14h13a14 14 0 0 0 0-28H6M-15 0h30" />
};

function ProjectDrawing({ category }: { category: ProjectCategory }) {
  return (
    <div className={styles.drawing} aria-hidden="true">
      <svg viewBox="0 0 320 272" stroke="currentColor" fill="none" strokeLinejoin="round">
        <path d="M160 4v264M16 136h288M22 52l276 164M22 216 298 52" opacity=".32" strokeDasharray="3 5" />
        <path d="M24 30h12m-6-6v12m254-6h12m-6-6v12M24 242h12m-6-6v12m254-6h12m-6-6v12" opacity=".7" />
        {[2, 1, 0].map((layer) => (
          <g key={layer} transform={`matrix(1 .56 -1 .56 160 ${96 + layer * 36})`}>
            <rect x="-59" y="-59" width="132" height="132" rx="6" fill="rgb(var(--surface))" />
            <rect x="-66" y="-66" width="132" height="132" rx="6" fill="rgb(var(--surface))" />
            <rect x="-66" y="-66" width="132" height="132" rx="6" fill="currentColor" fillOpacity=".08" />
            <rect x="-60" y="-60" width="120" height="120" rx="3" strokeDasharray="1 3" />
            <path d="M64 64l7 7M58 66l7 7M66 58l7 7" opacity=".65" />
            {layer === 0 && <g strokeWidth="3" fill="rgb(var(--surface))">{motifs[category]}</g>}
          </g>
        ))}
      </svg>
    </div>
  );
}
