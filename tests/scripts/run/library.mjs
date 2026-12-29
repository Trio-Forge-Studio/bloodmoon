// What `roblox.js` needs of Roblox: the classes with their members, and the enums, read from `@rbxts/types`.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const here = import.meta.dirname;
const types = path.join(here, "../../reference/roblox-ts/node_modules/@rbxts/types/include");
const roblox = new vm.Script(fs.readFileSync(path.join(here, "roblox.js"), "utf8").replace(/;\s*$/, ""), { filename: "roblox.js" });
let library;

function read() {
	const text = file => fs.readFileSync(path.join(types, file), "utf8").replace(/\r/g, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
	const classes = {};
	for (const file of ["roblox.d.ts", "generated/None.d.ts"]) {
		for (const [, name, base, body] of text(file).matchAll(/^(?:declare )?interface (\w+)(?:<[^>{]*>)?(?: extends (\w+)[^{]*)? \{\n([\s\S]*?)^\}/gm)) {
			const made = (classes[name] ??= { base: undefined, members: {} });
			made.base ??= base;
			for (const [, member, type] of body.matchAll(/^\t? {0,4}(?:readonly )?(\w+)\??: ([^;]*(?:;(?!\n)[^;]*)*);$/gm)) made.members[member] ??= /^\(?(?:<[\s\S]*>)?\(this: /.test(type) ? "method" : type;
			for (const [, member] of body.matchAll(/^\t? {0,4}(\w+)(?:<[^(]*>)?\(/gm)) made.members[member] = "method";
		}
	}
	const enums = {};
	for (const [, name, body] of text("generated/enums.d.ts").matchAll(/^    export namespace (\w+) \{\n([\s\S]*?)^    \}/gm)) {
		const items = {};
		const renamed = {};
		for (const [, item, value] of body.matchAll(/Name: "(\w+)";\s*Value: (-?\d+);/g)) items[item] = Number(value);
		for (const [, item, now] of body.matchAll(/export const (\w+): (\w+);/g)) if (!(item in items)) renamed[item] = now;
		enums[name] = { items, renamed };
	}
	return JSON.stringify({ classes, enums });
}

/** Gives `context`, in which a fixture is about to run, what its run needs for Roblox. */
export function give(context, settings) {
	if (!settings.roblox) return;
	context.__library = library ??= read();
	context.__roblox = roblox.runInContext(context);
}
