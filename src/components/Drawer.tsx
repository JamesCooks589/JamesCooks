import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { poolFor, type CardProject } from "../lib/desk";
import { useFilter } from "../lib/filter-store";
import CollaboratorAvatars from "./CollaboratorAvatars";
import styles from "./Drawer.module.css";

interface Props {
  /** Every project, sorted by order. */
  projects: CardProject[];
}

/**
 * The drawer island: every project in a table-like list behind a toggle (spec §4). Starts closed.
 * Rows matching the desk's active filter are highlighted. The panel's height animates with Motion
 * (instantly under reduced motion); while closed it is inert, so its links can't be focused.
 */
export default function Drawer({ projects }: Props) {
  const [open, setOpen] = useState(false);
  const filter = useFilter();
  const panelId = useId();
  const reduceMotion = useReducedMotion();
  const highlighted = new Set(poolFor(projects, filter).map((p) => p.id));

  return (
    <section id="drawer" className={styles.drawer}>
      <h2 className={styles.heading}>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={styles.title}>
            The drawer <span className={styles.count}>({projects.length})</span>
          </span>
          <span className={styles.action} aria-hidden="true">
            {open ? "Close ↑" : "Open ↓"}
          </span>
        </button>
      </h2>

      <LazyMotion features={domAnimation} strict>
        <m.div
          id={panelId}
          className={styles.panel}
          inert={!open}
          initial={false}
          animate={{ height: open ? "auto" : 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.45, ease: [0.77, 0, 0.18, 1] }}
        >
          <div className={`${styles.row} ${styles.header}`} aria-hidden="true">
            <span>No.</span>
            <span>Project</span>
            <span className={styles.wideOnly}>What it is</span>
            <span>Type</span>
            <span className={styles.wideOnly}>With</span>
            <span className={styles.wideOnly}>Status</span>
          </div>

          <ul className={styles.list}>
            {projects.map((p) => (
              <li key={p.id}>
                <a
                  href={p.href}
                  className={`${styles.row} ${styles.link} ${highlighted.has(p.id) ? styles.on : ""}`}
                >
                  <span className={styles.n}>{p.n}</span>
                  <span className={styles.name}>{p.title}</span>
                  <span className={`${styles.pitch} ${styles.wideOnly}`}>{p.pitch}</span>
                  <span>
                    <span className={styles.chip}>{p.category}</span>
                  </span>
                  <span className={styles.wideOnly}>
                    <CollaboratorAvatars collaborators={p.collaborators} label="count" />
                  </span>
                  <span className={`${styles.status} ${styles.wideOnly}`}>{p.status}</span>
                </a>
              </li>
            ))}
          </ul>
        </m.div>
      </LazyMotion>
    </section>
  );
}
