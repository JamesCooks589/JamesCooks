// Tokens and fonts for files drawn at build time (the CV PDF and link preview images), which
// can't read CSS variables or web fonts.
import { readFileSync } from "node:fs";
import { join } from "node:path";

const tokensCss = readFileSync(join(process.cwd(), "docs/design/tokens.css"), "utf8");

/** The value of a colour token: token("--ink") → "#0E0E0E". Fails the build if it's missing. */
export function token(name: `--${string}`): string {
  const value = new RegExp(`${name}:\\s*(#[0-9A-Fa-f]{3,8});`).exec(tokensCss)?.[1];
  if (!value) throw new Error(`No colour token ${name} in docs/design/tokens.css`);
  return value;
}

const fontFile = (pkg: string, file: string) =>
  join(process.cwd(), "node_modules", "@fontsource", pkg, "files", file);

export const bricolage = (weight: 400 | 600 | 800) =>
  fontFile("bricolage-grotesque", `bricolage-grotesque-latin-${weight}-normal.woff`);

export const dmMono = fontFile("dm-mono", "dm-mono-latin-400-normal.woff");
