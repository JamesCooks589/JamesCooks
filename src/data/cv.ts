// The CV. Both /cv and the PDF download are generated from this file on every build.
// This is public: no phone number, no visa details, and some clients are deliberately unnamed.
import { site } from "./site";

export interface Entry {
  title: string;
  org: string;
  dates?: string;
  points: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

/** Where the PDF is served. Keep in step with src/pages/james-cooks-cv.pdf.ts. */
export const CV_PDF = "/james-cooks-cv.pdf";

export const cv = {
  role: "Full-stack software developer",
  location: "Pretoria, South Africa",
  // English first: it is the one international employers look for.
  languages: ["English (native level)", "Afrikaans (mother tongue)"],

  summary: `Full-stack developer with 3+ years of professional experience, programming since ${site.codingSince} and currently leading custom-code development at a software studio. I own client work from the first conversation through architecture, implementation and deployment, for clients in Europe, Australia, the US and the Middle East. I've built AI-enabled features into several products, including OpenAI-based email classification. Strongest in data models, APIs, dashboards and large-scale system migrations. Looking for a full-stack role building AI and data products.`,

  experience: [
    {
      title: "Lead Full-Stack Developer",
      org: "Dark Matter Studio",
      dates: "2025 – Present",
      points: [
        "Lead developer for the studio's custom-code work: own backend development, database and API design, client communication and project management.",
        "Delivered an MVP end to end for an American-based company: a freelancer task tracker that uses the OpenAI API to read Gmail and classify emails, updating task status automatically.",
        "Built interactive analytics dashboards, including AI-based features, for ~15 enterprise clients of an Australian marketing agency, supporting campaigns with multi-million-dollar ad spend.",
        "Migrated an AI article and affiliate-link platform with enterprise subscribers from WordPress to Bubble for a Middle Eastern client, and built a WordPress plugin to integrate the two systems.",
        "Developed map and routing algorithms in pure JavaScript (as a Bubble plugin) for a Danish winter road-maintenance platform with ~1,000 users, producing more efficient driver routes.",
        "Designing the database and API architecture for an ERP system for small businesses (in progress).",
      ],
    },
    {
      title: "Internal Developer",
      org: "GoodX / Quant Engineering Solutions",
      dates: "2023 – 2024",
      points: [
        "Sole developer on the upgrade of the company's internal management system from Odoo 8 to Odoo 14, used by ~200 staff and contractors.",
        "Led coordination between departments and external contractors, and handled troubleshooting, during the final year of undergraduate studies.",
      ],
    },
  ] satisfies Entry[],

  projects: [
    {
      title: "Innerloopsports",
      org: "Golf app for an American client · iOS and Android, pre-launch",
      points: [
        "Co-developing a mobile app with AI-based analysis of golfers' mental performance, evolved from a web prototype built at Dark Matter Studio.",
      ],
    },
    {
      title: "Interactive price calculator",
      org: "Residential estate development · Western Cape, South Africa, contract work",
      points: [
        "Co-developing an interactive, dynamic price calculator for the sales website of a multimillion-dollar residential estate, to help drive sales of its homes.",
      ],
    },
  ] satisfies Entry[],

  skills: [
    {
      label: "Languages",
      items: [
        "JavaScript",
        "TypeScript",
        "Python",
        "Java",
        "C++",
        "PHP",
        "HTML5",
        "CSS3",
        "x86/x64 Assembly",
      ],
    },
    {
      label: "Frontend",
      items: ["React", "Next.js", "React Native", "Vue", "Angular", "Tailwind CSS", "GSAP"],
    },
    {
      label: "Backend and data",
      items: ["Node.js/Express", "REST API design", "PostgreSQL", "MongoDB", "Redis"],
    },
    { label: "AI", items: ["OpenAI API integration", "LLM-based features"] },
    { label: "AI coding tools", items: ["Claude Code", "OpenAI Codex", "GitHub Copilot"] },
    {
      label: "Cloud, DevOps and testing",
      items: ["AWS", "Cloudflare", "Docker", "Jest", "Playwright"],
    },
    { label: "Platforms and CMS", items: ["Odoo", "WordPress", "Bubble.io"] },
  ] satisfies SkillGroup[],

  education: [
    {
      title: "BIS Honours: Multimedia",
      org: "University of Pretoria · Distinction (Summa Cum Laude), 76%",
      dates: "2025",
      points: [
        "Specialised in cybersecurity, educational software development, VR development and applied interactive technology.",
      ],
    },
    {
      title: "Bachelor of Information Science: Multimedia",
      org: "University of Pretoria",
      dates: "2021 – 2024",
      points: ["Special focus in AI and cybersecurity."],
    },
  ] satisfies Entry[],

  interests: "Golf, drumming, video games and community building.",
  references: "Available on request.",
};
