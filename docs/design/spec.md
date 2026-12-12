# jamescooks.dev: build spec

This is the spec for the approved design ("D · Sticker desk, editorial colours"). Mockup sources are in `mockups/`, and PNG exports, when added, are in `screenshots/`. Tokens are in `tokens.css`.

**The idea:** side projects are stickers on a desk. Off-white paper, black ink, one electric blue accent. Chunky rounded cards with a 2 px black border and a hard offset shadow (no blur), slightly tilted. Big tight Bricolage Grotesque headlines, with DM Mono for labels and numbers.

---

## 1. Pages

| Route | Mockup | Notes |
|---|---|---|
| `/` | `home.dc.html` | Hero, desk, drawer, about, footer |
| `/work/[slug]` | `case-study.dc.html` | One per project file, generated from content |
| `/cv` | none | CV page plus a PDF download, both generated from `src/data/cv.ts` (§5a) |
| `/404` | none | A lone tilted blue sticker on an empty desk: "Lost card" |
| `/sitemap.xml`, `/og/*.png` | none | Generated at build: the sitemap, and a 1200 × 630 link preview image per page (`src/lib/og.tsx`) |

---

## 2. Content model

One Markdown file per project in `content/projects/`. Frontmatter is validated with Zod (`src/content/config.ts`):

```ts
const collaborator = z.object({
  name: z.string(),
  role: z.string().optional(),          // "Recorded training rounds"
  url: z.string().url().optional(),     // GitHub, LinkedIn, personal site
  handle: z.string().optional(),        // "@friend"
});

const project = z.object({
  title: z.string(),
  accent: z.string().optional(),        // part of the title shown in blue on the case study ("Mind")
  order: z.number(),                    // shown as 01, 02 … and sorts the drawer
  category: z.enum(["ML", "Tools", "Bots", "Web", "Data"]),
  status: z.enum(["live", "wip", "soon", "idea"]),
  featured: z.boolean().default(false), // featured projects are the default desk
  pitch: z.string(),                    // one line, used on cards and in the drawer
  summary: z.string().optional(),       // longer case-study hero line; falls back to pitch
  stack: z.array(z.string()).default([]),
  role: z.string().optional(),          // "Solo build: design, model and front end"
  format: z.string().optional(),        // free text for the facts row
  links: z.object({ live: z.string().url().optional(), code: z.string().url().optional() }).default({}),
  collaborators: z.array(collaborator).default([]),
  cover: z.string().optional(),         // image or video for the case-study media slot
  coverAlt: z.string().optional(),      // what the cover shows, for screen readers
});
```

The Markdown body is the case study, written as plain Markdown (`src/lib/case-study.ts` turns it into the layout):

- Each `##` heading starts a section (heading left, text right).
- A section that opens with an ordered list whose items start with **bold** becomes the sticker **steps**.
- A section that opens with a bullet list whose items start with **bold** becomes the **journey** strip. The last stage is highlighted as current/best; an item whose bold label ends in "for comparison" gets the comparison style. Text after either kind of list becomes a note underneath it.
- "What I learned" and "What's next" become the two closing panels.
- `[BRACKETED]` placeholders are highlighted in dev and removed from production builds; a section left empty is dropped, and so are empty facts and stack items.

Adding a project means adding one file. Nothing else should need editing.

---

## 3. Shared pieces

### Header
- `jc.` wordmark (22 px, 800) on the left.
- Pills on the right: **Work**, **About** (2 px ink outline) and **Say hi** (solid blue, white text). Every pill is at least 44 px tall, and the radius is a full pill.
- On a case study, the left side becomes **← Back to the desk** (an outline pill), the wordmark moves to the centre, and only **Say hi** stays on the right (it opens an email, since case studies have no footer).

### Sticker card (`StickerCard`)
- 260 px wide on the desk. 20 px padding, `--radius-card`, `--border`, `--shadow-sticker`.
- Fills rotate through **white/ink text**, **ink/white text** and **blue/white text**, chosen by position, not by project.
- Contents, top to bottom, with a 12 px gap:
  1. A mono row: `01 · ML` on the left and a status pill on the right (1.5 px currentColor border).
  2. The title: 34 px, 800, line-height .95.
  3. The pitch: 16 px, 500, line-height 1.4.
  4. Collaborators, if any (see §6).
  5. `Read the build log →` in mono 13 px.
