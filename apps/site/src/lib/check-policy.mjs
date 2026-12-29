// @ts-check
// Holds every page that was built against the Content-Security-Policy of public/_headers, which lets a browser run
// only the scripts it names. A script inside a page is named by the hash of its text, so one that is new or changed
// fails the build here, and not in a reader's browser. A script from elsewhere has to be named by its whole address. What
// no page needs any more fails it too.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { fromHtml } from "hast-util-from-html";
import { visit } from "unist-util-visit";

const name = "Content-Security-Policy";

/** @returns {import("astro").AstroIntegration} */
export default function checkPolicy() {
	return {
		name: "bloodmoon:check-policy",
		hooks: {
			"astro:build:done": ({ dir, logger }) => {
				const root = fileURLToPath(dir);
				const line = fs.readFileSync(path.join(root, "_headers"), "utf8").split("\n").find((l) => l.trim().startsWith(`${name}:`));
				if (!line) throw new Error(`public/_headers has no ${name}`);
				/** @type {Set<string>} */
				const wrong = new Set(line.length > 2000 ? ["public/_headers: Cloudflare reads 2,000 characters of a line"] : []);
				const known = new Set((line.match(/script-src ([^;]*)/)?.[1] ?? "").split(" ").flatMap((s) => s.match(/^'(sha256-.+)'$/)?.[1] ?? s.match(/^https:.+/)?.[0] ?? []));
				const unused = new Set(known);
				for (const file of fs.readdirSync(root, { recursive: true, encoding: "utf8" })) {
					if (!file.endsWith(".html") || file.startsWith("pagefind")) continue;
					visit(fromHtml(fs.readFileSync(path.join(root, file), "utf8")), "element", (e) => {
						const p = e.properties;
						for (const on of Object.keys(p).filter((k) => /^on[A-Z]/.test(k))) wrong.add(`${file}: <${e.tagName}> has ${on}, which no policy without 'unsafe-inline' runs`);
						if (/^javascript:/i.test(String(p.href ?? ""))) wrong.add(`${file}: a link runs a script`);
						if (e.tagName !== "script" || p.type === "application/ld+json") return;
						if (p.src !== undefined) {
							const src = String(p.src);
							unused.delete(src);
							if (!/^\/(?!\/)/.test(src) && !known.has(src)) wrong.add(`${file}: a script from elsewhere, ${p.src}`);
							return;
						}
						const text = e.children.map((c) => (c.type === "text" ? c.value : "")).join("");
						const hash = `sha256-${createHash("sha256").update(text).digest("base64")}`;
						unused.delete(hash);
						if (!known.has(hash)) wrong.add(`a script the policy does not know. If it is ours, add '${hash}' to public/_headers: ${text.trim().replace(/\s+/g, " ").slice(0, 100)}`);
					});
				}
				for (const hash of unused) wrong.add(`no page has the script ${hash} any more: take it out of public/_headers`);
				if (wrong.size) {
					for (const w of wrong) logger.error(w);
					throw new Error(`${wrong.size} thing(s) that the ${name} would stop in a browser, or no longer needs`);
				}
			},
		},
	};
}
