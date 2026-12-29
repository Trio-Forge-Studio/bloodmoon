// @ts-check
// Looks at every page that was built, and fails the build when one is not as a search engine or a reader needs
// it: a title and a description of its own that a search shows in full, its address, a social picture that is
// there, structured data whose parts exist, and links that open in a new tab when they leave the site.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { fromHtml } from "hast-util-from-html";
import { visit } from "unist-util-visit";
import { leaves } from "./external-links.mjs";

/** @param {string} dir @returns {string[]} */
function pages(dir) {
	return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
		const at = path.join(dir, e.name);
		if (e.isDirectory()) return e.name === "pagefind" ? [] : pages(at);
		return e.name.endsWith(".html") ? [at] : [];
	});
}

/** Every `@id` in `data`: what it names, and what it only speaks of. @param {unknown} data @param {Set<string>} has @param {Set<string>} wants */
function ids(data, has, wants) {
	if (Array.isArray(data)) for (const d of data) ids(d, has, wants);
	else if (data && typeof data === "object") {
		const { "@id": id, ...rest } = /** @type {Record<string, unknown>} */ (data);
		if (typeof id === "string") (Object.keys(rest).length ? has : wants).add(id);
		for (const value of Object.values(rest)) ids(value, has, wants);
	}
}

/** @returns {import("astro").AstroIntegration} */
export default function checkPages() {
	let site = "";
	return {
		name: "bloodmoon:check-pages",
		hooks: {
			"astro:config:done": ({ config }) => {
				site = config.site ?? "";
			},
			"astro:build:done": ({ dir, logger }) => {
				const root = fileURLToPath(dir);
				/** @type {string[]} */
				const wrong = [];
				/** @type {Map<string, string>} */
				const seen = new Map();
				for (const file of pages(root)) {
					const page = path.relative(root, file).split(path.sep).join("/");
					const html = fs.readFileSync(file, "utf8");
					const no = (/** @type {string} */ why) => wrong.push(`${page}: ${why}`);
					/** @type {Record<string, string[]>} */
					const has = {};
					/** @type {string[]} */
					const data = [];
					visit(fromHtml(html), "element", (e) => {
						const p = e.properties;
						const text = () => e.children.map((c) => (c.type === "text" ? c.value : "")).join("");
						if (e.tagName === "title") (has.title ??= []).push(text());
						if (e.tagName === "meta" && p.content !== undefined) (has[String(p.name ?? p.property)] ??= []).push(String(p.content));
						if (e.tagName === "link" && String(p.rel) === "canonical") (has.canonical ??= []).push(String(p.href));
						if (e.tagName === "script" && p.type === "application/ld+json") data.push(text());
						if (e.tagName === "a" && leaves(p.href, site) && (p.target !== "_blank" || !String(p.rel).includes("noopener"))) no(`the link to ${p.href} does not open in a new tab`);
						// An `svg` in the body may have a title of its own.
						return e.tagName === "svg" ? "skip" : undefined;
					});
					const lost = page === "404.html";
					const one = ["title", "description", "robots", "og:title", "og:description", "og:type", "og:site_name", "og:locale", "og:image", "og:image:width", "og:image:height", "og:image:alt", "twitter:card", "twitter:title", "twitter:description", "twitter:image", "twitter:image:alt"];
					for (const name of lost ? one : [...one, "canonical", "og:url"]) if (has[name]?.length !== 1) no(`${has[name]?.length ?? 0} times ${name}`);
					const address = new URL(page.replace(/index\.html$/, ""), site).href;
					if (!lost && (has.canonical?.[0] !== address || has["og:url"]?.[0] !== address)) no(`its address is ${address}, not ${has.canonical?.[0]}`);
					if (has.robots?.[0].includes("noindex") !== lost) no(lost ? "may be found" : "may not be found");
					const [title = "", description = ""] = [has.title?.[0], has.description?.[0]];
					if (title.length > 60) no(`its title has ${title.length} letters, and a search shows about 60`);
					if (!lost && (description.length < 70 || description.length > 160)) no(`its description has ${description.length} letters, and 70 to 160 are shown in full`);
					for (const text of [title, description]) {
						if (seen.has(text)) no(`has the same title or description as ${seen.get(text)}`);
						seen.set(text, page);
					}
					const picture = has["og:image"]?.[0] ?? "";
					if (!picture.startsWith(site) || !fs.existsSync(path.join(root, new URL(picture).pathname))) no(`there is no picture ${picture}`);
					if (data.length !== 1) no(`${data.length} pieces of structured data`);
					for (const d of data) {
						const [names, wants] = [new Set(), new Set()];
						ids(JSON.parse(d), names, wants);
						for (const id of wants) if (!names.has(id)) no(`its structured data speaks of ${id}, which is not in it`);
					}
				}
				for (const line of fs.readFileSync(path.join(root, "_redirects"), "utf8").split("\n")) {
					const [from, to] = line.split(" ");
					if (from.startsWith("/") && !fs.existsSync(path.join(root, to, "index.html"))) wrong.push(`_redirects: ${from} leads to ${to}, which is not there`);
				}
				if (wrong.length) {
					for (const w of wrong) logger.error(w);
					throw new Error(`${wrong.length} thing(s) to put right for search engines and readers`);
				}
			},
		},
	};
}
