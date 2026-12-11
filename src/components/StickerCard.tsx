import type { CSSProperties } from "react";
import type { Fill } from "../lib/collaborators";
import type { CardProject } from "../lib/desk";
import CollaboratorAvatars from "./CollaboratorAvatars";
import styles from "./StickerCard.module.css";

interface Props {
  project: CardProject;
  fill: Fill;
  className?: string;
  style?: CSSProperties;
}

/** A project sticker. The whole card is one link to the case study. */
export default function StickerCard({ project, fill, className, style }: Props) {
  return (
    <a
      href={project.href}
      className={`${styles.card} ${styles[fill]} ${className ?? ""}`}
      style={style}
    >
      <span className={styles.meta}>
        <span>
          {project.n} · {project.category}
        </span>
        <span className={styles.status}>{project.status}</span>
      </span>
      <span className={styles.title}>{project.title}</span>
      <span className={styles.pitch}>{project.pitch}</span>
      {project.collaborators.length > 0 && (
        <CollaboratorAvatars collaborators={project.collaborators} label="with" />
      )}
      <span className={styles.more}>
        Read the build log <span aria-hidden="true">→</span>
      </span>
    </a>
  );
}
