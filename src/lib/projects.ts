import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

/** All projects sorted by `order`. Fails the build if two projects share an order number. */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection("projects");
  projects.sort((a, b) => a.data.order - b.data.order);

  const seen = new Map<number, string>();
  for (const p of projects) {
    const clash = seen.get(p.data.order);
    if (clash) {
      throw new Error(
        `Projects "${clash}" and "${p.id}" both have order ${p.data.order}. Each order must be unique.`,
      );
    }
    seen.set(p.data.order, p.id);
  }

  return projects;
}

/** 1 → "01" */
export function formatOrder(order: number): string {
  return String(order).padStart(2, "0");
}

/** The case-study URL for a project. */
export function projectHref(project: Project): string {
  return `/work/${project.id}`;
}

/** Unfilled [BRACKETED] placeholders in a piece of text. Markdown links like [text](url) don't count. */
export function findPlaceholders(text: string | undefined): string[] {
  return text?.match(/\[[^\]]+\](?!\()/g) ?? [];
}
