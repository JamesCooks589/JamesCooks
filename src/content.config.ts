import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Schema from docs/design/spec.md §2. Project files live in content/projects/ at the repo root.

export const CATEGORIES = ["ML", "Tools", "Bots", "Web", "Data"] as const;
export const STATUSES = ["live", "wip", "soon", "idea"] as const;

const collaborator = z.object({
  name: z.string(),
  role: z.string().optional(), // "Recorded training rounds"
  url: z.url().optional(), // GitHub, LinkedIn, personal site
  handle: z.string().optional(), // "@friend"
});

const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./content/projects" }),
  schema: z.object({
    title: z.string(),
    accent: z.string().optional(), // part of the title shown in blue on the case study, e.g. "Mind"
    order: z.number().int().positive(), // shown as 01, 02 … and sorts the drawer
    category: z.enum(CATEGORIES),
    status: z.enum(STATUSES),
    featured: z.boolean().default(false), // featured projects are the default desk
    pitch: z.string(), // one line, used on cards and in the drawer
    summary: z.string().optional(), // longer line for the case-study hero; falls back to pitch
    stack: z.array(z.string()).default([]),
    role: z.string().optional(), // "Solo build: design, model and front end"
    format: z.string().optional(), // free text for the facts row
    links: z
      .object({
        live: z.url().optional(),
        code: z.url().optional(),
      })
      .default({}),
    collaborators: z.array(collaborator).default([]),
    cover: z.string().optional(), // image or video for the case-study media slot
  }),
});

export const collections = { projects };
