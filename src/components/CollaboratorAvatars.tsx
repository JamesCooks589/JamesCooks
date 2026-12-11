import { avatarFill, initials, withText, type Collaborator } from "../lib/collaborators";
import styles from "./CollaboratorAvatars.module.css";

interface Props {
  collaborators: Collaborator[];
  /** "with": "with A and B" (cards). "count": the number of collaborators (drawer). */
  label: "with" | "count";
}

/** Overlapping initials avatars plus a label. Renders "Solo" in count mode when empty. */
export default function CollaboratorAvatars({ collaborators, label }: Props) {
  if (collaborators.length === 0) {
    return label === "count" ? <span className={styles.solo}>Solo</span> : null;
  }

  const names = collaborators.map((c) => c.name).join(", ");

  return (
    <span className={styles.wrap}>
      <span className={styles.stack} aria-hidden="true">
        {collaborators.map((c, i) => (
          <span key={`${c.name}-${i}`} className={`${styles.avatar} ${styles[avatarFill(i)]}`}>
            {initials(c.name)}
          </span>
        ))}
      </span>
      {label === "with" ? (
        <span className={styles.label}>with {withText(collaborators)}</span>
      ) : (
        <span className={styles.label}>
          {collaborators.length}
          <span className="visually-hidden"> collaborators: {names}</span>
        </span>
      )}
    </span>
  );
}
