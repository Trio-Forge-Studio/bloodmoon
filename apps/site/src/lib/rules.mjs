// @ts-check
// Every lint rule: from the tables of docs/lint.md, with the words and examples of rule-examples.mjs. A rule that is
// only in one of the two fails the build.
import fs from "node:fs";
import path from "node:path";
import { examples } from "./rule-examples.mjs";

/** @typedef {import("./rule-examples.mjs").Example & { name: string, level: "error" | "warn" | "off", fix: boolean, sometimes: boolean, types: boolean, takes: string[] }} Rule */

/** @param {string} root of the repository @returns {{ rules: Rule[], refused: string[] }} */
export function rules(root) {
	const text = fs.readFileSync(path.join(root, "docs/lint.md"), "utf8");
	const refused = [];
	const out = [];
	for (const [, name, rest] of text.matchAll(/^\| `([\w@/-]+)` \|(.+)\|$/gm)) {
		const [usually, types, fix, options = ""] = rest.split("|").map((x) => x.trim());
		if (!/^(off|warn|error)/.test(usually)) continue;
		if (usually.includes("refused")) {
			refused.push(name);
			continue;
		}
		const example = examples[name];
		if (!example) throw new Error(`apps/site/src/lib/rule-examples.mjs has no example of ${name}`);
		const level = /** @type {Rule["level"]} */ (usually);
		out.push({ ...example, name, level, types: types === "yes", fix: fix !== "", sometimes: fix !== "" && fix !== "yes", takes: [...options.matchAll(/`([^`]+)`/g)].map((m) => m[1]) });
	}
	for (const name of Object.keys(examples)) if (!out.some((r) => r.name === name)) throw new Error(`docs/lint.md has no rule ${name}`);
	if (new Set(out.map((r) => r.name)).size !== out.length) throw new Error("docs/lint.md has a rule twice");
	return { rules: out, refused };
}
