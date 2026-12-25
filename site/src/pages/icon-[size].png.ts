// The icons that site.webmanifest names.
import type { APIRoute } from "astro";
import { icon } from "../lib/pictures";

export const getStaticPaths = () => ["192", "512"].map((size) => ({ params: { size } }));

export const GET: APIRoute = async ({ params }) => new Response(new Uint8Array(await icon(Number(params.size))), { headers: { "content-type": "image/png" } });
