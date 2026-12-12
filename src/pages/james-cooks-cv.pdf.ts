// Writes /james-cooks-cv.pdf at build time (and serves it live in dev).
import type { APIRoute } from "astro";
import { renderCvPdf } from "../lib/cv-pdf";

export const GET: APIRoute = async () =>
  new Response(new Uint8Array(await renderCvPdf()), {
    headers: { "Content-Type": "application/pdf" },
  });
