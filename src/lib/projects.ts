import { getCollection, type CollectionEntry } from "astro:content";
import type { CardProject } from "./desk";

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

const STATUS_LABELS: Record<Project["data"]["status"], string> = {
  live: "Live",
  wip: "In progress",
  soon: "Coming soon",
  idea: "Idea",
};

/** "wip" → "In progress" (case-study chip). Cards and the drawer show the short form. */
export function statusLabel(status: Project["data"]["status"]): string {
  return STATUS_LABELS[status];
}

/** The project after this one by order, wrapping round to the first. */
export function nextProject(projects: Project[], current: Project): Project | undefined {
  if (projects.length < 2) return undefined;
  const i = projects.findIndex((p) => p.id === current.id);
  return projects[(i + 1) % projects.length];
}

/** The case-study URL for a project. */
export function projectHref(project: Project): string {
  return `/work/${project.id}`;
}

/** The plain-data version of a project used by cards and the drawer (safe to pass to islands). */
export function toCardProject(project: Project): CardProject {
  const d = project.data;
  return {
    id: project.id,
    href: projectHref(project),
    n: formatOrder(d.order),
    order: d.order,
    title: d.title,
    category: d.category,
    status: d.status,
    featured: d.featured,
    pitch: d.pitch,
    collaborators: d.collaborators,
  };
}

/** "[Space project]" → "Space project": unfilled titles read cleanly in tabs and link previews. */
export function plainTitle(title: string): string {
  return title.replace(/[[\]]/g, "");
}
