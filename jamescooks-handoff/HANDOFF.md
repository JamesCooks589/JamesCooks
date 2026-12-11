# How to use this pack with Claude Code

## 1. Put it in your repo

Copy everything into an empty folder (your new repo root):

```
CLAUDE.md                      ← Claude Code reads this automatically every session
content/projects/*.md          ← your 6 projects (fill in the [BRACKETS])
docs/design/spec.md            ← the full build spec
docs/design/tokens.css         ← colours, fonts, shadows, motion
docs/design/mockups/*.dc.html  ← approved mockups (visual reference)
docs/design/screenshots/       ← put PNG exports here (step 2)
```

You can delete this HANDOFF.md once you're set up.

## 2. Add screenshots (worth the two minutes)

Claude Code reads images, and screenshots are the most reliable way for it to match the look. On the design canvas, use **Export artboard** on each of these and save them as PNGs into `docs/design/screenshots/`:

- `D · Sticker desk, editorial colours` → `home.png`
- `D · Case study (MimeMind)` → `case-study.png`
- `Loader 5 · Sticker stack + badge` → `loader-first-visit.png`
- `Loader 3 · Page reveal` → `loader-page-transition.png`
- `Loader 4 · Small loaders` → `loaders-small.png`

A phone-width screenshot of the home page helps too (`home-mobile.png`).

## 3. First prompts, one milestone at a time

Start each milestone in a fresh chat or after `/clear`, so the context stays focused.

**Milestone 1, skeleton:**
> Read CLAUDE.md and docs/design/spec.md. Do milestone 1 of the build order: scaffold Astro with TypeScript strict, wire up tokens.css and self-hosted Bricolage Grotesque + DM Mono, add a GitHub Actions workflow (astro check, lint, build, Lighthouse CI) and a minimal page that uses the tokens. Plan first, then build.

**Milestone 2, content:**
> Do milestone 2: the projects content collection with the Zod schema from spec §2, loading the files in content/projects. Add a temporary page that lists them so I can check the data.

**Milestone 3, static homepage:**
> Do milestone 3: build the static homepage from spec §3–4, matching docs/design/screenshots/home.png and mockups/home.dc.html. Desk as a plain grid for now, drawer closed by default. Must work at 360px.

…and so on through the spec's build order. After each milestone, run the dev server, look at it next to the screenshot, and tell Claude Code what's off.

## Tips

- Use plan mode (Shift+Tab) for each milestone so you can approve the plan before it writes code.
- When something looks wrong, paste a screenshot of your build next to the mockup screenshot: "match this".
- If you change the design later, update spec.md and tokens.css first, then ask Claude Code to bring the code in line.
