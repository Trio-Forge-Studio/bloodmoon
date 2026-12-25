// Runs over every page while the site is built, and in `npm run dev`.
import { defineMiddleware } from "astro:middleware";
import { externalLinks } from "./lib/external-links.mjs";

export const onRequest = defineMiddleware(async (context, next) => {
	const response = await next();
	if (!context.site || !response.headers.get("content-type")?.startsWith("text/html")) return response;
	return new Response(externalLinks(await response.text(), context.site.href), response);
});
