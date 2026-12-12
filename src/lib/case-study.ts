// Turns a project's rendered Markdown into the case-study layout (docs/design/spec.md §5).
//
// Conventions, so project files stay plain Markdown:
// - Every `##` heading starts a section, laid out heading-left, text-right.
// - A section that opens with an ordered list whose items start with **bold** becomes sticker "steps".
// - A section that opens with a bullet list whose items start with **bold** becomes the "journey"
//   strip. The last stage is highlighted as the current/best one; an item whose bold label ends
//   in "for comparison" gets the comparison style.
// - Text after either kind of list becomes a note underneath it.
// - "What I learned" and "What's next" are pulled out into the two closing panels.
//
// [BRACKETED] placeholders are highlighted in dev and removed in production builds; a section
// left with no text is dropped.
import { parse, type HTMLElement } from "node-html-parser";

export type PlaceholderMode = "mark" | "strip";

/** Highlight placeholders in dev, remove them in production. */
export const placeholderMode: PlaceholderMode = import.meta.env.DEV ? "mark" : "strip";

const PLACEHOLDER = /\[[^\]<>]+\]/g;

export interface StepItem {
  n: string;
  title: string;
  html: string;
}

export interface JourneyItem {
  label: string;
  title: string;
  html: string;
  variant: "stage" | "current" | "comparison";
}

export type Section =
  | { kind: "prose"; id: string; heading: string; html: string }
  | { kind: "steps"; id: string; heading: string; items: StepItem[]; note?: string }
  | { kind: "journey"; id: string; heading: string; items: JourneyItem[]; note?: string };

export interface CaseBody {
  sections: Section[];
  learned?: string;
  next?: string;
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Apply the placeholder mode to an HTML fragment. */
export function applyPlaceholders(html: string, mode: PlaceholderMode = placeholderMode): string {
  if (mode === "mark") return html.replace(PLACEHOLDER, (m) => `<mark class="todo">${m}</mark>`);
  return html
    .replace(/\s*\[[^\]<>]+\]/g, "")
    .replace(/<(p|li)>\s*<\/\1>/g, "")
    .trim();
}

/** Plain text → HTML with the placeholder mode applied, or null if nothing is left. */
export function textHtml(
  text: string | undefined,
  mode: PlaceholderMode = placeholderMode,
): string | null {
  if (!text) return null;
  const html = applyPlaceholders(escapeHtml(text), mode);
  return hasText(html) ? html : null;
}

export function hasText(html: string): boolean {
  return parse(html).text.trim().length > 0;
}

const isLearned = (h: string) => /^what i learned$/i.test(h.trim());
const isNext = (h: string) => /^what['’]s next$/i.test(h.trim());

/** List items that each open with <strong>, or null if the list doesn't follow that pattern. */
function boldLedItems(list: HTMLElement): { title: string; rest: string }[] | null {
  const items = list.childNodes.filter(
    (n): n is HTMLElement => (n as HTMLElement).tagName === "LI",
  );
  if (items.length === 0) return null;
  const out: { title: string; rest: string }[] = [];
  for (const li of items) {
    const first = li.childNodes.find((n) => n.text.trim() !== "") as HTMLElement | undefined;
    if (!first || first.tagName !== "STRONG") return null;
    const title = first.text.trim().replace(/[.:]$/, "");
    const rest = li.innerHTML.replace(first.outerHTML, "").trim();
    out.push({ title, rest });
  }
  return out;
}

export function buildCaseBody(
  renderedHtml: string,
  mode: PlaceholderMode = placeholderMode,
): CaseBody {
  const root = parse(renderedHtml);
  const raw: { id: string; heading: string; nodes: HTMLElement[] }[] = [];

  for (const node of root.childNodes) {
    const el = node as HTMLElement;
    if (el.tagName === "H2") {
      raw.push({ id: el.getAttribute("id") ?? "", heading: el.text.trim(), nodes: [] });
    } else if (el.tagName) {
      if (raw.length === 0) raw.push({ id: "intro", heading: "", nodes: [] });
      raw[raw.length - 1]?.nodes.push(el);
    }
  }

  const body: CaseBody = { sections: [] };

  for (const { id, heading, nodes } of raw) {
    const html = applyPlaceholders(nodes.map((n) => n.outerHTML).join("\n"), mode);

    if (isLearned(heading) || isNext(heading)) {
      if (hasText(html)) body[isLearned(heading) ? "learned" : "next"] = html;
      continue;
    }

    const [list, ...rest] = nodes;
    const items = list && (list.tagName === "OL" || list.tagName === "UL") && boldLedItems(list);
    const noteHtml = applyPlaceholders(rest.map((n) => n.outerHTML).join("\n"), mode);
    const note = hasText(noteHtml) ? noteHtml : undefined;

    if (list?.tagName === "OL" && items) {
      body.sections.push({
        kind: "steps",
        id,
        heading,
        items: items.map((it, i) => ({
          n: String(i + 1).padStart(2, "0"),
          title: it.title,
          html: applyPlaceholders(it.rest, mode),
        })),
        note,
      });
      continue;
    }

    if (list?.tagName === "UL" && items) {
      let stage = 0;
      const journey = items.map((it): JourneyItem => {
        const comparison = /,?\s*for comparison$/i.test(it.title);
        return {
          label: comparison ? "For comparison" : `Stage ${++stage}`,
          title: comparison ? it.title.replace(/,?\s*for comparison$/i, "") : it.title,
          html: applyPlaceholders(it.rest, mode),
          variant: comparison ? "comparison" : "stage",
        };
      });
      const current = journey.findLast((j) => j.variant === "stage");
      if (current) current.variant = "current";
      body.sections.push({ kind: "journey", id, heading, items: journey, note });
      continue;
    }

    if (hasText(html)) body.sections.push({ kind: "prose", id, heading, html });
  }

  return body;
}
