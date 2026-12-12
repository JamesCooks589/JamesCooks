// Site-wide facts. Edit here, not in components.
const codingSince = 2018;

export const site = {
  name: "James Cooks",
  location: "Pretoria",
  codingSince,
  /** Text around the rotating jc. badge (hero and first-visit loader). Any length: it spaces itself. */
  badgeRing: `Building stuff since ${codingSince} · jc ·`,
  email: "jamescooks0621@gmail.com",
  github: "https://github.com/JamesCooks589",
  linkedin: "https://www.linkedin.com/in/james-cooks/",
  /** The CV page. Its content lives in src/data/cv.ts. */
  cv: "/cv",
};
