// Collaborator display rules from docs/design/spec.md §6.

export interface Collaborator {
  name: string;
  role?: string;
  url?: string;
  handle?: string;
}

/** "[Friend A]" → "FA". Strips brackets, first letter of up to two words, uppercase. */
export function initials(name: string): string {
  return name
    .replace(/[[\]]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0] ?? "")
    .join("")
    .toUpperCase();
}

/** "A", "A and B", or "A +2" for three or more. */
export function withText(collaborators: Collaborator[]): string {
  const names = collaborators.map((c) => c.name);
  if (names.length === 0) return "";
  if (names.length === 1) return names[0] ?? "";
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names[0]} +${names.length - 1}`;
}

/** Avatar fills rotate blue/white, white/ink, ink/white. */
export const AVATAR_FILLS = ["blue", "white", "ink"] as const;
export type Fill = (typeof AVATAR_FILLS)[number];

export function avatarFill(index: number): Fill {
  return AVATAR_FILLS[index % AVATAR_FILLS.length] ?? "blue";
}
