// @ts-check
// Writes every page of the documentation as Markdown beside the built page: /docs/lint/ is also /docs/lint.md, for
// programs that read text. It is made from the page itself, so it says the same, examples and messages included.
// llms.txt.ts lists them, and docs/Head.astro names each in its page.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { fromHtml } from "hast-util-from-html";
import { toMdast } from "hast-util-to-mdast";
import { toString } from "hast-util-to-string";
import { gfmToMarkdown } from "mdast-util-gfm";
import { toMarkdown } from "mdast-util-to-markdown";
import { SKIP, visit } from "unist-util-visit";
import { markdownPath } from "./markdown-path.mjs";

/** @typedef {import("hast").Element} Element */

/** @param {Element} e @param {string} name */
const is = (e, name) => Array.isArray(e.properties.className) && e.properties.className.includes(name);

/** What only a browser needs. Of a picture for each theme, the light one stays. @param {Element} e */
const dropped = (e) => ["button", "link", "script", "style", "svg"].includes(e.tagName) || is(e, "sl-anchor-link") || is(e, "sr-only") || is(e, "only-dark");

/** @param {Element} pre */
function code(pre) {
	const lines = /** @type {string[]} */ ([]);
	visit(pre, "element", (e) => {
		if (is(e, "ec-line")) lines.push(toString(e).replace(/\n$/, ""));
	});
	return lines.length ? lines.join("\n") : toString(pre);
}

/** @param {string} html @param {URL} address of the page @returns {string} */
export function markdown(html, address) {
	/** @type {Element | undefined} */
	let body;
	const about = { title: "", description: "" };
	const tree = fromHtml(html);
	visit(tree, "element", (e) => {
		if (e.tagName === "h1") about.title ||= toString(e).trim();
		if (e.tagName === "meta" && e.properties.name === "description") about.description = String(e.properties.content);
		if (is(e, "sl-markdown-content")) body ??= e;
	});
	if (!body || !about.title || !about.description) throw new Error(`${address.pathname} has no text, title or description`);

	visit(body, "element", (e, i, parent) => {
		if (parent && i !== undefined && dropped(e)) {
			parent.children.splice(i, 1);
			return [SKIP, i];
		}
		// What a click opens is open here: its title is a heading of its own, and the tags beside it a line.
		if (e.tagName === "summary") {
			e.tagName = "div";
			for (const c of e.children) {
				if (c.type !== "element" || !is(c, "tags")) continue;
				c.tagName = "p";
				c.children = c.children.filter((t) => t.type === "element").flatMap((t, n) => (n ? [{ type: "text", value: ", " }, t] : [t]));
			}
		}
		// The boxes of a drawing stand apart by their looks alone.
		if (is(e, "box")) e.children = e.children.flatMap((c) => [c, { type: "text", value: " " }]);
		for (const name of ["href", "src"]) {
			const to = e.properties[name];
			if (typeof to !== "string" || to.startsWith("#")) continue;
			const url = new URL(to, address);
			if (url.origin === address.origin) url.pathname = markdownPath(url.pathname) ?? url.pathname;
			e.properties[name] = url.href;
		}
	});

	const text = toMdast(body, {
		handlers: {
			// A piece of code with the name of its file, which the page shows above it.
			figure(state, e) {
				const [pre, name] = ["pre", "figcaption"].map((tag) => /** @type {Element | undefined} */ (e.children.find((c) => c.type === "element" && c.tagName === tag)));
				if (!pre) return state.all(e);
				const file = name && toString(name).trim();
				const lang = pre.properties.dataLanguage;
				return { type: "code", lang: lang ? String(lang) : "text", meta: file ? `title="${file}"` : null, value: code(pre) };
			},
		},
	});
	const written = toMarkdown(text, { extensions: [gfmToMarkdown({ tablePipeAlign: false })], bullet: "-", rule: "-" });
	return `# ${about.title}\n\n> ${about.description}\n\nThis page: ${address.href}  \nAll pages: ${new URL("/llms.txt", address).href}\n\n${written}`;
}

/** @returns {import("astro").AstroIntegration} */
export default function markdownPages() {
	let site = "";
	return {
		name: "bloodmoon:markdown-pages",
		hooks: {
			"astro:config:done": ({ config }) => {
				site = config.site ?? "";
			},
			"astro:build:done": ({ dir, pages, logger }) => {
				const root = fileURLToPath(dir);
				let n = 0;
				for (const { pathname } of pages) {
					const to = markdownPath(`/${pathname}`);
					if (!to) continue;
					const html = fs.readFileSync(path.join(root, pathname, "index.html"), "utf8");
					fs.writeFileSync(path.join(root, to), markdown(html, new URL(pathname, site)));
					n++;
				}
				logger.info(`${n} pages written as Markdown`);
			},
		},
	};
}