- The whole card is one `<a>` linking to `/work/[slug]`.
- Hover (pointer devices only): lift 4 px, rotate toward 0°, and grow the shadow to 9 px. Use `--ease-out`, 200 ms.

### Badge (`Badge`)
- A blue circle with a 2 px ink border and a hard shadow. White `jc.` in the centre.
- A ring of DM Mono uppercase text (an SVG `textPath`) reading "Building stuff since 2018 · jc ·" (`badgeRing` in `src/data/site.ts`), rotating once every 8 s.
- Used in the hero, in the first-visit loader (112 px, top-right), as the favicon (static, "jc." only: the ring text is unreadable that small) and on the social preview image.

---

## 4. Home (`/`)

### Hero
- h1 across three lines: "Hi, I'm James. / I make things / that **move.**", with "move." in blue. Size `--hero-size`, line-height .86, tracking -0.05em.
- Intro paragraph, max 560 px wide, 22 px: "Software developer in Pretoria. These are my side projects. Shuffle the desk, filter it, or open the drawer for everything."
- The rotating `jc.` badge (§3) at the bottom right of the hero, 190 px (150 px below 1100 px). It replaces the mockup's plain blue sticker. Hide it below 760 px.

### Desk (`Desk` island)
- Heading "The desk", with a **Shuffle** button on the right (solid ink pill, shuffle icon).
- **Filter chips** (`FilterChips`): Featured · ML · Tools · Bots · Web · Data. Each chip shows its count in mono. The active chip is solid ink with white text; the others are an ink outline. Use `aria-pressed`, and keep a `role="group"` with a label around them.
- **Desk surface:** `--desk` background, a 2 px ink inner outline, `--radius-panel`. The height is calculated from the content (below).
- **What's shown:** for "Featured", every featured project; for a category, that category's projects. Never more than **8** cards. If more are hidden, a mono line under the desk says "N more in this category are in the drawer below."

**Layout algorithm** (calculated positions, so it scales to any number of projects):

```ts
const COLS = 4, ROW = 330, MAX = 8;
// rnd(n): a deterministic hash of n into the range 0..1, e.g. fract(sin(n * 12.9898 + 78.233) * 43758.5453)
const shown = pool.slice(0, MAX);
const order = shuffleBy(shown, (i) => rnd(seed * 31 + i));        // a new order every shuffle
order.forEach((p, i) => {
  const col = i % COLS, row = Math.floor(i / COLS), j = seed * 97 + i * 7;
  p.x = `${col * 25 + 0.5 + rnd(j) * 2.5}%`;                     // left
  p.y = `${36 + row * ROW + rnd(j + 1) * 28}px`;                 // top
  p.rotate = `${rnd(j + 2) * 12 - 6}deg`;                        // between -6° and +6°
  p.fill = FILLS[(i + seed) % 3];
});
deskHeight = Math.max(1, Math.ceil(order.length / COLS)) * ROW + 60;
```

- **Shuffle** increments `seed`. Cards animate `left`, `top` and `rotate` over `--dur-card` with `--ease-out`, and the desk height animates too. Use Motion's `layout` animations, or FLIP, rather than CSS `left`/`top` transitions, if performance needs it.
- **Changing filters:** cards that leave fly off and fade (translate about 120 px up and to the right, 250 ms), then the new set lands with the "slap" from the loader, staggered 40 ms.
- **Below 760 px:** no absolute positioning. Cards stack in one column at full width with no rotation, and shuffle only reorders them.

