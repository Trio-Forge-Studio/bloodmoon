import type { APIRoute } from "astro";
import { siteDescription, siteName } from "../lib/meta";

export const GET: APIRoute = () => {
	const icons = [192, 512].flatMap((size) => ["any", "maskable"].map((purpose) => ({ src: `/icon-${size}.png`, sizes: `${size}x${size}`, type: "image/png", purpose })));
	const manifest = { name: siteName, short_name: siteName, description: siteDescription, id: "/", start_url: "/", scope: "/", display: "browser", lang: "en", background_color: "#0b0909", theme_color: "#0b0909", icons };
	return new Response(JSON.stringify(manifest, undefined, "\t"), { headers: { "content-type": "application/manifest+json" } });
};
