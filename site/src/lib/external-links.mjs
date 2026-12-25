// @ts-check
// Every link that leaves the site opens in a new tab, says so to a screen reader, and has Lucide's
// `external-link` behind its text. src/middleware.ts does this to every page, so that nobody has to think of it
// when writing a link. It reads the page as rehype does, but only adds to its text, so that the rest stays as it was.
import { fromHtml } from "hast-util-from-html";
import { SKIP, visit } from "unist-util-visit";

const says = " (opens in a new tab)";
// Lucide's external-link, ISC: see THIRD_PARTY_NOTICES.md.
const icon = `<svg class="ext-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`;
const after = `${icon}<span class="sr-only" data-pagefind-ignore>${says}</span>`;
/** Longer words may break, or they would not fit on a phone: only their end holds on to the icon. */
const LONG = 24;

/** @typedef {import("hast").Element} Element @typedef {import("hast").Text} Text */
/** @param {import("hast").Nodes} n */
const start = (n) => /** @type {number} */ (n.position?.start.offset);
/** @param {import("hast").Nodes} n */
const end = (n) => /** @type {number} */ (n.position?.end.offset);

/** The last text in `link` that is not only space, and what it is in. @param {Element} link */
function lastText(link) {
	/** @type {{ text: Text, parent: Element } | undefined} */
	let found;
	visit(link, "text", (text, _, parent) => {
		if (parent?.type === "element" && text.value.trim() !== "") found = { text, parent };
	});
	return found;
}

/** Whether a link leads away from `site`. @param {unknown} href @param {string} site */
export const leaves = (href, site) => typeof href === "string" && /^https?:\/\//.test(href) && new URL(href).host !== new URL(site).host;

/** @param {string} html @param {string} site */
export function externalLinks(html, site) {
	/** @type {{ from: number, to: number, text: string }[]} */
	const edits = [];
	/** @param {number} at @param {string} text */
	const put = (at, text) => edits.push({ from: at, to: at, text });
	visit(fromHtml(html), "element", (link) => {
		if (link.tagName !== "a" || !leaves(link.properties.href, site)) return;
		put(start(link) + 2, `${link.properties.target ? "" : ` target="_blank"`}${link.properties.rel ? "" : ` rel="noopener"`}`);
		const last = lastText(link);
		if (!last) {
			// Only a picture: its name says it, and it gets no second one.
			const label = / aria-label="([^"]*)"/.exec(html.slice(start(link), link.children[0] ? start(link.children[0]) : end(link)));
			if (!label) throw new Error(`a link to ${link.properties.href} has neither text nor a name`);
			put(start(link) + label.index + label[0].length - 1, says);
			return SKIP;
		}
		const { text, parent } = last;
		const raw = html.slice(start(text), end(text));
		if (parent.tagName === "code" && !/\s/.test(raw) && raw.length <= LONG) {
			// Behind the frame of a name in code, not in it.
			put(start(parent), `<span class="ext-end">`);
			put(end(parent), `${after}</span>`);
			return SKIP;
		}
		const word = /** @type {RegExpExecArray} */ (/\S+(?=\s*$)/.exec(raw));
		const long = word[0].length > LONG && !word[0].includes("&");
		put(start(text) + word.index + (long ? word[0].length - 8 : 0), `<span class="ext-end">`);
		put(start(text) + word.index + word[0].length, `${after}</span>`);
		return SKIP;
	});
	let out = "";
	let at = 0;
	for (const e of edits.sort((a, b) => a.from - b.from)) {
		out += html.slice(at, e.from) + e.text;
		at = e.to;
	}
	return out + html.slice(at);
}
