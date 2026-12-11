import { poolFor, type CardProject, type Filter } from "../lib/desk";
import CollaboratorAvatars from "./CollaboratorAvatars";
import styles from "./Drawer.module.css";

interface Props {
  /** Every project, sorted by order. */
  projects: CardProject[];
  /** Rows matching this filter are highlighted. */
  filter?: Filter;
}

/**
 * Every project in a table-like list. A native <details> for now, so it opens without
 * JavaScript; milestone 5 swaps in a button with aria-expanded and an animated height.
 */
export default function Drawer({ projects, filter = "featured" }: Props) {
  const highlighted = new Set(poolFor(projects, filter).map((p) => p.id));

  return (
    <details id="drawer" className={styles.drawer}>
      <summary className={styles.toggle}>
        <span className={styles.title}>
          The drawer <span className={styles.count}>({projects.length})</span>
        </span>
        <span className={styles.action} aria-hidden="true">
          <span className={styles.openLabel}>Open ↓</span>
          <span className={styles.closeLabel}>Close ↑</span>
        </span>
      </summary>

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
    </details>
  );
}
