import type { CSSProperties } from "react";
import { deskNote, layoutDesk, poolFor, type CardProject, type Filter } from "../lib/desk";
import styles from "./Desk.module.css";
import StickerCard from "./StickerCard";

interface Props {
  projects: CardProject[];
  filter?: Filter;
  seed?: number;
}

// Two scatter layouts: 4 columns on wide desks, 3 on mid-width ones (cards would overlap at 4).
// Below 760px the cards stack instead (see Desk.module.css).
const WIDE = { cols: 4, row: 330 };
const MID = { cols: 3, row: 360 };

/**
 * The desk of sticker cards. Static for now (milestone 3); shuffle and filters arrive in
 * milestone 5, when this becomes a hydrated island.
 */
export default function Desk({ projects, filter = "featured", seed = 1 }: Props) {
  const pool = poolFor(projects, filter);
  const wide = layoutDesk(pool, seed, WIDE);
  const mid = layoutDesk(pool, seed, MID);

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
      </div>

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

      <p className={styles.note}>{deskNote(filter, pool.length, wide.hidden)}</p>
    </section>
  );
}
