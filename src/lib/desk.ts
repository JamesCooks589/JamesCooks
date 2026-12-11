// Desk layout from docs/design/spec.md §4. Pure functions, shared by the static render and,
// from milestone 5, the interactive island.
import type { Collaborator, Fill } from "./collaborators";

/** The serialisable slice of a project that cards and drawer rows need. */
export interface CardProject {
  id: string;
  href: string;
  /** "01", "02" … */
  n: string;
  order: number;
  title: string;
  category: string;
  status: string;
  featured: boolean;
  pitch: string;
  collaborators: Collaborator[];
}

export interface PlacedCard {
  project: CardProject;
  /** CSS left, e.g. "26.2%" */
  x: string;
  /** CSS top, e.g. "52px" */
  y: string;
  /** CSS rotate, e.g. "-3.4deg" */
  rotate: string;
  fill: Fill;
}

export const MAX_CARDS = 8;
/** Card fills by position: white/ink text, ink/white text, blue/white text. */
export const CARD_FILLS = ["white", "ink", "blue"] as const satisfies readonly Fill[];

/** Deterministic hash of n into 0..1. */
export function rnd(n: number): number {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export type Filter = "featured" | (string & {});

/** The projects a filter puts on the desk, before the card limit. */
export function poolFor(projects: CardProject[], filter: Filter): CardProject[] {
  return projects.filter((p) => (filter === "featured" ? p.featured : p.category === filter));
}

export interface LayoutOptions {
  cols: number;
  /** Row height in px. */
  row: number;
}

export interface DeskLayout {
  cards: PlacedCard[];
  /** Desk height in px. */
  height: number;
  /** How many matching projects didn't fit under the card limit. */
  hidden: number;
}

export function layoutDesk(
  pool: CardProject[],
  seed: number,
  { cols, row }: LayoutOptions,
): DeskLayout {
  const shown = pool.slice(0, MAX_CARDS);
  const ordered = shown
    .map((p, i) => ({ p, k: rnd(seed * 31 + i) }))
    .sort((a, b) => a.k - b.k)
    .map((o) => o.p);

  const colWidth = 100 / cols;
  const cards = ordered.map((project, i): PlacedCard => {
    const col = i % cols;
    const r = Math.floor(i / cols);
    const j = seed * 97 + i * 7;
    return {
      project,
      x: `${(col * colWidth + 0.5 + rnd(j) * 2.5).toFixed(1)}%`,
      y: `${Math.round(36 + r * row + rnd(j + 1) * 28)}px`,
      rotate: `${(rnd(j + 2) * 12 - 6).toFixed(1)}deg`,
      fill: CARD_FILLS[(i + seed) % CARD_FILLS.length] ?? "white",
    };
  });

  return {
    cards,
    height: Math.max(1, Math.ceil(ordered.length / cols)) * row + 60,
    hidden: pool.length - shown.length,
  };
}

export function deskNote(filter: Filter, poolSize: number, hidden: number): string {
  if (hidden > 0) return `${hidden} more in this category are in the drawer below.`;
  if (filter === "featured") return "Hand-picked. Everything else lives in the drawer.";
  return `Showing all ${poolSize} in ${filter}.`;
}
