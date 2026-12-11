import type { Filter } from "../lib/desk";
import styles from "./FilterChips.module.css";

export interface Chip {
  id: Filter;
  label: string;
  count: number;
}

interface Props {
  chips: Chip[];
  active: Filter;
  onPick: (id: Filter) => void;
}

/** Featured · ML · Tools … as toggle buttons with counts. */
export default function FilterChips({ chips, active, onPick }: Props) {
  return (
    <div role="group" aria-label="Filter projects" className={styles.group}>
      {chips.map((chip) => {
        const on = chip.id === active;
        return (
          <button
            key={chip.id}
            type="button"
            className={`${styles.chip} ${on ? styles.on : ""}`}
            aria-pressed={on}
            disabled={chip.count === 0}
            onClick={() => onPick(chip.id)}
          >
            {chip.label}
            <span className={styles.count}>
              {chip.count}
              <span className="visually-hidden"> projects</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
