// @ts-check
// Fails the build when a page shows how Bloodmoon is tested, or the exact roblox-ts it is held
// to. Readers see roblox-ts@next and the code of a game; the test folders and the pinned
// version belong to the pages that explain them.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rules = [
	{ text: /\b(?:golden|oracle)\//, allowed: ["docs/how-it-works/", "docs/contributing/"], what: "a test folder" },
	{ text: /3\.0\.0-dev/, allowed: ["docs/contributing/"], what: "the pinned roblox-ts version" },
];

/** @param {string} dir @returns {string[]} */
function pages(dir) {
	return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
		const at = path.join(dir, e.name);
		if (e.isDirectory()) return e.name === "pagefind" ? [] : pages(at);
		return e.name.endsWith(".html") ? [at] : [];
	});
}

/** @returns {import("astro").AstroIntegration} */
export default function noPlumbing() {
	return {
		name: "bloodmoon:no-plumbing",
		hooks: {
			"astro:build:done": ({ dir, logger }) => {
				const root = fileURLToPath(dir);
				const found = [];
				for (const file of pages(root)) {
					const page = path.relative(root, file).split(path.sep).join("/");
					const html = fs.readFileSync(file, "utf8");
					for (const rule of rules) {
						if (rule.allowed.some((a) => page.startsWith(a))) continue;
						const m = rule.text.exec(html);
						if (m) found.push(`${page}: ${rule.what}, "${html.slice(Math.max(0, m.index - 40), m.index + 40).replace(/\s+/g, " ")}"`);
					}
				}
				if (found.length) {
					for (const f of found) logger.error(f);
					throw new Error(`${found.length} place(s) show what only how-it-works and contributing may show`);
				}
			},
		},
	};
}
