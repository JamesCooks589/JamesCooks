// The CV as a PDF, rendered at build time from src/data/cv.ts. Deliberately plainer than the
// site: one column, standard headings and real text, so recruiter systems can read it.
import { join } from "node:path";
import {
  Document,
  Font,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
  renderToBuffer,
} from "@react-pdf/renderer";
import type { ReactNode } from "react";
import { cv, type Entry } from "../data/cv";
import { site } from "../data/site";

const fontFile = (pkg: string, file: string) =>
  join(process.cwd(), "node_modules", "@fontsource", pkg, "files", file);

Font.register({
  family: "Bricolage",
  fonts: ([400, 600, 800] as const).map((fontWeight) => ({
    src: fontFile("bricolage-grotesque", `bricolage-grotesque-latin-${fontWeight}-normal.woff`),
    fontWeight,
  })),
});
Font.register({
  family: "DM Mono",
  src: fontFile("dm-mono", "dm-mono-latin-400-normal.woff"),
});
// Never hyphenate: split words confuse text extraction.
Font.registerHyphenationCallback((word) => [word]);

// PDFs can't read CSS variables; these mirror --ink, --ink-muted and --blue in tokens.css.
const INK = "#0E0E0E";
const MUTED = "#4A4A4A";
const BLUE = "#2F3BFF";

const s = StyleSheet.create({
  page: {
    paddingVertical: 26,
    paddingHorizontal: 40,
    fontFamily: "Bricolage",
    fontSize: 8.5,
    lineHeight: 1.22,
    color: INK,
  },
  name: { fontSize: 27, fontWeight: 800, lineHeight: 1.1 },
  role: { fontSize: 12, fontWeight: 600, color: BLUE, marginTop: 1 },
  contact: { fontFamily: "DM Mono", fontSize: 8, color: MUTED, marginTop: 4 },
  link: { color: INK, textDecoration: "underline" },
  section: { marginTop: 7 },
  heading: {
    fontSize: 12,
    fontWeight: 800,
    lineHeight: 1.2,
    paddingBottom: 2,
    marginBottom: 4,
    borderBottomWidth: 1.5,
    borderBottomColor: INK,
  },
  entry: { marginBottom: 4 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  title: { fontSize: 10, fontWeight: 600 },
  dates: { fontFamily: "DM Mono", fontSize: 8, color: MUTED },
  org: { color: MUTED },
  point: { flexDirection: "row", marginTop: 1.5 },
  bullet: { width: 10, color: BLUE },
  grow: { flex: 1 },
  strong: { fontWeight: 600 },
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={s.section}>
      <Text style={s.heading} minPresenceAhead={30}>
        {title}
      </Text>
      {children}
    </View>
  );
}

function EntryBlock({ entry }: { entry: Entry }) {
  return (
    <View style={s.entry} wrap={false}>
      <View style={s.row}>
        <Text style={s.title}>{entry.title}</Text>
        {entry.dates && <Text style={s.dates}>{entry.dates}</Text>}
      </View>
      <Text style={s.org}>{entry.org}</Text>
      {entry.points.map((point) => (
        <View key={point} style={s.point}>
          <Text style={s.bullet}>•</Text>
          <Text style={s.grow}>{point}</Text>
        </View>
      ))}
    </View>
  );
}

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const siteUrl = "https://jamescooks.dev";

function CvDocument() {
  return (
    <Document title={`${site.name} CV`} author={site.name} subject={cv.role} language="en">
      <Page size="A4" style={s.page}>
        <Text style={s.name}>{site.name}</Text>
        <Text style={s.role}>{cv.role}</Text>
        <Text style={s.contact}>
          {cv.location} · {cv.languages.join(", ")}
        </Text>
        <Text style={s.contact}>
          <Link src={`mailto:${site.email}`} style={s.link}>
            {site.email}
          </Link>
          {"  ·  "}
          <Link src={siteUrl} style={s.link}>
            {bare(siteUrl)}
          </Link>
          {"  ·  "}
          <Link src={site.linkedin} style={s.link}>
            {bare(site.linkedin)}
          </Link>
          {"  ·  "}
          <Link src={site.github} style={s.link}>
            {bare(site.github)}
          </Link>
        </Text>

        <Section title="Summary">
          <Text>{cv.summary}</Text>
        </Section>

        <Section title="Experience">
          {cv.experience.map((e) => (
            <EntryBlock key={e.title} entry={e} />
          ))}
        </Section>

        <Section title="Projects">
          {cv.projects.map((e) => (
            <EntryBlock key={e.title} entry={e} />
          ))}
        </Section>

        <Section title="Skills">
          {cv.skills.map((group) => (
            <Text key={group.label}>
              <Text style={s.strong}>{group.label}: </Text>
              {group.items.join(", ")}
            </Text>
          ))}
        </Section>

        <Section title="Education">
          {cv.education.map((e) => (
            <EntryBlock key={e.title} entry={e} />
          ))}
        </Section>

        <Section title="Interests and references">
          <Text>
            {cv.interests} References: {cv.references.toLowerCase()}
          </Text>
        </Section>
      </Page>
    </Document>
  );
}

export function renderCvPdf() {
  return renderToBuffer(<CvDocument />);
}