### Drawer (`Drawer` island)
- A white panel with a 2 px ink border and `--radius-panel`.
- **Toggle bar:** a full-width ink `<button>`, 88 px tall, reading "The drawer **(20)**" with the count in `--blue-on-ink`, and "Open ↓" / "Close ↑" on the right. Use `aria-expanded`. It starts **closed** on the live site.
- **Header row:** mono labels for No. · Project · What it is · Type · With · Status.
- **Rows:** every project, sorted by `order`, each row a link to the case study. The grid is `56px 1fr 1.3fr 110px 150px 100px`. Rows matching the active filter get a `--blue-tint` background.
- **"With" column:** a collaborator avatar stack plus a count, or "Solo" in mono.
- **Below 760 px:** only No. · Project · Type.
- Opening and closing animates height with Motion; for reduced motion it changes instantly.

### About
- Two columns. On the left, the h2 "Hey, this is where my side projects live." over a 21 px paragraph. On the right, a tilted photo sticker of James (`src/assets/james.jpg`): white edge, ink outline, hard blue shadow, straightens on hover. Stacked on mobile. Keep the tone casual.

### Footer
- A blue panel (`--radius-panel`, as in the mockup) with 40 px padding. "Got a weird idea?" in 72 px, white. On the right, links in mono: email, GitHub, LinkedIn, CV (`/cv`). Contact details live in `src/data/site.ts`.

---

## 5. Case study (`/work/[slug]`)

Top to bottom, with `--section-gap` between sections:

