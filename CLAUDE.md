# jamescooks.dev

James Cooks's personal portfolio. A software developer in Pretoria, South Africa, showing side projects (his day-job work is confidential). The site should feel like an Awwwards-level "sticker desk", not a template portfolio: no headshot hero, no blog.

## Source of truth

- `docs/design/spec.md`: the full build spec (tokens, components, behaviour, motion, accessibility). Read it before building any UI.
- `docs/design/tokens.css`: colours, fonts, radii, shadows. Use these variables; never hard-code a hex.
- `docs/design/mockups/*.dc.html`: the approved mockups. They are **visual reference only**, written in a design-canvas format (`<x-dc>`, `<sc-for>`, `<sc-if>`, `{{holes}}`, `class Component extends DCLogic`). Read them for layout, sizes, copy and colours. Do not copy that syntax or runtime into the site.
- `docs/design/screenshots/`: PNG exports of each mockup, if present. Match them.
- `content/projects/*.md`: one file per project. The homepage desk, filters, drawer and case-study pages are all generated from these.

## Stack

- Astro (static output) with TypeScript, strict mode.
- React islands only where there is interaction: the desk (shuffle and filters), the drawer, the first-visit loader.
- Motion for animation; Astro view transitions for page-to-page transitions.
- Plain CSS with the custom properties in `tokens.css` (CSS modules or scoped `<style>` in Astro components). No Tailwind unless James asks.
- Content collections with a Zod schema for projects (see spec).
- Hosting: Vercel. Domain `jamescooks.dev` on Cloudflare. Individual projects may later live on subdomains (`neo.jamescooks.dev`).
- Fonts: Bricolage Grotesque (display and body) and DM Mono (labels, numbers), self-hosted with `@fontsource` packages, not loaded from Google at runtime.

## Conventions

- Mobile first. Everything must work at 360 px wide.
- Every animation has a `prefers-reduced-motion: reduce` fallback (static, no movement).
- Real elements: `<a href>` for navigation, `<button>` for actions, `aria-pressed` on filter chips, `aria-expanded` on the drawer toggle. Visible focus styles.
- Text contrast at least 4.5:1. White text only on ink or blue backgrounds.
- No placeholder copy in shipped pages: unknown facts stay as `[BRACKETED]` in content files until James fills them in.
- Keep components small and named after what they are: `Desk`, `StickerCard`, `FilterChips`, `Drawer`, `CollaboratorAvatars`, `Badge`, `FirstVisitLoader`.

## Workflow

- Work in the milestone order in `docs/design/spec.md` § Build order. Finish and deploy each milestone before starting the next.
- CI from day one: GitHub Actions running `astro check`, lint, build and a Lighthouse CI run on every pull request.
- Small, focused commits.
