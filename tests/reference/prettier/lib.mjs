// What the scripts here share: Prettier as it was published, Bloodmoon, and which files to compare.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import * as prettier from "./node_modules/prettier/index.mjs";

export { prettier };

const here = import.meta.dirname;
export const root = path.join(here, "../../..");
/** The program to compare: `$BLOODMOON`, or the one `blood build bloodmoon.main --dev -o bloodmoon.exe` makes. */
export const program = process.env.BLOODMOON ?? path.join(root, "bloodmoon.exe");

const SOURCE = /\.(tsx?|json)$/;

function walk(at, out) {
	if (!fs.statSync(at).isDirectory()) return void out.push(at);
	for (const name of fs.readdirSync(at).sort()) {
		if (name === "node_modules" || name === ".git") continue;
		const file = path.join(at, name);
		if (fs.statSync(file).isDirectory()) walk(file, out);
		else if (SOURCE.test(name)) out.push(file);
	}
}

/** The files `args` name, those of its folders, or the fixtures of tests/fixtures/. */
export function sources(args) {
	const out = [];
	const given = args.filter(a => !a.startsWith("-"));
	if (given.length > 0) for (const one of given) walk(path.resolve(one), out);
	else for (const name of fs.readdirSync(path.join(root, "tests/fixtures")).sort()) if (SOURCE.test(name)) out.push(path.join(root, "tests/fixtures", name));
	return out;
}

/** What `bloodmoon fmt MODE... FILE...` prints of each file, by file. */
export function bloodmoon(mode, files) {
	const out = new Map();
	for (let i = 0; i < files.length; i += 100) {
		const some = files.slice(i, i + 100);
		const ran = spawnSync(program, ["fmt", ...mode, ...some], { encoding: "utf8", maxBuffer: 1 << 30 });
		if (ran.error) throw ran.error;
		const parts = ran.stdout.split(/^=== (.*)\n/m).slice(1);
		for (let j = 0; j < parts.length; j += 2) out.set(parts[j], parts[j + 1]);
		// Whatever stopped it stopped at the first file it says nothing about.
		if (some.some(f => !out.has(f))) {
			const missing = some.find(f => !out.has(f));
			out.set(missing, `!! 0 it stopped: ${ran.stderr.split("\n")[0]}\n`);
			i = files.indexOf(missing) - 99;
		}
	}
	return out;
}

/** Turns an index into `text` into an offset in its UTF-8. */
export function bytes(text) {
	if (/^[\x00-\x7F]*$/.test(text)) return i => i;
	const at = new Uint32Array(text.length + 1);
	let offset = 0;
	for (let i = 0; i < text.length; i++) {
		at[i] = offset;
		const code = text.charCodeAt(i);
		// The halves of a pair make four bytes together.
		offset += code < 0x80 ? 1 : code < 0x800 ? 2 : code >= 0xd800 && code < 0xe000 ? 2 : 3;
	}
	at[text.length] = offset;
	return i => at[i];
}

/** Counts results, and prints them with the first ones that are not `same`. */
export function summary(what) {
	const results = new Map();
	return {
		add(result, file, why = "") {
			if (!results.has(result)) results.set(result, []);
			results.get(result).push([path.relative(root, file), why]);
		},
		print(all) {
			for (const [result, files] of results) {
				if (result === "same" || result === "refused by both") continue;
				for (const [file, why] of all ? files : files.slice(0, 15)) console.log(`${result}: ${file}${why ? `\n  ${why}` : ""}`);
				if (!all && files.length > 15) console.log(`... and ${files.length - 15} more ${result}`);
			}
			console.log(`${what}: ${[...results].map(([result, files]) => `${files.length} ${result}`).join(", ")}`);
		},
	};
}
