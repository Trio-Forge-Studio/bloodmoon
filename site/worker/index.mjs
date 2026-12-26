// @ts-check
// Runs in front of the pages, for the two things that static files cannot do: www leads to the domain without it,
// and a page asked for as Markdown is given as Markdown. Everything else is the file as it is. Hashed files, fonts,
// pictures and the search index never come through here (run_worker_first in wrangler.jsonc).
import { markdownPath } from "../src/lib/markdown-path.mjs";

/**
 * Whether `accept` asks for Markdown by name, and likes it at least as much as HTML. A browser and a search engine
 * never name it, and a `*` for any type is no wish for it.
 * @param {string | null} accept
 */
export function wantsMarkdown(accept) {
	/** @type {Map<string, number>} */
	const likes = new Map();
	for (const part of (accept ?? "").toLowerCase().split(",")) {
		const [type, ...rest] = part.split(";").map((s) => s.trim());
		const q = rest.find((s) => /^q\s*=/.test(s));
		const value = q === undefined ? 1 : Number(q.split("=")[1]);
		likes.set(type, value >= 0 && value <= 1 ? value : 0);
	}
	const markdown = likes.get("text/markdown") ?? 0;
	return markdown > 0 && markdown >= (likes.get("text/html") ?? likes.get("text/*") ?? likes.get("*/*") ?? 0);
}

/** @param {Response} from @param {Record<string, string>} headers */
function withHeaders(from, headers) {
	const response = new Response(from.body, from);
	for (const [name, value] of Object.entries(headers)) response.headers.set(name, value);
	return response;
}

/** @param {Request} request @param {{ fetch: typeof fetch }} files */
async function answer(request, files) {
	const url = new URL(request.url);
	if (url.hostname.startsWith("www.")) {
		url.protocol = "https:";
		url.hostname = url.hostname.slice("www.".length);
		return Response.redirect(url.href, 301);
	}

	const markdown = ["GET", "HEAD"].includes(request.method) && wantsMarkdown(request.headers.get("accept"));
	const type = "text/markdown; charset=utf-8";
	// The landing page in Markdown is what llms.txt says: what Bloodmoon is, and the list of the pages.
	const path = url.pathname === "/" ? "/llms.txt" : markdownPath(url.pathname);
	if (markdown && path) {
		const file = await files.fetch(new Request(new URL(path, url), request));
		if (file.status === 200 || file.status === 304) {
			return withHeaders(file, { "Content-Type": type, "Content-Location": path, Link: `<${url.origin}${url.pathname}>; rel="canonical"`, Vary: "Accept" });
		}
	}

	const page = await files.fetch(request);
	if (page.status !== 404) return page;
	if (!markdown) return withHeaders(page, { Vary: "Accept" });
	const text = `# Page not found\n\nThere is nothing at this address. The list of all pages: ${url.origin}/llms.txt\n`;
	const lost = withHeaders(new Response(request.method === "HEAD" ? null : text, page), { "Content-Type": type, Vary: "Accept" });
	for (const name of ["ETag", "Content-Length"]) lost.headers.delete(name);
	return lost;
}

export default {
	/** @param {Request} request @param {{ ASSETS: { fetch: typeof fetch } }} env */
	async fetch(request, env) {
		try {
			return await answer(request, env.ASSETS);
		} catch (error) {
			console.error(error);
			return env.ASSETS.fetch(request);
		}
	},
};
