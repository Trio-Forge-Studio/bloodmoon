// node packages/rojo/studio/copy.mjs            writes `packages/rojo/src/place/studio/files.blood` from the Luau in `packages/rojo/studio/luau`
// node packages/rojo/studio/copy.mjs --check    fails when that is old
//
// `bloodmoon studio` puts the plugin into Studio's folder, so the program has its Luau in it.
import fs from "node:fs";
import path from "node:path";

const folder = path.join(import.meta.dirname, "luau");
const copy = path.join(import.meta.dirname, "../src/place/studio/files.blood");
const read = file => fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");

function literal(text) {
	let marks = "#";
	while (text.includes(`"${marks}`)) marks += "#";
	return `r${marks}"${text}"${marks}`;
}

const files = fs.readdirSync(folder).filter(f => f.endsWith(".luau")).sort();
const made = `namespace place.studio

// Written by packages/rojo/studio/copy.mjs from packages/rojo/studio/luau. Change that, not this file.

/// The plugin's Luau: the name of each file, and what is in it.
const FILES: [(str, str); ${files.length}] = [
${files.map(f => `    (${JSON.stringify(f)}, ${literal(read(path.join(folder, f)))}),\n`).join("")}]
`;
if (process.argv.includes("--check")) {
	if (!fs.existsSync(copy) || read(copy) !== made) {
		console.error("The program has an old copy of the Studio plugin.\nRun `node packages/rojo/studio/copy.mjs`, and commit packages/rojo/src/place/studio/files.blood.");
		process.exit(1);
	}
} else {
	fs.writeFileSync(copy, made);
}
