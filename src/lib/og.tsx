// Link preview images (1200 × 630), drawn at build time so they always match the content.
import { readFileSync } from "node:fs";
import type { ReactNode } from "react";
import satori from "satori";
import sharp from "sharp";
import { site } from "../data/site";
import { bricolage, dmMono, token } from "./build-assets";

const WIDTH = 1200;
const HEIGHT = 630;

const PAPER = token("--paper");
const DESK = token("--desk");
const WHITE = token("--white");
const INK = token("--ink");
const BLUE = token("--blue");

const WHITE_FILL = { background: WHITE, color: INK, shadow: INK };
const FILLS = [
  WHITE_FILL,
  { background: INK, color: WHITE, shadow: BLUE },
  { background: BLUE, color: WHITE, shadow: INK },
];

const fonts = [
  { name: "Bricolage", data: readFileSync(bricolage(600)), weight: 600 as const },
  { name: "Bricolage", data: readFileSync(bricolage(800)), weight: 800 as const },
  { name: "DM Mono", data: readFileSync(dmMono), weight: 400 as const },
];

/** A static jc. badge. Same proportions as Badge.astro, with each ring letter placed by hand. */
function Badge({ size }: { size: number }) {
  const unit = size / 112;
  const letters = [...site.badgeRing.toUpperCase()];
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        borderRadius: size,
        border: `4px solid ${INK}`,
        background: BLUE,
        color: WHITE,
        boxShadow: `8px 8px 0 ${INK}`,
      }}
    >
      {letters.map((letter, i) => {
        const angle = (i / (letters.length + 1)) * 360 - 90;
        const box = 12 * unit;
        const rad = ((angle - 90) * Math.PI) / 180;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: box,
              height: box,
              left: size / 2 - 4 + Math.cos(rad) * 44 * unit - box / 2,
              top: size / 2 - 4 + Math.sin(rad) * 44 * unit - box / 2,
              transform: `rotate(${angle}deg)`,
              fontFamily: "DM Mono",
              fontSize: 9 * unit,
            }}
          >
            {letter}
          </div>
        );
      })}
      <div style={{ fontSize: size * 0.3, fontWeight: 800, letterSpacing: "-0.04em" }}>jc.</div>
    </div>
  );
}

function Address() {
  return <div style={{ fontFamily: "DM Mono", fontSize: 28 }}>jamescooks.dev</div>;
}

async function render(node: ReactNode) {
  const svg = await satori(node, { width: WIDTH, height: HEIGHT, fonts });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}

/** The homepage and the CV: name on paper, badge on the right. */
export function renderNameImage(line: string) {
  const [first, ...rest] = site.name.split(" ");
  return render(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        padding: "64px 88px 64px 72px",
        background: PAPER,
        color: INK,
        fontFamily: "Bricolage",
        fontWeight: 600,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 188,
            fontWeight: 800,
            lineHeight: 0.88,
            letterSpacing: "-0.055em",
          }}
        >
          <div>{first}</div>
          <div style={{ color: BLUE }}>{rest.join(" ")}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 40 }}>{line}</div>
          <Address />
        </div>
      </div>
      <div style={{ display: "flex", transform: "rotate(8deg)" }}>
        <Badge size={370} />
      </div>
    </div>,
  );
}

interface ProjectImage {
  order: number;
  meta: string;
  status: string;
  title: string;
  pitch: string;
}

/** A project: its sticker on the desk, with the badge stuck to the corner. */
export function renderProjectImage({ order, meta, status, title, pitch }: ProjectImage) {
  const fill = FILLS[(order - 1) % FILLS.length] ?? WHITE_FILL;
  // Short names fill the card; long ones shrink, then wrap.
  const titleSize = Math.max(88, Math.min(150, Math.round(840 / (title.length * 0.54))));
  return render(
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: DESK,
        fontFamily: "Bricolage",
        fontWeight: 600,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxSizing: "border-box",
          width: 1060,
          height: 520,
          padding: "44px 52px",
          border: `4px solid ${INK}`,
          borderRadius: 44,
          background: fill.background,
          color: fill.color,
          boxShadow: `14px 14px 0 ${fill.shadow}`,
          transform: "rotate(-2deg)",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 24,
            fontFamily: "DM Mono",
            fontSize: 28,
            textTransform: "uppercase",
          }}
        >
          <div>{meta}</div>
          <div>{status}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: titleSize,
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: "-0.045em",
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 36, lineHeight: 1.3, maxWidth: 820 }}>{pitch}</div>
          <Address />
        </div>
      </div>
      <div style={{ position: "absolute", top: 28, right: 48, display: "flex" }}>
        <Badge size={190} />
      </div>
    </div>,
  );
}
