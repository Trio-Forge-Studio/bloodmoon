// What a check found wrong, held against tests/reference/roblox-ts/known.txt.
import fs from "node:fs";
import path from "node:path";

const here = import.meta.dirname;
const HOW = { declarations: ["refused"], order: ["refused", "order"] };

/** The name of a file as known.txt has it, the same on every machine. */
export const nameOf = file => path.relative(path.join(here, "../../.."), file).replaceAll("\\", "/");

/**
 * Prints what is wrong and not known, and what is known and not so. Gives how many there are. `wrong` has how each wrong file is wrong,
 * by its name; `files` are the names of all that were looked at, and with `all` those are all there are.
 */
export function unknown(check, wrong, files, all) {
	const said = [];
	const known = new Map();
	for (const line of fs.readFileSync(path.join(here, "known.txt"), "utf8").split(/\r?\n/)) {
		if (line === "" || line.startsWith("#")) continue;
		const [, of, how, name] = /^(\S+) (\S+) (\S+): \S/.exec(line) ?? [];
		if (!HOW[of]?.includes(how)) throw new Error(`tests/reference/roblox-ts/known.txt: not \`CHECK HOW FILE: why\`: ${line}`);
		if (of === check) known.set(name, how);
	}
	for (const [name, how] of wrong) if (known.get(name) !== how) said.push(`${name}: ${how}, and tests/reference/roblox-ts/known.txt does not say so`);
	const looked = new Set(files);
	for (const [name, how] of known) {
		if (looked.has(name) ? !wrong.has(name) : all) said.push(`${name}: right now, or gone, so take it out of tests/reference/roblox-ts/known.txt`);
	}
	if (said.length > 0) console.log(`Wrong:\n${said.map(line => `  ${line}`).join("\n")}`);
	return said.length;
}
