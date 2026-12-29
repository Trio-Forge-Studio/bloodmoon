// The social picture of each page of the documentation.
import type { APIRoute } from "astro";
import { parts } from "../../lib/parts";
import { social } from "../../lib/pictures";

export const getStaticPaths = async () =>
	(await parts()).flatMap(({ label, pages }) => pages.map(({ slug, title }) => ({ params: { page: slug.split("/").at(-1) }, props: { label, title } })));

export const GET: APIRoute = async ({ props }) =>
	new Response(new Uint8Array(await social(`Documentation / ${props.label}`, props.title)), { headers: { "content-type": "image/png" } });