1. **Hero:** two columns. On the left, chips (`02`, category, status label such as "In progress"; the status chip is solid ink), the title at `--case-title-size` (scaled down further so its longest word fits the column; `accent` in blue), and the `summary` (or pitch) at 26 px. On the right, a 340 px ink sticker rotated 4° with a **blue** hard shadow, showing a project-specific illustration. For MimeMind that's a stick-figure pose with blue keypoint dots, plus "Round 2 / 5" and "Guessing…". Projects without their own illustration show their number, big, in `--blue-on-ink`.
2. **Facts row:** a 2 px ink rule above, then 4 columns: Role · Stack · Format · Links (Play it ↗ in solid ink, Code as an outline).
3. **Media slot** (left out when there's no `cover`): a path under `public/`, 16:9, `--radius-panel`, 2 px border. Video plays muted on loop while on screen, with a Pause/Play button; under reduced motion the poster (same path, `.jpg`) shows until Play is pressed. `coverAlt` describes it for screen readers.
4. **Body:** each Markdown `##` section uses a two-column layout (heading left, text right, 21 px / 1.55). Two special blocks:
   - **Steps:** four sticker cards in a row, alternating fills, each rotated between -2° and +2°. Each has a number, a title (28 px) and a short line.
   - **Journey:** a horizontal strip inside one bordered white panel, with segments split by 2 px ink rules. The current or best stage is filled blue. A "for comparison" stage uses the paper background.
5. **Built with:** the h2 "Built with" and an "N collaborators" label in mono, then a 4-column grid of collaborator cards (see §6). Leave it out if the project has none.
6. **What I learned / What's next:** two panels, one white and one ink.
7. **Next project band:** full-bleed blue. "Next on the desk · 03" in mono, then the next project's title at 120 px with →, and its pitch on the right. It links to the next project by `order`, wrapping around at the end.

---

## 5a. CV (`/cv`)

- All content lives in `src/data/cv.ts`. The page and `/james-cooks-cv.pdf` are both built from it, so they always match.
- The page uses the case-study style: case-study header, chips, big title, a tilted ink "at a glance" sticker, then heading-left sections. Skills are the exception: a full-width `--desk` surface with one tilted sticker per group (`SkillStickers`).
- The PDF (`src/lib/cv-pdf.tsx`, rendered at build time) is plainer on purpose: A4, one column, standard headings and selectable text, so recruiter systems can read it.
- It's public: no phone number, no visa or relocation details, and some clients are deliberately unnamed.

---

## 6. Collaborators

- Data: `collaborators: [{ name, role?, url?, handle? }]` on each project.
- **Initials:** strip brackets, take the first letter of up to two words, and uppercase them.
- **Avatar fills** rotate blue/white, white/ink, ink/white, each with a 2 px ink border.
- **On cards:** 28 px avatars overlapping by -8 px, then "with A", "with A and B", or "with A +2" for three or more, in mono 12 px.
- **In the drawer:** the same avatar stack plus the count, or "Solo".
- **On the case study:** a card per person, with a 52 px avatar, name (20 px, 800), role, and "handle ↗" linking to `url`.
- Later, if real photos are wanted, `avatar` can be added to the schema, and the initials become the fallback.

---

## 7. Motion

All timings come from the mockups. Every animation is replaced by a static state under `prefers-reduced-motion: reduce`.

### First-visit loader (`loader-first-visit.dc.html`)
- A full-screen paper background. Three sticker cards (Project Neo, MimeMind, StreamSwipe, or the first three featured projects) slap down in the centre, rotated -7°, 5° and -2°.
- **Slap keyframes, on a 3.2 s cycle:** start at `translate(60px,-260px) scale(1.25)` with opacity 0; at 12%, `translate(0,10px) scale(.97)`; at 17%, rest; hold until 80%; at 92%, exit to `translate(420px,-80px)` with opacity 0. Delays are 0, 0.3 s and 0.6 s.
- **Counter:** bottom-left, "000%" to "100%" at 120 px, weight 800, tabular numbers, with the % in blue. Above it, the mono label "Setting up the desk". The easing is `pct = (t / 2.6s) ^ 0.7`.
- **Badge:** 112 px, top-right, ring rotating.
- **On the live site:**
  - Show it only on the first visit, using a `localStorage` flag.
  - Never hold the page past load: if the page is ready in under about 800 ms, jump the counter to 100% and play a single slap.
  - Hand off using the page transition below.

### Page transition (`loader-page-transition.dc.html`)
- A blue panel covering the viewport, with three mini stickers hopping (0.9 s, staggered 150 ms) and "jc." at 88 px.
- The panel slides up off-screen with `--ease-in-out` over about 900 ms.
- The new page's h1 lines rise in from an `overflow: hidden` mask (`translateY(110%)` to `0`), staggered 120 ms.
- Implement it with Astro view transitions: the panel covers the screen on leave and reveals the page on enter.

### Small loaders (`loaders-small.dc.html`)
- **Button busy:** three 10×13 px mini cards hopping 6 px (0.8 s, staggered 120 ms), used when a button is waiting. Set `aria-busy="true"` on the button.
- **Desk busy:** three stacked cards fanning out and back (1.1 s).
- **Skeleton card and skeleton drawer rows:** grey bars with a shimmer sweep (1.3 s linear). The card skeleton keeps the tilt and the hard shadow.

---

## 8. Responsive and accessibility

- **Breakpoint at 760 px:** below it, the desk stacks, drawer columns are dropped, two- and four-column grids become one column, and the hero badge is hidden. Hero type follows the `clamp()` tokens.
- **Focus:** a 3 px blue outline with a 3 px offset on every interactive element.
- Decorative SVGs get `aria-hidden="true"`. Illustrations get `role="img"` and an `aria-label`.
- The loader sets `role="status"` with an `aria-label` of "Loading", and the rest of the page must not be focusable while it's showing.
- **Lighthouse targets:** Performance 95+, Accessibility 100, Best Practices 100, SEO 100.

---

## 9. Build order

1. **Skeleton and pipeline.** Astro, TypeScript, the tokens and self-hosted fonts, a Vercel deploy on jamescooks.dev, and GitHub Actions (check, lint, build, Lighthouse CI).
2. **Content.** The collection schema and the six project files in `content/projects/`.
3. **Static homepage.** Header, hero, desk as a plain responsive grid, drawer, about and footer, working at 360 px.
4. **Case-study template**, driven by the Markdown body, including Built with and the next-project band.
5. **Desk interaction.** Filters, the layout algorithm, shuffle, the card limit and the drawer toggle, as React islands.
6. **Motion.** Card hover, filter and shuffle transitions, the first-visit loader, the page transition, the small loaders, and reduced-motion fallbacks for all of them.
7. **Polish.** Favicon (the badge), an OG image (the badge on paper with "James Cooks"), meta and SEO, analytics, an accessibility pass and a performance pass.

## 10. Open items (James to fill in)

- The space project's real name ("Space project" is a stand-in) and a sharper pitch.
- Real names, roles and links for collaborators. The `[Friend A]` entries are placeholders.
