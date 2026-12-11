import { useState, type CSSProperties } from "react";
import { CATEGORIES } from "../lib/categories";
import { deskNote, layoutDesk, poolFor, type CardProject, type Filter } from "../lib/desk";
import { setFilter, useFilter } from "../lib/filter-store";
import styles from "./Desk.module.css";
import FilterChips, { type Chip } from "./FilterChips";
import StickerCard from "./StickerCard";

interface Props {
  projects: CardProject[];
}

// Two scatter layouts: 4 columns on wide desks, 3 on mid-width ones (cards would overlap at 4).
// Below 760px the cards stack instead (see Desk.module.css).
const WIDE = { cols: 4, row: 330 };
const MID = { cols: 3, row: 360 };

/** The desk island: filter chips, Shuffle and the scattered sticker cards (spec §4). */
export default function Desk({ projects }: Props) {
  const filter = useFilter();
  const [seed, setSeed] = useState(1);

  const chips: Chip[] = [
    { id: "featured", label: "Featured", count: poolFor(projects, "featured").length },
    ...CATEGORIES.map((c) => ({ id: c, label: c, count: poolFor(projects, c).length })),
  ];

  const pool = poolFor(projects, filter);
  const wide = layoutDesk(pool, seed, WIDE);
  const mid = layoutDesk(pool, seed, MID);

  const pick = (id: Filter) => setFilter(id);

  const surfaceStyle = {
    "--h-wide": `${wide.height}px`,
    "--h-mid": `${mid.height}px`,
  } as CSSProperties;

  return (
    <section id="desk" className={styles.section} aria-labelledby="desk-title">
      <div className={styles.head}>
        <h2 id="desk-title" className={styles.heading}>
          The desk
        </h2>
        <button type="button" className={styles.shuffle} onClick={() => setSeed((s) => s + 1)}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
          </svg>
          Shuffle
        </button>
      </div>

      <FilterChips chips={chips} active={filter} onPick={pick} />

      <div className={styles.surface} style={surfaceStyle}>
        {wide.cards.map((card, i) => {
          const midCard = mid.cards[i];
          const cardStyle = {
            "--x-wide": card.x,
            "--y-wide": card.y,
            "--x-mid": midCard?.x ?? card.x,
            "--y-mid": midCard?.y ?? card.y,
            "--r": card.rotate,
          } as CSSProperties;
          return (
            <StickerCard
              key={card.project.id}
              project={card.project}
              fill={card.fill}
              className={styles.card}
              style={cardStyle}
            />
          );
        })}
      </div>

      <p className={styles.note} aria-live="polite">
        {deskNote(filter, pool.length, wide.hidden)}
      </p>
    </section>
  );
}
