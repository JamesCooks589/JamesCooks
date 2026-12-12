// Every page worth finding in search. Projects are added automatically.
import type { APIRoute } from "astro";
import { getProjects, projectHref } from "../lib/projects";

export const GET: APIRoute = async ({ site }) => {
  const paths = ["/", "/cv", ...(await getProjects()).map(projectHref)];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
