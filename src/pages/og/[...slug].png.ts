// Link preview images, one per page: /og/home.png, /og/cv.png and /og/work/<project>.png.
import type { APIRoute, GetStaticPaths } from "astro";
import { cv } from "../../data/cv";
import { renderNameImage, renderProjectImage } from "../../lib/og";
import { formatOrder, getProjects, plainTitle, statusLabel } from "../../lib/projects";

export const getStaticPaths = (async () => [
  {
    params: { slug: "home" },
    props: { image: () => renderNameImage("Side projects, all on one desk") },
  },
  { params: { slug: "cv" }, props: { image: () => renderNameImage(`CV · ${cv.role}`) } },
  ...(await getProjects()).map(({ id, data: d }) => ({
    params: { slug: `work/${id}` },
    props: {
      image: () =>
        renderProjectImage({
          order: d.order,
          meta: `${formatOrder(d.order)} · ${d.category}`,
          status: statusLabel(d.status),
          title: plainTitle(d.title),
          pitch: d.pitch,
        }),
    },
  })),
]) satisfies GetStaticPaths;

export const GET: APIRoute<{ image: () => Promise<Buffer> }> = async ({ props }) =>
  new Response(new Uint8Array(await props.image()), { headers: { "Content-Type": "image/png" } });
